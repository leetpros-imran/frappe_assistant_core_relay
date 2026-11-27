import{t as e}from"./asyncToGenerator.BVcl5FgL.js";import{t}from"./objectSpread2.BmonrgTA.js";import{n}from"./mermaid-parser.core.B1_8Q5t1.js";import{n as r}from"./chunk-Y2CYZVJY.DsF7k-Jl.js";import{m as i}from"./src.B0o-SWgN.js";import{H as a,K as o,U as s,a as c,b as l,c as u,f as d,v as f,w as p,y as m}from"./chunk-DU6HZSFF.sqyAVIAU.js";import{i as h}from"./chunk-75Z2AOVW.wba3tdgQ.js";import{t as g}from"./chunk-JWPE2WC7.8F2Hykcr.js";import{p as _}from"./MermaidDiagram.DQCtjcdn.js";var v,y=d.packet,b=(v=class{constructor(){this.packet=[],this.setAccTitle=s,this.getAccTitle=m,this.setDiagramTitle=o,this.getDiagramTitle=p,this.getAccDescription=f,this.setAccDescription=a}getConfig(){let e=h(t(t({},y),l().packet));return e.showBits&&(e.paddingY+=10),e}getPacket(){return this.packet}pushWord(e){e.length>0&&this.packet.push(e)}clear(){c(),this.packet=[]}},r(v,`PacketDB`),v),x=1e4,S=r((e,t)=>{g(e,t);let n=-1,r=[],a=1,{bitsPerRow:o}=t.getConfig();for(let{start:l,end:u,bits:d,label:f}of e.blocks){var s;if(l!==void 0&&u!==void 0&&u<l)throw Error(`Packet block ${l} - ${u} is invalid. End must be greater than start.`);if(l!=null||(l=n+1),l!==n+1){var c;throw Error(`Packet block ${l} - ${(c=u)==null?l:c} is not contiguous. It should start from ${n+1}.`)}if(d===0)throw Error(`Packet block ${l} is invalid. Cannot have a zero bit field.`);for(u!=null||(u=l+((s=d)==null?1:s)-1),d!=null||(d=u-l+1),n=u,i.debug(`Packet block ${l} - ${n} with label ${f}`);r.length<=o+1&&t.getPacket().length<x;){let[e,n]=C({start:l,end:u,bits:d,label:f},a,o);if(r.push(e),e.end+1===a*o&&(t.pushWord(r),r=[],a++),!n)break;({start:l,end:u,bits:d,label:f}=n)}}t.pushWord(r)},`populate`),C=r((e,t,n)=>{if(e.start===void 0)throw Error(`start should have been set during first phase`);if(e.end===void 0)throw Error(`end should have been set during first phase`);if(e.start>e.end)throw Error(`Block start ${e.start} is greater than block end ${e.end}.`);if(e.end+1<=t*n)return[e,void 0];let r=t*n-1,i=t*n;return[{start:e.start,end:r,label:e.label,bits:r-e.start},{start:i,end:e.end,label:e.label,bits:e.end-i}]},`getNextFittingBlock`),w={parser:{yy:void 0},parse:r(function(){var t=e(function*(e){var t;let r=yield n(`packet`,e),a=(t=w.parser)==null?void 0:t.yy;if(!(a instanceof b))throw Error(`parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.`);i.debug(r),S(r,a)});return function(e){return t.apply(this,arguments)}}(),`parse`)},T=r((e,t,n,r)=>{let i=r.db,a=i.getConfig(),{rowHeight:o,paddingY:s,bitWidth:c,bitsPerRow:l}=a,d=i.getPacket(),f=i.getDiagramTitle(),p=o+s,m=p*(d.length+1)-(f?0:o),h=c*l+2,g=_(t);g.attr(`viewBox`,`0 0 ${h} ${m}`),u(g,m,h,a.useMaxWidth);for(let[e,t]of d.entries())E(g,t,e,a);g.append(`text`).text(f).attr(`x`,h/2).attr(`y`,m-p/2).attr(`dominant-baseline`,`middle`).attr(`text-anchor`,`middle`).attr(`class`,`packetTitle`)},`draw`),E=r((e,t,n,{rowHeight:r,paddingX:i,paddingY:a,bitWidth:o,bitsPerRow:s,showBits:c})=>{let l=e.append(`g`),u=n*(r+a)+a;for(let e of t){let t=e.start%s*o+1,n=(e.end-e.start+1)*o-i;if(l.append(`rect`).attr(`x`,t).attr(`y`,u).attr(`width`,n).attr(`height`,r).attr(`class`,`packetBlock`),l.append(`text`).attr(`x`,t+n/2).attr(`y`,u+r/2).attr(`class`,`packetLabel`).attr(`dominant-baseline`,`middle`).attr(`text-anchor`,`middle`).text(e.label),!c)continue;let a=e.end===e.start,d=u-2;l.append(`text`).attr(`x`,t+(a?n/2:0)).attr(`y`,d).attr(`class`,`packetByte start`).attr(`dominant-baseline`,`auto`).attr(`text-anchor`,a?`middle`:`start`).text(e.start),a||l.append(`text`).attr(`x`,t+n).attr(`y`,d).attr(`class`,`packetByte end`).attr(`dominant-baseline`,`auto`).attr(`text-anchor`,`end`).text(e.end)}},`drawWord`),D={draw:T},O={byteFontSize:`10px`,startByteColor:`black`,endByteColor:`black`,labelColor:`black`,labelFontSize:`12px`,titleColor:`black`,titleFontSize:`14px`,blockStrokeColor:`black`,blockStrokeWidth:`1`,blockFillColor:`#efefef`},k={parser:w,get db(){return new b},renderer:D,styles:r(({packet:e}={})=>{let t=h(O,e);return`
	.packetByte {
		font-size: ${t.byteFontSize};
	}
	.packetByte.start {
		fill: ${t.startByteColor};
	}
	.packetByte.end {
		fill: ${t.endByteColor};
	}
	.packetLabel {
		fill: ${t.labelColor};
		font-size: ${t.labelFontSize};
	}
	.packetTitle {
		fill: ${t.titleColor};
		font-size: ${t.titleFontSize};
	}
	.packetBlock {
		stroke: ${t.blockStrokeColor};
		stroke-width: ${t.blockStrokeWidth};
		fill: ${t.blockFillColor};
	}
	`},`styles`)};export{k as diagram};