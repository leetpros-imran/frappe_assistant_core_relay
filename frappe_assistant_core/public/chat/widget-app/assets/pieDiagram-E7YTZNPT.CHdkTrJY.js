import{n as e}from"./mermaid-parser.core.CAei_dMh.js";import{n as t}from"./chunk-Y2CYZVJY.DsF7k-Jl.js";import{m as n}from"./src.Co18VCch.js";import{H as r,K as i,U as a,a as o,c as s,f as c,v as l,w as u,x as d,y as f}from"./chunk-DU6HZSFF.IolsZquu.js";import{t as p}from"./ordinal.BAxfPAgN.js";import{n as m}from"./path.fybaL0A-.js";import{m as h}from"./dist.-ZAtSSxn.js";import{t as g}from"./arc.mqMFpF4N.js";import{t as _}from"./array.BifhSqXX.js";import{i as v,p as y}from"./chunk-75Z2AOVW.CSfXUcth.js";import{t as b}from"./chunk-JWPE2WC7.8F2Hykcr.js";import{p as x}from"./MermaidDiagram.D2pwe6Do.js";function S(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function C(e){return e}function w(){var e=C,t=S,n=null,r=m(0),i=m(h),a=m(0);function o(o){var s,c=(o=_(o)).length,l,u,d=0,f=Array(c),p=Array(c),m=+r.apply(this,arguments),g=Math.min(h,Math.max(-h,i.apply(this,arguments)-m)),v,y=Math.min(Math.abs(g)/c,a.apply(this,arguments)),b=y*(g<0?-1:1),x;for(s=0;s<c;++s)(x=p[f[s]=s]=+e(o[s],s,o))>0&&(d+=x);for(t==null?n!=null&&f.sort(function(e,t){return n(o[e],o[t])}):f.sort(function(e,n){return t(p[e],p[n])}),s=0,u=d?(g-c*b)/d:0;s<c;++s,m=v)l=f[s],x=p[l],v=m+(x>0?x*u:0)+b,p[l]={data:o[l],index:s,value:x,startAngle:m,endAngle:v,padAngle:y};return p}return o.value=function(t){return arguments.length?(e=typeof t==`function`?t:m(+t),o):e},o.sortValues=function(e){return arguments.length?(t=e,n=null,o):t},o.sort=function(e){return arguments.length?(n=e,t=null,o):n},o.startAngle=function(e){return arguments.length?(r=typeof e==`function`?e:m(+e),o):r},o.endAngle=function(e){return arguments.length?(i=typeof e==`function`?e:m(+e),o):i},o.padAngle=function(e){return arguments.length?(a=typeof e==`function`?e:m(+e),o):a},o}var T=c.pie,E={sections:new Map,showData:!1,config:T},D=E.sections,O=E.showData,k=structuredClone(T),A={getConfig:t(()=>structuredClone(k),`getConfig`),clear:t(()=>{D=new Map,O=E.showData,o()},`clear`),setDiagramTitle:i,getDiagramTitle:u,setAccTitle:a,getAccTitle:f,setAccDescription:r,getAccDescription:l,addSection:t(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);D.has(e)||(D.set(e,t),n.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:t(()=>D,`getSections`),setShowData:t(e=>{O=e},`setShowData`),getShowData:t(()=>O,`getShowData`)},j=t((e,t)=>{b(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},`populateDb`),M={parse:t(async t=>{let r=await e(`pie`,t);n.debug(r),j(r,A)},`parse`)},N=t(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),P=t(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return w().value(e=>e.value).sort(null)(n)},`createPieArcs`),F={parser:M,db:A,renderer:{draw:t((e,t,r,i)=>{var a,o;n.debug(`rendering pie chart
`+e);let c=i.db,l=d(),u=v(c.getConfig(),l.pie),f=x(t),m=f.append(`g`);m.attr(`transform`,`translate(225,225)`);let{themeVariables:h}=l,[_]=y(h.pieOuterStrokeWidth);_!=null||(_=2);let b=u.legendPosition,S=u.textPosition,C=u.donutHole>0&&u.donutHole<=.9?u.donutHole:0,w=g().innerRadius(C*185).outerRadius(185),T=g().innerRadius(185*S).outerRadius(185*S),E=m.append(`g`);E.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+_/2).attr(`class`,`pieOuterCircle`);let D=c.getSections(),O=P(D),k=[h.pie1,h.pie2,h.pie3,h.pie4,h.pie5,h.pie6,h.pie7,h.pie8,h.pie9,h.pie10,h.pie11,h.pie12],A=0;D.forEach(e=>{A+=e});let j=O.filter(e=>(e.data.value/A*100).toFixed(0)!==`0`),M=p(k).domain([...D.keys()]);E.selectAll(`mySlices`).data(j).enter().append(`path`).attr(`d`,w).attr(`fill`,e=>M(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return u.highlightSlice===`hover`?t+=` highlightedOnHover`:u.highlightSlice===e.data.label&&(t+=` highlighted`),t}),E.selectAll(`mySlices`).data(j).enter().append(`text`).text(e=>(e.data.value/A*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+T.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let N=m.append(`text`).text(c.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),F=[...D.entries()].map(([e,t])=>({label:e,value:t})),I=m.selectAll(`.legend`).data(F).enter().append(`g`).attr(`class`,`legend`);I.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>M(e.label)).style(`stroke`,e=>M(e.label)),I.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>c.getShowData()?`${e.label} [${e.value}]`:e.label);let L=Math.max(...I.selectAll(`text`).nodes().map(e=>{var t;return(t=e==null?void 0:e.getBoundingClientRect().width)==null?0:t})),R=450,z=490,B=F.length*22;switch(b){case`center`:I.attr(`transform`,(e,t)=>{let n=22*F.length/2,r=-L/2-22,i=t*22-n;return`translate(`+r+`,`+i+`)`});break;case`top`:R+=B,I.attr(`transform`,(e,t)=>`translate(${-L/2-22}, ${t*22-185})`),E.attr(`transform`,()=>`translate(0, ${B+22})`);break;case`bottom`:R+=B,I.attr(`transform`,(e,t)=>{let n=-L/2-22,r=t*22- -207;return`translate(`+n+`,`+r+`)`});break;case`left`:z+=22+L,I.attr(`transform`,(e,t)=>{let n=22*F.length/2;return`translate(-207,`+(t*22-n)+`)`}),E.attr(`transform`,()=>`translate(${L+18+4}, 0)`);break;default:z+=22+L,I.attr(`transform`,(e,t)=>{let n=22*F.length/2;return`translate(216,`+(t*22-n)+`)`})}let V=(a=(o=N.node())==null?void 0:o.getBoundingClientRect().width)==null?0:a,H=225-V/2,U=225+V/2,W=Math.min(0,H),G=Math.max(z,U)-W;f.attr(`viewBox`,`${W} 0 ${G} ${R}`),s(f,R,G,u.useMaxWidth)},`draw`)},styles:N};export{F as diagram};