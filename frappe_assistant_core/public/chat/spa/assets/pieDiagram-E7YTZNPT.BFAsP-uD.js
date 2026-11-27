import{t as e}from"./asyncToGenerator.BVcl5FgL.js";import{n as t}from"./mermaid-parser.core.B1_8Q5t1.js";import{n}from"./chunk-Y2CYZVJY.DsF7k-Jl.js";import{m as r}from"./src.B0o-SWgN.js";import{H as i,K as a,U as o,a as s,c,f as l,v as u,w as d,x as f,y as p}from"./chunk-DU6HZSFF.sqyAVIAU.js";import{t as m}from"./ordinal.BAxfPAgN.js";import{n as h}from"./path.DpTTLcd5.js";import{m as g}from"./dist.DCkeyk0U.js";import{t as _}from"./arc.DECWCfrs.js";import{t as v}from"./array.BifhSqXX.js";import{i as y,p as b}from"./chunk-75Z2AOVW.wba3tdgQ.js";import{t as x}from"./chunk-JWPE2WC7.8F2Hykcr.js";import{p as S}from"./MermaidDiagram.DQCtjcdn.js";function C(e,t){return t<e?-1:t>e?1:t>=e?0:NaN}function w(e){return e}function T(){var e=w,t=C,n=null,r=h(0),i=h(g),a=h(0);function o(o){var s,c=(o=v(o)).length,l,u,d=0,f=Array(c),p=Array(c),m=+r.apply(this,arguments),h=Math.min(g,Math.max(-g,i.apply(this,arguments)-m)),_,y=Math.min(Math.abs(h)/c,a.apply(this,arguments)),b=y*(h<0?-1:1),x;for(s=0;s<c;++s)(x=p[f[s]=s]=+e(o[s],s,o))>0&&(d+=x);for(t==null?n!=null&&f.sort(function(e,t){return n(o[e],o[t])}):f.sort(function(e,n){return t(p[e],p[n])}),s=0,u=d?(h-c*b)/d:0;s<c;++s,m=_)l=f[s],x=p[l],_=m+(x>0?x*u:0)+b,p[l]={data:o[l],index:s,value:x,startAngle:m,endAngle:_,padAngle:y};return p}return o.value=function(t){return arguments.length?(e=typeof t==`function`?t:h(+t),o):e},o.sortValues=function(e){return arguments.length?(t=e,n=null,o):t},o.sort=function(e){return arguments.length?(n=e,t=null,o):n},o.startAngle=function(e){return arguments.length?(r=typeof e==`function`?e:h(+e),o):r},o.endAngle=function(e){return arguments.length?(i=typeof e==`function`?e:h(+e),o):i},o.padAngle=function(e){return arguments.length?(a=typeof e==`function`?e:h(+e),o):a},o}var E=l.pie,D={sections:new Map,showData:!1,config:E},O=D.sections,k=D.showData,A=structuredClone(E),j={getConfig:n(()=>structuredClone(A),`getConfig`),clear:n(()=>{O=new Map,k=D.showData,s()},`clear`),setDiagramTitle:a,getDiagramTitle:d,setAccTitle:o,getAccTitle:p,setAccDescription:i,getAccDescription:u,addSection:n(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);O.has(e)||(O.set(e,t),r.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:n(()=>O,`getSections`),setShowData:n(e=>{k=e},`setShowData`),getShowData:n(()=>k,`getShowData`)},M=n((e,t)=>{x(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},`populateDb`),N={parse:n(function(){var n=e(function*(e){let n=yield t(`pie`,e);r.debug(n),M(n,j)});return function(e){return n.apply(this,arguments)}}(),`parse`)},P=n(e=>`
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
`,`getStyles`),F=n(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return T().value(e=>e.value).sort(null)(n)},`createPieArcs`),I={parser:N,db:j,renderer:{draw:n((e,t,n,i)=>{var a,o;r.debug(`rendering pie chart
`+e);let s=i.db,l=f(),u=y(s.getConfig(),l.pie),d=S(t),p=d.append(`g`);p.attr(`transform`,`translate(225,225)`);let{themeVariables:h}=l,[g]=b(h.pieOuterStrokeWidth);g!=null||(g=2);let v=u.legendPosition,x=u.textPosition,C=u.donutHole>0&&u.donutHole<=.9?u.donutHole:0,w=_().innerRadius(C*185).outerRadius(185),T=_().innerRadius(185*x).outerRadius(185*x),E=p.append(`g`);E.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+g/2).attr(`class`,`pieOuterCircle`);let D=s.getSections(),O=F(D),k=[h.pie1,h.pie2,h.pie3,h.pie4,h.pie5,h.pie6,h.pie7,h.pie8,h.pie9,h.pie10,h.pie11,h.pie12],A=0;D.forEach(e=>{A+=e});let j=O.filter(e=>(e.data.value/A*100).toFixed(0)!==`0`),M=m(k).domain([...D.keys()]);E.selectAll(`mySlices`).data(j).enter().append(`path`).attr(`d`,w).attr(`fill`,e=>M(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return u.highlightSlice===`hover`?t+=` highlightedOnHover`:u.highlightSlice===e.data.label&&(t+=` highlighted`),t}),E.selectAll(`mySlices`).data(j).enter().append(`text`).text(e=>(e.data.value/A*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+T.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let N=p.append(`text`).text(s.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),P=[...D.entries()].map(([e,t])=>({label:e,value:t})),I=p.selectAll(`.legend`).data(P).enter().append(`g`).attr(`class`,`legend`);I.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>M(e.label)).style(`stroke`,e=>M(e.label)),I.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>s.getShowData()?`${e.label} [${e.value}]`:e.label);let L=Math.max(...I.selectAll(`text`).nodes().map(e=>{var t;return(t=e==null?void 0:e.getBoundingClientRect().width)==null?0:t})),R=450,z=490,B=P.length*22;switch(v){case`center`:I.attr(`transform`,(e,t)=>{let n=22*P.length/2,r=-L/2-22,i=t*22-n;return`translate(`+r+`,`+i+`)`});break;case`top`:R+=B,I.attr(`transform`,(e,t)=>`translate(${-L/2-22}, ${t*22-185})`),E.attr(`transform`,()=>`translate(0, ${B+22})`);break;case`bottom`:R+=B,I.attr(`transform`,(e,t)=>{let n=-L/2-22,r=t*22- -207;return`translate(`+n+`,`+r+`)`});break;case`left`:z+=22+L,I.attr(`transform`,(e,t)=>{let n=22*P.length/2;return`translate(-207,`+(t*22-n)+`)`}),E.attr(`transform`,()=>`translate(${L+18+4}, 0)`);break;default:z+=22+L,I.attr(`transform`,(e,t)=>{let n=22*P.length/2;return`translate(216,`+(t*22-n)+`)`})}let V=(a=(o=N.node())==null?void 0:o.getBoundingClientRect().width)==null?0:a,H=225-V/2,U=225+V/2,W=Math.min(0,H),G=Math.max(z,U)-W;d.attr(`viewBox`,`${W} 0 ${G} ${R}`),c(d,R,G,u.useMaxWidth)},`draw`)},styles:P};export{I as diagram};