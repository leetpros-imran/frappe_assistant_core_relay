import{t as e}from"./asyncToGenerator.BVcl5FgL.js";import{t}from"./objectSpread2.BmonrgTA.js";import{n}from"./mermaid-parser.core.B1_8Q5t1.js";import{n as r}from"./chunk-Y2CYZVJY.DsF7k-Jl.js";import{m as i}from"./src.B0o-SWgN.js";import{D as a,H as o,K as s,U as c,a as l,b as u,c as d,f,v as p,w as m,y as h}from"./chunk-DU6HZSFF.sqyAVIAU.js";import{i as g}from"./chunk-75Z2AOVW.wba3tdgQ.js";import{t as _}from"./chunk-JWPE2WC7.8F2Hykcr.js";import{p as v}from"./MermaidDiagram.DQCtjcdn.js";var y=r(()=>({domains:new Map,transitions:[]}),`createDefaultData`),b=y(),x={getDomains:r(()=>b.domains,`getDomains`),getTransitions:r(()=>b.transitions,`getTransitions`),setDomains:r(e=>{if(e)for(let n of e){var t;let e=n.domain,r=((t=n.items)==null?[]:t).map(e=>({label:e.label}));b.domains.set(e,{name:e,items:r})}},`setDomains`),setTransitions:r(e=>{e&&(b.transitions=e.filter(e=>e.from!==e.to||(i.warn(`Cynefin: self-loop transition on domain "${e.from}" is not meaningful and will be skipped.`),!1)).map(e=>({from:e.from,to:e.to,label:e.label||void 0})))},`setTransitions`),getConfig:r(()=>g(t(t({},f.cynefin),u().cynefin)),`getConfig`),clear:r(()=>{l(),b=y()},`clear`),setAccTitle:c,getAccTitle:h,setDiagramTitle:s,getDiagramTitle:m,getAccDescription:p,setAccDescription:o},S=r(e=>{_(e,x),x.setDomains(e.domains),x.setTransitions(e.transitions)},`populate`),C={parse:r(function(){var t=e(function*(e){let t=yield n(`cynefin`,e);i.debug(t),S(t)});return function(e){return t.apply(this,arguments)}}(),`parse`)};function w(e){let t=e+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}r(w,`seededRandom`);function T(e){let t=0;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t=(t<<5)-t+r,t|=0}return t}r(T,`hashString`);function E(e,t){return typeof e==`number`&&Number.isFinite(e)&&e!==0?e:T(t)}r(E,`resolveSeed`);function D(e,t,n,r){let i=e/2,a=r==null?e*.015:r,o=t/7,s=[];for(let e=0;e<=7;e++){let t=w(n+e*17)*a*2-a;s.push({x:i+t,y:e*o})}let c=`M${s[0].x},${s[0].y}`;for(let e=0;e<s.length-1;e++){let t=s[e],r=s[e+1],i=(t.y+r.y)/2,o=e%2==0?1:-1,l=a*1.5*o*w(n+e*31+7),u=t.x+l,d=i,f=r.x-l;c+=` C${u},${d} ${f},${i} ${r.x},${r.y}`}return c}r(D,`generateFoldPath`);function O(e,t,n,r){let i=t/2,a=r==null?t*.015:r,o=e/7,s=[];for(let e=0;e<=7;e++){let t=w(n+e*23)*a*2-a;s.push({x:e*o,y:i+t})}let c=`M${s[0].x},${s[0].y}`;for(let e=0;e<s.length-1;e++){let t=s[e],r=s[e+1],i=(t.x+r.x)/2,o=e%2==0?1:-1,l=a*1.5*o*w(n+e*37+11),u=i,d=t.y+l,f=i,p=r.y-l;c+=` C${u},${d} ${f},${p} ${r.x},${r.y}`}return c}r(O,`generateHorizontalBoundary`);function k(e,t){let n=e/2,r=t*.5,i=t,a=e*.03;return[`M${n},${r}`,`C${n+a},${r+(i-r)*.2}`,`${n-a*1.5},${r+(i-r)*.55}`,`${n+a*.5},${r+(i-r)*.75}`,`C${n-a},${r+(i-r)*.85}`,`${n+a*.3},${r+(i-r)*.95}`,`${n},${i}`].join(` `)}r(k,`generateCliffPath`);function A(e,t,n,r){return[`M${e-n},${t}`,`A${n},${r} 0 1,1 ${e+n},${t}`,`A${n},${r} 0 1,1 ${e-n},${t}`,`Z`].join(` `)}r(A,`generateConfusionPath`);var j={complex:{model:`Probe → Sense → Respond`,practice:`Emergent Practices`},complicated:{model:`Sense → Analyse → Respond`,practice:`Good Practices`},clear:{model:`Sense → Categorise → Respond`,practice:`Best Practices`},chaotic:{model:`Act → Sense → Respond`,practice:`Novel Practices`},confusion:{model:``,practice:`Disorder`}},M=r((e,t)=>{let n=e/2,r=t/2;return{complex:{cx:n/2,cy:r/2,x:0,y:0,w:n,h:r},complicated:{cx:n+n/2,cy:r/2,x:n,y:0,w:n,h:r},chaotic:{cx:n/2,cy:r+r/2,x:0,y:r,w:n,h:r},clear:{cx:n+n/2,cy:r+r/2,x:n,y:r,w:n,h:r},confusion:{cx:n,cy:r,x:n*.7,y:r*.7,w:n*.6,h:r*.6}}},`getDomainLayouts`),N=r(()=>{let e=a(),t=u();return g(e,t.themeVariables).cynefin},`getCynefinDomainColors`),P=3,F={draw:r((e,t,n,r)=>{var a;let o=r.db,s=o.getDomains(),c=o.getTransitions(),l=o.getDiagramTitle(),u=o.getAccTitle(),f=o.getAccDescription(),p=o.getConfig(),m=N();i.debug(`Rendering Cynefin diagram`);let h=p.width,g=p.height,_=p.padding,y=p.showDomainDescriptions,b=p.boundaryAmplitude,x=h+_*2,S=g+_*2,C={complex:m.complexBg,complicated:m.complicatedBg,clear:m.clearBg,chaotic:m.chaoticBg,confusion:m.confusionBg},w=v(t);d(w,S,x,(a=p.useMaxWidth)==null||a),w.attr(`viewBox`,`0 0 ${x} ${S}`),u&&w.append(`title`).text(u),f&&w.append(`desc`).text(f);let T=w.append(`g`).attr(`transform`,`translate(${_}, ${_})`),F=M(h,g),I=E(p.seed,t),L=T.append(`g`).attr(`class`,`cynefin-backgrounds`),R=[`complex`,`complicated`,`chaotic`,`clear`];for(let e of R){let t=F[e];L.append(`rect`).attr(`class`,`cynefinDomain`).attr(`x`,t.x).attr(`y`,t.y).attr(`width`,t.w).attr(`height`,t.h).attr(`fill`,C[e]).attr(`fill-opacity`,.4).attr(`stroke`,`none`)}let z=T.append(`g`).attr(`class`,`cynefin-boundaries`);z.append(`path`).attr(`class`,`cynefinBoundary`).attr(`d`,D(h,g,I,b)).attr(`fill`,`none`),z.append(`path`).attr(`class`,`cynefinBoundary`).attr(`d`,O(h,g,I+100,b)).attr(`fill`,`none`),z.append(`path`).attr(`class`,`cynefinCliff`).attr(`d`,k(h,g)).attr(`fill`,`none`);let B=h*.15,V=g*.15;T.append(`path`).attr(`class`,`cynefinConfusion`).attr(`d`,A(h/2,g/2,B,V)).attr(`fill`,C.confusion).attr(`fill-opacity`,.5);let H=T.append(`g`).attr(`class`,`cynefin-labels`);for(let e of R){let t=F[e];H.append(`text`).attr(`class`,`cynefinDomainLabel`).attr(`x`,t.cx).attr(`y`,y?t.cy-30:t.cy).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(e.charAt(0).toUpperCase()+e.slice(1))}if(H.append(`text`).attr(`class`,`cynefinDomainLabel`).attr(`x`,h/2).attr(`y`,y?g/2-10:g/2).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(`Confusion`),y){let e=T.append(`g`).attr(`class`,`cynefin-subtitles`);for(let t of R){let n=F[t],r=j[t];e.append(`text`).attr(`class`,`cynefinSubtitle`).attr(`x`,n.cx).attr(`y`,n.cy-10).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(r.model),e.append(`text`).attr(`class`,`cynefinSubtitle`).attr(`x`,n.cx).attr(`y`,n.cy+5).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(r.practice)}e.append(`text`).attr(`class`,`cynefinSubtitle`).attr(`x`,h/2).attr(`y`,g/2+8).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(j.confusion.practice)}let U=T.append(`g`).attr(`class`,`cynefin-items`);for(let e of[`complex`,`complicated`,`chaotic`,`clear`,`confusion`]){let t=s.get(e);if(!t||t.items.length===0)continue;let n=F[e],r=e===`confusion`,i=t.items,a=0;r&&t.items.length>P&&(a=t.items.length-P,i=t.items.slice(0,P));let o;if(r){let e=y?22:14;o=n.cy+e}else o=n.cy+(y?25:15);if([...i].forEach((t,r)=>{let i=o+r*30,a=U.append(`g`),s=a.append(`text`).attr(`class`,`cynefinItemText`).attr(`x`,0).attr(`y`,13).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).text(t.label),c=t.label.length*7,l=s.node();if(l&&typeof l.getBBox==`function`){let e=l.getBBox();e.width>0&&(c=e.width)}let u=c+20,d=n.cx-u/2;a.attr(`transform`,`translate(${d}, ${i})`),a.insert(`rect`,`text`).attr(`class`,`cynefinItem`).attr(`x`,0).attr(`y`,0).attr(`width`,u).attr(`height`,26).attr(`rx`,4).attr(`ry`,4).attr(`fill`,C[e]).attr(`fill-opacity`,.95),s.attr(`x`,u/2).attr(`y`,13)}),a>0){let t=o+i.length*30,r=`+${a} more`,s=U.append(`g`),c=s.append(`text`).attr(`class`,`cynefinItemText`).attr(`x`,0).attr(`y`,13).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`central`).text(r),l=r.length*7,u=c.node();if(u&&typeof u.getBBox==`function`){let e=u.getBBox();e.width>0&&(l=e.width)}let d=l+20,f=n.cx-d/2;s.attr(`transform`,`translate(${f}, ${t})`),s.insert(`rect`,`text`).attr(`class`,`cynefinItemOverflow`).attr(`x`,0).attr(`y`,0).attr(`width`,d).attr(`height`,26).attr(`rx`,4).attr(`ry`,4).attr(`fill`,C[e]).attr(`fill-opacity`,.6),c.attr(`x`,d/2).attr(`y`,13)}}if(c.length>0){let e=w.select(`defs`).empty()?w.append(`defs`):w.select(`defs`),n=`cynefin-arrow-${t}`;e.append(`marker`).attr(`id`,n).attr(`viewBox`,`0 0 10 10`).attr(`refX`,9).attr(`refY`,5).attr(`markerWidth`,6).attr(`markerHeight`,6).attr(`orient`,`auto-start-reverse`).append(`path`).attr(`d`,`M 0 0 L 10 5 L 0 10 z`).attr(`class`,`cynefinArrowHead`);let r=T.append(`g`).attr(`class`,`cynefin-arrows`);c.forEach(e=>{let t=F[e.from],a=F[e.to];if(!t||!a)return;if(e.from===e.to){i.warn(`Cynefin renderer: skipping self-loop on domain "${e.from}"`);return}let o=t.cx,s=t.cy,c=a.cx,l=a.cy,u=(o+c)/2,d=(s+l)/2,f=c-o,p=l-s,m=Math.sqrt(f*f+p*p),h=m*.15,g=-p/m,_=f/m,v=u+g*h,y=d+_*h;r.append(`path`).attr(`class`,`cynefinArrowLine`).attr(`d`,`M${o},${s} Q${v},${y} ${c},${l}`).attr(`fill`,`none`).attr(`marker-end`,`url(#${n})`),e.label&&r.append(`text`).attr(`class`,`cynefinArrowLabel`).attr(`x`,v).attr(`y`,y-6).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`auto`).text(e.label)})}l&&T.append(`text`).attr(`class`,`cynefinTitle`).attr(`x`,h/2).attr(`y`,-_/2).attr(`text-anchor`,`middle`).attr(`dominant-baseline`,`middle`).text(l)},`draw`)},I=r(()=>{let e=a(),t=u();return g(e,t.themeVariables).cynefin},`getCynefinTheme`),L={parser:C,db:x,renderer:F,styles:r(()=>{let e=I();return`
	.cynefinDomain {
		stroke: none;
	}
	.cynefinDomainLabel {
		font-size: ${e.domainFontSize}px;
		font-weight: bold;
		fill: ${e.labelColor};
	}
	.cynefinSubtitle {
		font-size: ${e.itemFontSize-1}px;
		fill: ${e.textColor};
		font-style: italic;
	}
	.cynefinItem {
		fill-opacity: 0.95;
		stroke: ${e.boundaryColor};
		stroke-width: 1;
	}
	.cynefinItemText {
		font-size: ${e.itemFontSize}px;
		fill: ${e.textColor};
	}
	.cynefinItemOverflow {
		fill-opacity: 0.6;
		stroke: ${e.boundaryColor};
		stroke-width: 1;
		stroke-dasharray: 3 2;
	}
	.cynefinBoundary {
		stroke: ${e.boundaryColor};
		stroke-width: ${e.boundaryWidth};
		stroke-dasharray: 6 3;
	}
	.cynefinCliff {
		stroke: ${e.cliffColor};
		stroke-width: ${e.cliffWidth};
	}
	.cynefinConfusion {
		stroke: ${e.boundaryColor};
		stroke-width: 1.5;
		stroke-dasharray: 4 2;
	}
	.cynefinArrowLine {
		stroke: ${e.arrowColor};
		stroke-width: ${e.arrowWidth};
		fill: none;
	}
	.cynefinArrowHead {
		fill: ${e.arrowColor};
		stroke: none;
	}
	.cynefinArrowLabel {
		font-size: ${e.itemFontSize-1}px;
		fill: ${e.textColor};
	}
	.cynefinTitle {
		font-size: ${e.domainFontSize+2}px;
		font-weight: bold;
		fill: ${e.labelColor};
	}
	`},`styles`)};export{L as diagram};