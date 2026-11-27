import{t as e}from"./asyncToGenerator.BVcl5FgL.js";import{t}from"./objectSpread2.BmonrgTA.js";import{n}from"./mermaid-parser.core.B1_8Q5t1.js";import{n as r}from"./chunk-Y2CYZVJY.DsF7k-Jl.js";import{m as i}from"./src.B0o-SWgN.js";import{D as a,H as o,K as s,U as c,a as l,b as u,c as d,f,v as p,w as m,y as h}from"./chunk-DU6HZSFF.sqyAVIAU.js";import{i as g}from"./chunk-75Z2AOVW.wba3tdgQ.js";import{t as _}from"./chunk-JWPE2WC7.8F2Hykcr.js";import{p as v}from"./MermaidDiagram.DQCtjcdn.js";var y={showLegend:!0,ticks:5,max:null,min:0,graticule:`circle`},b=32,x={axes:[],curves:[],options:y},S=structuredClone(x),C=f.radar,w=r(()=>g(t(t({},C),u().radar)),`getConfig`),T=r(()=>S.axes,`getAxes`),E=r(()=>S.curves,`getCurves`),D=r(()=>S.options,`getOptions`),O=r(e=>{S.axes=e.map(e=>{var t;return{name:e.name,label:(t=e.label)==null?e.name:t}})},`setAxes`),k=r(e=>{S.curves=e.map(e=>{var t;return{name:e.name,label:(t=e.label)==null?e.name:t,entries:A(e.entries)}})},`setCurves`),A=r(e=>{if(e[0].axis==null)return e.map(e=>e.value);let t=T();if(t.length===0)throw Error(`Axes must be populated before curves for reference entries`);return t.map(t=>{let n=e.find(e=>{var n;return((n=e.axis)==null?void 0:n.$refText)===t.name});if(n===void 0)throw Error(`Missing entry for axis `+t.label);return n.value})},`computeCurveEntries`),j={getAxes:T,getCurves:E,getOptions:D,setAxes:O,setCurves:k,setOptions:r(e=>{var t,n,r,a,o,s,c,l,u,d;let f=e.reduce((e,t)=>(e[t.name]=t,e),{});S.options={showLegend:(t=(n=f.showLegend)==null?void 0:n.value)==null?y.showLegend:t,ticks:(r=(a=f.ticks)==null?void 0:a.value)==null?y.ticks:r,max:(o=(s=f.max)==null?void 0:s.value)==null?y.max:o,min:(c=(l=f.min)==null?void 0:l.value)==null?y.min:c,graticule:(u=(d=f.graticule)==null?void 0:d.value)==null?y.graticule:u},S.options.ticks>b&&(i.warn(`Radar diagram ticks (${S.options.ticks}) exceeds maximum allowed (${b}). Using ${b} instead.`),S.options.ticks=b)},`setOptions`),getConfig:w,clear:r(()=>{l(),S=structuredClone(x)},`clear`),setAccTitle:c,getAccTitle:h,setDiagramTitle:s,getDiagramTitle:m,getAccDescription:p,setAccDescription:o},M=r(e=>{_(e,j);let{axes:t,curves:n,options:r}=e;j.setAxes(t),j.setCurves(n),j.setOptions(r)},`populate`),N={parse:r(function(){var t=e(function*(e){let t=yield n(`radar`,e);i.debug(t),M(t)});return function(e){return t.apply(this,arguments)}}(),`parse`)},P=r((e,t,n,r)=>{var i;let a=r.db,o=a.getAxes(),s=a.getCurves(),c=a.getOptions(),l=a.getConfig(),u=a.getDiagramTitle(),d=F(v(t),l),f=(i=c.max)==null?Math.max(...s.map(e=>Math.max(...e.entries))):i,p=c.min,m=Math.min(l.width,l.height)/2;I(d,o,m,c.ticks,c.graticule),L(d,o,m,l),R(d,o,s,p,f,c.graticule,l),V(d,s,c.showLegend,l),d.append(`text`).attr(`class`,`radarTitle`).text(u).attr(`x`,0).attr(`y`,-l.height/2-l.marginTop)},`draw`),F=r((e,t)=>{var n;let r=t.width+t.marginLeft+t.marginRight,i=t.height+t.marginTop+t.marginBottom,a={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return d(e,i,r,(n=t.useMaxWidth)==null||n),e.attr(`viewBox`,`0 0 ${r} ${i}`).attr(`overflow`,`visible`),e.append(`g`).attr(`transform`,`translate(${a.x}, ${a.y})`)},`drawFrame`),I=r((e,t,n,r,i)=>{if(i===`circle`)for(let t=0;t<r;t++){let i=n*(t+1)/r;e.append(`circle`).attr(`r`,i).attr(`class`,`radarGraticule`)}else if(i===`polygon`){let i=t.length;for(let a=0;a<r;a++){let o=n*(a+1)/r,s=t.map((e,t)=>{let n=2*t*Math.PI/i-Math.PI/2;return`${o*Math.cos(n)},${o*Math.sin(n)}`}).join(` `);e.append(`polygon`).attr(`points`,s).attr(`class`,`radarGraticule`)}}},`drawGraticule`),L=r((e,t,n,r)=>{let i=t.length;for(let a=0;a<i;a++){let o=t[a].label,s=2*a*Math.PI/i-Math.PI/2,c=Math.cos(s),l=Math.sin(s);e.append(`line`).attr(`x1`,0).attr(`y1`,0).attr(`x2`,n*r.axisScaleFactor*c).attr(`y2`,n*r.axisScaleFactor*l).attr(`class`,`radarAxisLine`);let u=c>.01?`start`:c<-.01?`end`:`middle`,d=l>.01?`hanging`:l<-.01?`auto`:`central`;e.append(`text`).text(o).attr(`x`,n*r.axisLabelFactor*c+4*c).attr(`y`,n*r.axisLabelFactor*l+4*l).attr(`text-anchor`,u).attr(`dominant-baseline`,d).attr(`class`,`radarAxisLabel`)}},`drawAxes`);function R(e,t,n,r,i,a,o){let s=t.length,c=Math.min(o.width,o.height)/2;n.forEach((t,n)=>{if(t.entries.length!==s)return;let l=t.entries.map((e,t)=>{let n=2*Math.PI*t/s-Math.PI/2,a=z(e,r,i,c);return{x:a*Math.cos(n),y:a*Math.sin(n)}});a===`circle`?e.append(`path`).attr(`d`,B(l,o.curveTension)).attr(`class`,`radarCurve-${n}`):a===`polygon`&&e.append(`polygon`).attr(`points`,l.map(e=>`${e.x},${e.y}`).join(` `)).attr(`class`,`radarCurve-${n}`)})}r(R,`drawCurves`);function z(e,t,n,r){return r*(Math.min(Math.max(e,t),n)-t)/(n-t)}r(z,`relativeRadius`);function B(e,t){let n=e.length,r=`M${e[0].x},${e[0].y}`;for(let i=0;i<n;i++){let a=e[(i-1+n)%n],o=e[i],s=e[(i+1)%n],c=e[(i+2)%n],l={x:o.x+(s.x-a.x)*t,y:o.y+(s.y-a.y)*t},u={x:s.x-(c.x-o.x)*t,y:s.y-(c.y-o.y)*t};r+=` C${l.x},${l.y} ${u.x},${u.y} ${s.x},${s.y}`}return`${r} Z`}r(B,`closedRoundCurve`);function V(e,t,n,r){if(!n)return;let i=(r.width/2+r.marginRight)*3/4,a=-(r.height/2+r.marginTop)*3/4;t.forEach((t,n)=>{let r=e.append(`g`).attr(`transform`,`translate(${i}, ${a+n*20})`);r.append(`rect`).attr(`width`,12).attr(`height`,12).attr(`class`,`radarLegendBox-${n}`),r.append(`text`).attr(`x`,16).attr(`y`,0).attr(`class`,`radarLegendText`).text(t.label)})}r(V,`drawLegend`);var H={draw:P},U=r((e,t)=>{let n=``;for(let r=0;r<e.THEME_COLOR_LIMIT;r++){let i=e[`cScale${r}`];n+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`}return n},`genIndexStyles`),W=r(e=>{let t=a(),n=u(),r=g(t,n.themeVariables);return{themeVariables:r,radarOptions:g(r.radar,e)}},`buildRadarStyleOptions`),G={parser:N,db:j,renderer:H,styles:r(({radar:e}={})=>{let{themeVariables:t,radarOptions:n}=W(e);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${n.axisColor};
		stroke-width: ${n.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${n.axisLabelFontSize}px;
		color: ${n.axisColor};
	}
	.radarGraticule {
		fill: ${n.graticuleColor};
		fill-opacity: ${n.graticuleOpacity};
		stroke: ${n.graticuleColor};
		stroke-width: ${n.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${n.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${U(t,n)}
	`},`styles`)};export{G as diagram};