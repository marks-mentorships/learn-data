// size: 2000x1150
// out: images/stage0/etl_vs_elt/elt_flow.png
// Reader gets: in ELT, raw data is extracted and loaded into the warehouse first, and transformed afterwards.
const poly=(pts,o)=>add(rc.polygon(pts,O(o)));
text('ELT',1000,130,110);
// sources, each extracted
text('data sources',230,300,58);
const src=['Email CRM','Netsuite','Facebook Ads','Backend DB'];
const ys=src.map((_,i)=>350+i*165);
src.forEach((s,i)=>{rect(50,ys[i],340,110);text(s,220,ys[i]+70,44);text('extract',415,ys[i]+70,44,'start');});
// converge into load
const lx=760,ly=660;
ys.forEach((y,i)=>arrow([[600,y+55],[665,y+55+(ly-y-55)*0.5+(i<2?-10:10)],[lx-40,ly+(i-1.5)*30]],{strokeWidth:2.2}));
text('load',lx+60,ly+18,56);
arrow([[lx+130,ly],[lx+170,ly-8],[lx+220,ly]],{strokeWidth:2.6});
// warehouse with raw data
cyl(1000,480,320,380);
lines(['data','warehouse','(raw data)'],1160,650,44,54,'middle');
arrow([[1350,ly],[1400,ly-10],[1450,ly]],{strokeWidth:2.6});
// transform panel
rect(1480,300,470,720,{strokeLineDash:[14,12],strokeWidth:2.4});
const cx=1715,cy=700,r=200;
highlight(cx-150,330,300,85);
text('transform',cx,395,58);
poly([[cx,cy-r],[cx+r,cy],[cx,cy+r],[cx-r,cy]]);
lines(['rename','cast','join','enrich'],cx,cy-60,42,48,'middle');
signature();
