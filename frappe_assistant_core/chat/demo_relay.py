# Frappe Assistant Core - Demo relay (fork)
# AGPL-3.0 License
"""Replace FAC Cloud with a local pipe to an external worker.

The chat relay calls ``DemoClient.stream_chat``. That queues the turn in Redis
and yields the events an outside worker posts back. The worker sits behind NAT,
so it pulls: ``claim`` long-polls for the next turn, ``push_events`` posts the
turn's events. Both are whitelisted for System Managers only (the worker signs
in with an API key).

Every other FAC Cloud call is answered with a fixed "ready, unlimited" reply so
the panel's gates open.
"""

from __future__ import annotations

import json
import secrets
import time

import frappe
import redis

TERMINAL_EVENTS = {"stream_complete", "stream_error", "stream_cancelled"}
HEARTBEAT_SECONDS = 2  # the relay only checks Stop when an event arrives
PICKUP_TIMEOUT_SECONDS = 90  # worker online but busy: wait this long for a claim
OFFLINE_TIMEOUT_SECONDS = 12  # worker not seen recently: give up sooner
WORKER_STALE_SECONDS = 60
TURN_TIMEOUT_SECONDS = 1500
KEY_TTL = 3600
TURN_TOKEN_PREFIX = "facturn_"


def _k(suffix: str, site: str | None = None) -> str:
    return f"facdemo:{site or frappe.local.site}:{suffix}"


class _R:
    """Plain Redis calls on Frappe's cache connection.

    Frappe's RedisWrapper prefixes some methods with the site and not others
    (blpop, expire, delete, get, set), so mixing them loses keys. Our keys
    already carry the site, so always call redis.Redis's own methods.
    """

    def __init__(self):
        self.conn = frappe.cache()

    def __getattr__(self, name):
        method = getattr(redis.Redis, name)
        return lambda *a, **kw: method(self.conn, *a, **kw)


def _redis():
    return _R()


def _worker_recently_seen(r, site) -> bool:
    seen = r.get(_k("worker_seen", site))
    if not seen:
        return False
    try:
        return time.time() - json.loads(_decode(seen))["at"] < WORKER_STALE_SECONDS
    except (ValueError, KeyError, TypeError):
        return False


def _decode(value):
    if isinstance(value, bytes | bytearray):
        return value.decode()
    return value


READY_AUTH = {
    "user_exists": True,
    "user_status": "Active",
    "ready_for_streaming": True,
    "has_mcp_servers": True,
    "active_server_count": 1,
}


def demo_capabilities(defaults: dict) -> dict:
    caps = dict(defaults)
    caps["billing_enabled"] = False
    caps["version"] = "demo"
    caps["features"] = dict(caps.get("features") or {}, billing=False)
    return caps


class DemoClient:
    """Stands in for assistant_runtime_sdk.AssistantRuntimeClient."""

    def __init__(self, timeout=None):
        self.timeout = timeout
        # Resolve the site now: stream_chat runs in the relay thread, which
        # has its own Frappe context, but keep a copy in case it doesn't.
        self.site = getattr(frappe.local, "site", None)

    # ---- the turn -----------------------------------------------------
    def stream_chat(
        self,
        session_id,
        message=None,
        user_id=None,
        context=None,
        model_id=None,
        attachments=None,
        system_prompt_addendum=None,
        **kw,
    ):
        site = getattr(frappe.local, "site", None) or self.site
        turn_id = frappe.generate_hash(length=16)
        message_id = kw.get("message_id") or kw.get("continue_from_message_id")
        turn = {
            "turn_id": turn_id,
            "session_id": session_id,
            "user": frappe.session.user if getattr(frappe.local, "session", None) else user_id,
            "user_id": user_id,
            "message": message,
            "message_id": message_id,
            "interrupt_response": kw.get("interrupt_response"),
            "context": _trim_context(context),
            "queued_at": time.time(),
        }
        r = _redis()
        r.rpush(_k("turns", site), json.dumps(turn, default=str))
        r.expire(_k("turns", site), KEY_TTL)
        # A new turn clears an old Stop for this conversation.
        r.delete(_k(f"cancel:{session_id}", site))
        return self._events(site, turn_id, session_id)

    def _events(self, site, turn_id, session_id):
        r = _redis()
        started = time.time()
        ev_key = _k(f"ev:{turn_id}", site)
        finished = False
        try:
            while True:
                item = r.blpop([ev_key], timeout=HEARTBEAT_SECONDS)
                now = time.time()
                if not item:
                    claimed = r.get(_k(f"claimed:{turn_id}", site))
                    limit = (
                        PICKUP_TIMEOUT_SECONDS if _worker_recently_seen(r, site) else OFFLINE_TIMEOUT_SECONDS
                    )
                    if not claimed and now - started > limit:
                        finished = True
                        yield {
                            "event": "stream_error",
                            "data": {
                                "error": "The AI worker is offline, so nobody picked up this message. Try again in a few minutes.",
                                "error_code": "EXECUTOR_OFFLINE",
                            },
                        }
                        return
                    if now - started > TURN_TIMEOUT_SECONDS:
                        finished = True
                        yield {
                            "event": "stream_error",
                            "data": {"error": "The AI took too long to answer.", "error_code": "EXECUTOR_TIMEOUT"},
                        }
                        return
                    yield {"event": "heartbeat", "data": {}}
                    continue
                try:
                    event = json.loads(_decode(item[1]))
                except (TypeError, ValueError):
                    continue
                if event.get("event") in TERMINAL_EVENTS:
                    finished = True
                yield event
                if finished:
                    return
        finally:
            # The relay closes this generator on Stop: tell the worker.
            if not finished:
                r.set(_k(f"cancel:{session_id}", site), 1, ex=KEY_TTL)

    def cancel_session(self, session_id, *args, **kw):
        r = _redis()
        r.set(_k(f"cancel:{session_id}", self.site), 1, ex=KEY_TTL)
        return {"success": True}

    # ---- gates and boot calls ----------------------------------------
    def get_user_auth_status(self, user_id=None, *args, **kw):
        return dict(READY_AUTH)

    def get_terms_status(self, *args, **kw):
        return {"acceptance_required": False}

    def get_tenant_info(self, *args, **kw):
        return {
            "subscription": {
                "plan": "Demo",
                "status": "active",
                "credit_quota": -1,
                "credits_used": 0,
                "credit_balance": 0,
            },
            "preferred_model": "claude",
        }

    def list_available_models(self, *args, **kw):
        return {
            "models": [{"model_id": "claude", "name": "Claude", "tier": "Standard"}],
            "default_model": "claude",
            "auto_mode": None,
        }

    def get_my_credit_status(self, *args, **kw):
        return {"has_individual_limit": False}

    def get_pending_interrupt(self, *args, **kw):
        return {"pending": False}

    def get_notifications(self, *args, **kw):
        return {"notifications": []}

    def get_payment_instrument(self, *args, **kw):
        return {}

    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)

        def _stub(*args, **kw):
            return {}

        return _stub


def _trim_context(context, limit=6000):
    if not context:
        return None
    try:
        text = json.dumps(context, default=str)
    except (TypeError, ValueError):
        text = str(context)
    return text[:limit]


# ---- worker endpoints --------------------------------------------------


def _require_worker():
    frappe.only_for("System Manager")


@frappe.whitelist(methods=["POST"])
def claim(worker_id: str | None = None, wait: int = 20):
    """Long-poll for the next queued turn. Returns the turn, or None."""
    _require_worker()
    wait = max(1, min(int(wait or 20), 25))
    r = _redis()
    # Mark the worker seen before waiting, so an idle worker still counts as online.
    r.set(_k("worker_seen"), json.dumps({"worker_id": worker_id, "at": time.time()}), ex=KEY_TTL)
    item = r.blpop([_k("turns")], timeout=wait)
    if not item:
        return None
    turn = json.loads(_decode(item[1]))
    r.set(_k(f"claimed:{turn['turn_id']}"), worker_id or "worker", ex=KEY_TTL)
    turn["mcp_token"] = _issue_turn_token(r, turn)
    return turn


# ---- turn tokens ---------------------------------------------------------
# The worker's MCP calls run as the person who sent the message, never as one
# shared AI user. Each claimed turn gets a random token bound to the turn's
# sender, read from the turn the site queued itself. The token ends with the
# turn: on its terminal event, or after TURN_TIMEOUT_SECONDS.


def _issue_turn_token(r, turn) -> str:
    token = TURN_TOKEN_PREFIX + secrets.token_urlsafe(32)
    record = json.dumps({"user": turn.get("user"), "turn_id": turn["turn_id"]})
    r.set(_k(f"turntok:{token}"), record, ex=TURN_TIMEOUT_SECONDS)
    r.set(_k(f"turntok_of:{turn['turn_id']}"), token, ex=TURN_TIMEOUT_SECONDS)
    return token


def _revoke_turn_token(r, turn_id: str) -> None:
    token = r.get(_k(f"turntok_of:{turn_id}"))
    if token:
        r.delete(_k(f"turntok:{_decode(token)}"))
    r.delete(_k(f"turntok_of:{turn_id}"))


def user_for_turn_token(token: str) -> str | None:
    """The enabled user a live turn token acts as, or None."""
    if not token.startswith(TURN_TOKEN_PREFIX):
        return None
    raw = _redis().get(_k(f"turntok:{token}"))
    if not raw:
        return None
    try:
        user = json.loads(_decode(raw)).get("user")
    except (TypeError, ValueError):
        return None
    if not user or user == "Guest":
        return None
    if not frappe.db.get_value("User", {"name": user, "enabled": 1}, "name"):
        return None
    return user


@frappe.whitelist(methods=["POST"])
def heartbeat(worker_id: str | None = None):
    _require_worker()
    _redis().set(_k("worker_seen"), json.dumps({"worker_id": worker_id, "at": time.time()}), ex=KEY_TTL)
    return {"ok": True}


@frappe.whitelist(methods=["POST"])
def push_events(turn_id: str, session_id: str | None = None, events=None):
    """Append the worker's events for a turn. Returns whether Stop was pressed."""
    _require_worker()
    if isinstance(events, str):
        events = json.loads(events)
    r = _redis()
    key = _k(f"ev:{turn_id}")
    for event in events or []:
        if not isinstance(event, dict) or "event" not in event:
            continue
        event.setdefault("data", {})
        r.rpush(key, json.dumps(event, default=str))
        if event["event"] in TERMINAL_EVENTS:
            _revoke_turn_token(r, turn_id)
    r.expire(key, KEY_TTL)
    cancelled = bool(session_id and r.get(_k(f"cancel:{session_id}")))
    return {"cancel": cancelled}


@frappe.whitelist(methods=["POST"])
def setup_demo(users: str | None = None):
    """Open FAC Chat's gates on this site, for the given users (comma list).

    Seeds the registration fields FAC checks, turns chat on, enables the
    assistant and privacy consent for each user, and clears FAC's caches.
    """
    frappe.only_for("System Manager")
    from frappe_assistant_core.chat.tenant_credentials import store_tenant_secret

    frappe.db.set_single_value(
        "FAC Chat Settings", {"registration_status": "Registered", "tenant_id": "demo"}
    )
    store_tenant_secret("demo-relay-" + "x" * 32)
    frappe.db.set_single_value("Assistant Core Settings", "enable_fac_chat", 1)
    frappe.db.set_single_value("FAC Chat Settings", "cached_capabilities", None)

    done = []
    for user in [u.strip() for u in (users or frappe.session.user).split(",") if u.strip()]:
        if not frappe.db.exists("User", user):
            continue
        frappe.db.set_value("User", user, "assistant_enabled", 1)
        prefs = frappe.db.get_value("FAC Chat User Preferences", {"user": user}, "name")
        if prefs:
            frappe.db.set_value("FAC Chat User Preferences", prefs, "privacy_consent_complete", 1)
        else:
            doc = frappe.new_doc("FAC Chat User Preferences")
            doc.user = user
            doc.privacy_consent_complete = 1
            doc.insert(ignore_permissions=True)
        # FAC's own keys go through Frappe's wrapper, so delete them the same way.
        for key in (f"faco_member:{user}", f"faco_member_last:{user}", f"faco_credit_status:{user}"):
            frappe.cache().delete_value(key)
        done.append(user)

    try:
        from frappe_assistant_core.chat import quota_cache

        quota_cache.clear()
    except Exception:
        pass
    frappe.clear_cache()
    return {"ok": True, "users": done}


@frappe.whitelist()
def worker_status():
    """Whether a worker has checked in recently (for a quick health check)."""
    seen = _redis().get(_k("worker_seen"))
    if not seen:
        return {"online": False}
    data = json.loads(_decode(seen))
    return {"online": time.time() - data["at"] < 90, **data}


MCP_PATH = "/api/method/frappe_assistant_core.api.fac_endpoint.handle_mcp"


def turn_token_auth_hook():
    """Frappe auth hook: let a live turn token sign in, on the MCP URL only.

    Frappe's own `validate_auth` rejects any bearer token it cannot find as an
    OAuth token before the endpoint runs, so the token is checked here first.
    Anywhere else on the site the token is worthless.
    """
    if frappe.session.user not in ("", "Guest"):
        return
    request = getattr(frappe.local, "request", None)
    if request is None or request.path.rstrip("/") != MCP_PATH:
        return
    header = frappe.get_request_header("Authorization", "") or ""
    if not header.startswith("Bearer " + TURN_TOKEN_PREFIX):
        return
    user = user_for_turn_token(header[7:])
    if user:
        # nosemgrep: frappe-setuser — user bound server-side to a live turn token
        frappe.set_user(user)
