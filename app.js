const C={bg:'#f3ead3',ink:'#302c24',green:'#4c7a73',pink:'#a6422a',light:'#e3d5b8',line:'#a79a81',mid:'#89969c',pale:'#c9c7b5'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
let a=[];const add=s=>a.push(s);
function text(x,y,s,size=20,color=C.ink,font='Ledger',extra=''){add(`<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${color}" ${extra}>${esc(s)}</text>`)}
function lines(x,y,ss,size=20,color=C.ink,font='Ledger',gap=size*1.18,extra=''){ss.forEach((s,i)=>text(x,y+i*gap,s,size,color,font,extra))}
function rect(x,y,w,h,fill,extra=''){add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`)}
function line(x,y,X,Y,color=C.ink,w=2,extra=''){add(`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="${w}" ${extra}/>`)}
function circle(x,y,r,fill,extra=''){add(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`)}
const pt=(cx,cy,r,d)=>[cx+r*Math.cos(d*Math.PI/180),cy+r*Math.sin(d*Math.PI/180)];
function wedge(cx,cy,r,start,end){let p=pt(cx,cy,r,start),q=pt(cx,cy,r,end);return `M${cx},${cy}L${p}A${r},${r} 0 ${end-start>180?1:0},1 ${q}Z`}
function arc(cx,cy,r,start,end){let p=pt(cx,cy,r,start),q=pt(cx,cy,r,end);return `M${p}A${r},${r} 0 ${end-start>180?1:0},1 ${q}`}
function pie(cx,cy,r,vals,colors,start=-90){let ang=start; vals.forEach((v,i)=>{add(`<path d="${wedge(cx,cy,r,ang,ang+v*3.6)}" fill="${colors[i]}"/>`);ang+=v*3.6})}
function ring(cx,cy,r,vals,colors,start=-90,inside=.50){pie(cx,cy,r,vals,colors,start);circle(cx,cy,r*inside,C.bg)}
const total=DATA.embarked,difference=total-DATA.arrived,wan=n=>(n/10000).toFixed(1),pct=n=>(100*n/total).toFixed(1),fmt=n=>n.toLocaleString('zh-CN');
const sourceURL='https://legacy.slavevoyages.org/assessment/estimates';
function num(x,y,s,size=38,color=C.ink,extra=''){text(x,y,s,size,color,'Ledger',extra)}
function title(x,y,s){text(x,y,s,26,C.ink,'Ledger','font-weight="600"')}
function note(x,y,ss,size=15,color=C.ink,gap=24){lines(x,y,ss,size,color,'Ledger',gap)}
add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1697" role="img" aria-labelledby="title desc"><title id="title">谁在组织跨海贩运</title><desc id="desc">1501至1866年跨大西洋奴隶贸易，按承运船旗分组的登船人数估计。数据来自SlaveVoyages。等角扇区面积与人数成正比。</desc><defs><style>@font-face{font-family:Ledger;src:url('assets/serif-subset-400.woff2');font-weight:400}@font-face{font-family:Ledger;src:url('assets/serif-subset-600.woff2');font-weight:600}@font-face{font-family:LedgerHeavy;src:url('assets/serif-title-heavy.woff2');font-weight:900}text{font-variant-numeric:lining-nums tabular-nums}</style>
<radialGradient id="paper"><stop offset="0" stop-color="#f8f0dc"/><stop offset=".73" stop-color="#f2e8cf"/><stop offset="1" stop-color="#e6d8b8"/></radialGradient>
<filter id="paperGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="3" stitchTiles="stitch" seed="18"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".45" intercept=".3"/><feFuncG type="linear" slope=".4" intercept=".27"/><feFuncB type="linear" slope=".3" intercept=".2"/><feFuncA type="linear" slope=".22"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter>
<filter id="wash"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="8" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="24" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="3"/></filter>
<pattern id="pressGrain" width="7" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="2" r=".4" fill="#4d3422" opacity=".25"/><path d="M4 5l1 .5M2 7h.7" stroke="#fff4dc" stroke-width=".5" opacity=".45"/></pattern>
<pattern id="sea" width="180" height="230" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><g fill="none" stroke="#683e2c" stroke-width="1.4" opacity=".22"><path d="M-20 20Q15 0 50 20T120 20T190 20M-20 35Q15 15 50 35T120 35T190 35M25 128H145L127 151H44Z M86 128V62L119 115H86M80 78L48 115H80M20 172Q42 157 64 172T108 172T152 172"/><circle cx="33" cy="78" r="10"/><path d="M137 58v30m-15-15h30"/></g></pattern></defs>`);
rect(0,0,1200,1697,'url(#paper)','filter="url(#paperGrain)"');
let paperSeed=3427;const paperRand=()=>{paperSeed=paperSeed*16807%2147483647;return(paperSeed-1)/2147483646};
add('<g filter="url(#wash)" pointer-events="none">');
for(let i=0;i<70;i++){const x=paperRand()*1200,y=paperRand()*1697,r=15+paperRand()*90;add(`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*(.3+paperRand())}" fill="${i%3===0?'#9f7639':'#fffdf3'}" opacity="${.025+paperRand()*.04}"/>`)}
add('</g>');
// Header preserves the reference's strong horizontal masthead and compact deck.
text(36,123,'跨海贩运',105,C.pink,'LedgerHeavy','font-weight="900" letter-spacing="7"');
text(43,158,'THE TRANSATLANTIC SLAVE TRADE',16,C.ink,'Ledger','letter-spacing="2"');
line(39,179,794,179,C.line,1.1);line(39,183,794,183,C.line,.4);
title(838,62,'谁在组织跨海贩运？');num(838,102,'1501 — 1866',29);
note(838,135,['按承运船旗划分的登船人数估计','从海上运输规模，理解贸易体系。'],17,C.ink,28);
// Retain the reference's complete sidebar diagram sequence and original module positions.
const periodColors=[C.green,'#89969c','#b0b6ad','#d2ccb7'];
const leaders=DATA.carriers[0].embarked+DATA.carriers[1].embarked;
const arrivedShare=DATA.arrived/total*100;
const shortCarrier=['葡／巴','英国','法国','西／乌','荷兰','美国','丹／波'];
const periods5=[[1501,1600],[1601,1700],[1701,1750],[1751,1800],[1801,1866]].map(([lo,hi])=>({label:lo+'—'+hi,value:DATA.annual.filter(r=>r.year>=lo&&r.year<=hi).reduce((s,r)=>s+r.embarked,0)}));
function chartGroup(label){add(`<g role="group" aria-label="${label}"><title>${label}</title>`)}
function closeGroup(){add('</g>')}
rect(35,194,305,45,'none',`stroke="${C.line}" stroke-width="1"`);text(49,226,'跨海贩运 · 总体构成',23,C.ink,'Ledger','font-weight="600"');
// Three real pies in the original top-row positions.
chartGroup('总体构成：船旗、时期、抵岸与差额');
[['船旗构成',95],['时期构成',226],['抵岸与差额',352]].forEach(([s,x])=>text(x,266,s,15,C.ink,'Ledger','text-anchor="middle" font-weight="600"'));
const topShares=[...DATA.carriers.slice(0,3).map(c=>c.embarked/total*100),DATA.carriers.slice(3).reduce((s,c)=>s+c.embarked,0)/total*100];
pie(95,334,60,topShares,periodColors);
let ang=-90;topShares.forEach((v,i)=>{const p=pt(95,334,38,ang+v*1.8);lines(p[0],p[1]-3,[['葡／巴','英国','法国','其余'][i],v.toFixed(1)+'%'],10,i===3?C.ink:C.bg,'Ledger',15,'text-anchor="middle" font-weight="600"');ang+=v*3.6});
const periodShares=DATA.periods.map(p=>p.embarked/total*100);pie(226,334,60,periodShares,periodColors);
ang=-90;periodShares.forEach((v,i)=>{const p=pt(226,334,i===0?66:37,ang+v*1.8);if(i!==0)lines(p[0],p[1]-2,[['16世纪','17世纪','18世纪','19世纪*'][i],v.toFixed(1)+'%'],10,i===3?C.ink:C.bg,'Ledger',15,'text-anchor="middle" font-weight="600"');ang+=v*3.6});
text(226,272,'',10);line(228,276,253,287,C.ink,.7);text(260,282,'2.2%',9);text(260,293,'16世纪',8);
pie(352,334,60,[100-arrivedShare,arrivedShare],[C.green,C.pale]);lines(368,298,['差额','14.5%'],10,C.bg,'Ledger',15,'text-anchor="middle"');lines(338,347,['抵岸','85.5%'],12,C.ink,'Ledger',18,'text-anchor="middle"');
note(46,415,['按登船估计分组；19世纪仅计至1866年。','船旗沿用数据库分类，不代表目的地。'],12,C.ink,16);line(34,436,390,436,C.line,1);closeGroup();
// Compact area chart with editorial commentary to its right, exactly as the reference.
chartGroup('年度登船与抵岸面积图及旁注');
text(45,456,'抵岸估计',11,C.ink,'Ledger','font-weight="600"');line(110,452,156,452,C.green,5,'stroke-linecap="round"');text(45,472,'登船估计',11,C.pink,'Ledger','font-weight="600"');line(110,468,156,468,C.pink,5,'stroke-linecap="round"');
const gx=44,gy=605,gw=206,gh=128,maxAnnual=120000;
[0,40000,80000,120000].forEach(n=>{let y=gy-gh*n/maxAnnual;line(gx,y,gx+gw,y,'#a8b69b',.6);text(gx-6,y+3,n/10000,8,C.ink,'Ledger','text-anchor="end"')});
function area(key){let pts=DATA.annual.map(r=>`${gx+(r.year-1501)/365*gw},${gy-r[key]/maxAnnual*gh}`);return `M${gx},${gy}L${pts.join('L')}L${gx+gw},${gy}Z`}
add(`<path d="${area('embarked')}" fill="${C.pink}"/><path d="${area('arrived')}" fill="${C.green}"/>`);
[1501,1600,1700,1800,1866].forEach(y=>text(gx+(y-1501)/365*gw,621,y,8,C.ink,'Ledger','text-anchor="middle"'));text(44,486,'万人／年',8);
lines(270,492,['被迫登船','约 1252 万人'],18,C.pink,'Ledger',24,'font-weight="600"');note(270,542,['运输规模在18世纪','大幅扩张。抵岸记录','不意味着获得自由。'],13,C.ink,19);text(270,614,'逐年估计 · 1501—1866',10);line(36,638,390,638,C.line,.8);closeGroup();
// Eight-row 100%-stacked table; each row shares the same four time periods.
chartGroup('各船旗登船人数的时期分布表');
text(35,675,'各船旗的贩运发生于何时',26,C.ink,'Ledger','font-weight="600"');
const distribution=DATA.carriers.map((c,i)=>({name:shortCarrier[i],full:c.name,values:DATA.periods.map(p=>p.shares[i])}));distribution.push({name:'全部',full:'全部船旗',values:DATA.periods.map(p=>p.embarked)});
distribution.forEach((row,i)=>{const sum=row.values.reduce((s,v)=>s+v,0),y=688+i*20;let x=82;text(39,y+11,row.name,10);row.values.forEach((n,j)=>{let w=n/sum*175;add(`<g data-tip="${row.full}，${DATA.periods[j].label}：${fmt(n)} 人，占该行 ${(n/sum*100).toFixed(1)}%"><title>${row.full}，${DATA.periods[j].label}：${fmt(n)} 人</title>`);rect(x,y,w,16,periodColors[j]);if(w>20)num(x+w/2,y+11,(n/sum*100).toFixed(0),8,j===3?C.ink:C.bg,'text-anchor="middle"');add('</g>');x+=w});line(82,y+16,257,y+16,C.bg,.7)});
DATA.periods.forEach((p,i)=>{rect(274,694+i*24,10,8,periodColors[i]);text(290,702+i*24,p.label,10)});note(274,799,['每行合计100%','数字为取整百分比'],10,C.ink,15);
[0,20,40,60,80,100].forEach(v=>text(82+175*v/100,861,v+'',8,C.ink,'Ledger','text-anchor="middle"'));closeGroup();
// The original bordered TOP 3 card, fully restored.
chartGroup('规模前三船旗卡片');
rect(37,878,225,241,'none',`rx="0" stroke="${C.ink}" stroke-width="1"`);
text(47,913,'规模前三',34,C.ink,'Ledger','font-weight="600"');text(47,948,'承运船旗',29,C.pink,'Ledger','font-weight="600"');
DATA.carriers.slice(0,3).forEach((c,i)=>{num(47,987+i*50,pct(c.embarked)+'%',31,i===0?C.pink:C.ink);text(47,1007+i*50,c.name,15)});closeGroup();
// Five period bubbles, areas (not diameters) proportional to embarkation estimates.
chartGroup('五个时期的运输规模气泡图');
line(282,831,436,831,C.line,1);line(282,843,432,843,C.pink,2,'stroke-linecap="round"');rect(280,854,154,49,'none',`rx="0" stroke="${C.ink}" stroke-width="1"`);text(287,874,'18世纪占登船总量',13,C.ink,'Ledger','font-weight="600"');num(287,897,pct(DATA.periods[2].embarked)+'%',22,C.pink);text(349,896,'约一半',12);
const bubbleMax=Math.max(...periods5.map(p=>p.value));const bubblePos=[[297,940],[336,956],[309,1008],[375,1010],[403,950]];
periods5.forEach((p,i)=>{let [x,y]=bubblePos[i],r=32*Math.sqrt(p.value/bubbleMax);circle(x,y,r,i%2?C.pink:C.green);if(r>16)num(x,y+5,wan(p.value),12,C.bg,'text-anchor="middle"');else num(x,y+3,wan(p.value),7,C.bg,'text-anchor="middle"')});
text(281,920,'1501—1600',9);text(309,927,'1601—1700',9,C.pink);text(386,909,'1801—1866',9);line(400,914,402,920,C.ink,.7);text(274,1055,'1701—1750',9);text(360,1055,'1751—1800',9,C.pink);
line(301,1035,301,1044,C.ink,.7);line(374,1043,374,1047,C.pink,.7);
rect(282,1071,145,48,'none',`rx="0" stroke="${C.ink}" stroke-width="1"`);text(291,1090,'圆面积 ∝ 登船人数',12);text(291,1108,'数字单位：万人',12);closeGroup();line(35,1130,395,1130,C.line,1);
// Multi-segment donut with the source's densely annotated visual structure.
chartGroup('七组船旗运输份额圆环图');
lines(35,1166,['七组船旗的运输份额','葡／巴与英国合计 '+pct(leaders)+'%'],24,C.ink,'Ledger',30,'font-weight="600"');
const ringColors=[C.pink,C.green,'#bd8269','#89969c','#c8a48a','#a7b2a7','#d5cbb5'];
rect(39,1212,17,6,C.pink,'rx="3"');text(63,1220,'葡／巴 · 法国 · 荷兰',10,C.pink);rect(39,1228,17,6,C.green,'rx="3"');text(63,1236,'英国 · 西／乌 · 美国 · 丹／波',10);
const shares=DATA.carriers.map(c=>c.embarked/total*100);
ring(208,1347,101,shares,ringColors,-90,.50);
ang=-90;shares.forEach((v,i)=>{let p=pt(208,1347,i>4?84:75,ang+v*1.8);if(i<5)num(p[0],p[1]+4,v.toFixed(1),i<2?13:10,i===6?C.ink:C.bg,'text-anchor="middle"');ang+=v*3.6});
num(208,1347,'1252',27,C.ink,'text-anchor="middle"');text(208,1367,'万登船估计',11,C.ink,'Ledger','text-anchor="middle"');
// Labels on the outer rim with carefully separated lead-ins for tiny slices.
text(270,1453,'葡／巴 46.7%',11,C.pink,'Ledger','text-anchor="middle"');text(95,1434,'英国 26.0%',11);text(39,1358,'法国 11.0%',10,C.pink);text(38,1320,'西／乌 8.5%',10);text(69,1270,'荷兰 4.4%',10,C.pink);text(126,1251,'美国 2.4%',10);text(219,1251,'丹／波 0.9%',10);
line(179,1249,158,1254,C.ink,.6);line(201,1246,225,1255,C.ink,.6);line(139,1276,120,1271,C.pink,.6);line(112,1305,95,1311,C.ink,.6);closeGroup();
line(34,1473,300,1473,C.line,.8);
// Five fully stacked columns and side commentary, not paired bars.
chartGroup('五个时期的抵岸与差额比例堆叠图');
text(38,1495,'抵岸与差额的时期比较',19,C.ink,'Ledger','font-weight="600"');rect(42,1505,12,5,C.green);text(60,1513,'抵岸估计',9);rect(137,1505,12,5,C.pale);text(155,1513,'两项差额',9);
for(let v=0;v<=100;v+=20){const y=1643-v*1.22;line(44,y,282,y,'#a7b49a',.5);text(40,y+3,v,7,C.ink,'Ledger','text-anchor="end"')}
periods5.forEach((p,i)=>{let [lo,hi]=p.label.split('—').map(Number);let ar=DATA.annual.filter(r=>r.year>=lo&&r.year<=hi).reduce((s,r)=>s+r.arrived,0),v=ar/p.value*100,x=50+i*47;rect(x,1521,33,122,C.pale);rect(x,1643-v*1.22,33,v*1.22,C.green);num(x+16,1643-v*.61,v.toFixed(1),8,C.bg,'text-anchor="middle"');num(x+16,1521+(100-v)*.61+3,(100-v).toFixed(1),8,C.ink,'text-anchor="middle"');text(x+16,1660,lo,8,C.ink,'Ledger','text-anchor="middle"');text(x+16,1667,hi,8,C.ink,'Ledger','text-anchor="middle"')});
text(299,1544,'约 '+(difference/10000).toFixed(0)+' 万人',23,C.pink,'Ledger','font-weight="600"');note(299,1573,['登船与抵岸估计','之间的总差额。'],13,C.ink,20);note(299,1630,['不能据此确定个体','死亡时间和地点。'],12,C.ink,19);closeGroup();
// Hero: equal angle and area proportional to count (r ∝ sqrt(share)).
const cx=578,cy=1324,R=1080,angleWidth=22,angles=[-90,-62,-34,-6,22,50,78];
const radius=share=>R*Math.sqrt(share/50);
add(`<defs><clipPath id="hero"><rect x="578" y="200" width="622" height="1497"/><circle cx="578" cy="1324" r="190"/></clipPath></defs><g clip-path="url(#hero)">`);
add(`<path d="${wedge(cx,cy,R,-90,100)}" fill="${C.light}"/>`);
[10,20,30,40,50].forEach(v=>add(`<path d="${arc(cx,cy,radius(v),-90,100)}" fill="none" stroke="${C.line}" stroke-width="1.2" opacity=".6"/>`));
DATA.carriers.forEach((c,i)=>{const share=c.embarked/total*100,r=radius(share),angle=angles[i],id='sector'+i;const fill=i<3?[C.pink,'#bd6748','#c58b6d'][i]:C.bg;
line(cx,cy,...pt(cx,cy,R,angle),C.line,1.2);
add(`<defs><clipPath id="${id}"><path d="${wedge(cx,cy,r,angle,angle+angleWidth)}"/></clipPath></defs><g class="sector" tabindex="0" data-tip="${esc(c.name)}：登船估计 ${fmt(c.embarked)} 人（${share.toFixed(1)}%）"><title>${esc(c.name)}：${fmt(c.embarked)}人，${share.toFixed(1)}%</title><path d="${wedge(cx,cy,r,angle,angle+angleWidth)}" fill="${fill}"/>`);
if(i<3){rect(cx,cy-r+120,1100,r,'url(#sea)',`clip-path="url(#${id})"`);rect(cx,cy-r,1100,r,'url(#pressGrain)',`clip-path="url(#${id})"`)}add('</g>');
if(i<3){add(`<g transform="translate(${cx} ${cy}) rotate(${angle+90})">`);text(19,-r+57,c.name,i===0?27:30,C.bg,'Ledger','font-weight="600"');text(20,-r+88,c.en,13,C.bg,'Ledger','letter-spacing="1"');num(20,-r+126,wan(c.embarked)+' 万',25,C.bg);add('</g>');}
// Tip percentages are set just beyond each radial end, with the same tangential angle.
if(i<3){let p=pt(cx,cy,r+19,angle+4);add(`<g transform="translate(${p[0]} ${p[1]}) rotate(${angle+90})">`);num(0,0,share.toFixed(1)+'%',i<2?65:49,C.pink);add('</g>');}
if(i>=3){let p=pt(cx,cy,r*.78,angle+10);num(p[0],p[1]+12,share.toFixed(1)+'%',32,C.pink,'text-anchor="middle"');}

});
add('</g>');
[10,20,30,40,50].forEach(v=>num(563,cy-radius(v)+7,v+'%',17,C.pink,'text-anchor="end"'));
// Labels sit outside the shapes, with leaders for the smaller carriers.
const smallLabels=[[982,1470],[921,1592],[734,1622],[438,1454]];
DATA.carriers.slice(3).forEach((c,j)=>{const i=j+3,[x,y]=smallLabels[j],r=radius(c.embarked/total*100),p=pt(cx,cy,r,angles[i]+11);if(j===3){line(p[0],p[1],x-18,p[1],C.line,1);line(x-18,p[1],x-18,y-17,C.line,1)}else line(p[0],p[1],x-8,y-7,C.line,1);text(x,y,c.name,j===3?15:18,C.pink,'Ledger','font-weight="600"');num(x,y+25,wan(c.embarked)+' 万人',17,C.pink)});
line(977,465,1154,465,C.line,1,'stroke-linecap="round"');
lines(980,500,['七组船旗','强迫迁徙的体系'],22,C.pink,'Ledger',35,'font-weight="600"');
note(980,573,['船旗不等于目的地，','也不等于全部受益者。'],15,C.ink,26);
note(838,195,['等角扇区的面积对应人数；','半径按占比的平方根缩放。'],13,C.ink,21);
line(478,1656,1155,1656,C.ink,1);
add(`<a href="sources.html" target="_blank"><text x="478" y="1672" font-family="Ledger" font-size="12" fill="${C.ink}" text-decoration="underline">资料与口径：SlaveVoyages 估计数据库 ↗</text></a>`);
rect(17,17,1166,1663,'none',`stroke="${C.line}" stroke-width=".8" pointer-events="none"`);rect(21,21,1158,1655,'none',`stroke="${C.line}" stroke-width=".35" opacity=".55" pointer-events="none"`);add('</svg>');
const poster=document.getElementById('poster');poster.innerHTML=a.join('');
const tip=document.getElementById('tip');poster.addEventListener('pointermove',e=>{const target=e.target.closest('[data-tip]');if(!target){tip.style.display='none';return}tip.textContent=target.dataset.tip;tip.style.display='block';tip.style.left=Math.min(e.clientX+15,innerWidth-270)+'px';tip.style.top=Math.max(8,e.clientY-46)+'px'});poster.addEventListener('pointerleave',()=>tip.style.display='none');
// Page fitting and explicit zoom share a single scale; graphic coordinates are unchanged.
let viewMode='page',zoom=1;
const main=document.querySelector('main');
const zoomOut=document.getElementById('zoom-out'),zoomIn=document.getElementById('zoom-in');
function availableWidth(){return Math.min(1200,window.innerWidth-(window.innerWidth<=700?24:76))}
function applyZoom(mode,value){
 viewMode=mode;
 if(mode==='page'){
  const header=document.querySelector('.toolbar').getBoundingClientRect().height;
  zoom=Math.min(availableWidth()/1200,Math.max(180,window.innerHeight-header-116)/1697);
 }else if(mode==='width')zoom=availableWidth()/1200;
 else zoom=Math.min(2,Math.max(.15,value));
 const width=1200*zoom;
 poster.style.width=width+'px';
 main.style.width=width>availableWidth()?width+(window.innerWidth<=700?24:76)+'px':'';
 main.style.maxWidth=width>1200?'none':'';
 document.getElementById('zoom-value').textContent=Math.round(zoom*100)+'%';
 document.getElementById('fit-page').setAttribute('aria-pressed',String(mode==='page'));
 document.getElementById('actual').setAttribute('aria-pressed',String(mode==='width'));
 zoomOut.disabled=zoom<=.15;zoomIn.disabled=zoom>=2;
 tip.style.display='none';
}
zoomOut.onclick=()=>applyZoom('manual',Math.round((zoom-.1)*100)/100);
zoomIn.onclick=()=>applyZoom('manual',Math.round((zoom+.1)*100)/100);
document.getElementById('zoom-reset').onclick=()=>applyZoom('manual',1);
document.getElementById('fit-page').onclick=()=>{applyZoom('page');window.scrollTo({top:0,left:0,behavior:'instant'})};
document.getElementById('actual').onclick=()=>{applyZoom('width');window.scrollTo({top:0,left:0,behavior:'instant'})};
window.addEventListener('resize',()=>applyZoom(viewMode,zoom));
applyZoom('page');
document.getElementById('download').onclick=async()=>{let svg=a.join('');const toData=async path=>{const blob=await(await fetch(path)).blob();return await new Promise(r=>{let f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(blob)})};for(const path of ['assets/serif-subset-400.woff2','assets/serif-subset-600.woff2','assets/serif-title-heavy.woff2'])svg=svg.replaceAll(path,await toData(path));const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));let link=document.createElement('a');link.href=url;link.download='transatlantic-trade.svg';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
