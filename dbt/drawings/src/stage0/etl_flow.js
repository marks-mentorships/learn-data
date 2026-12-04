// size: 2000x1150
// out: images/stage0/etl_vs_elt/etl_flow.png
// Reader gets: in ETL, data is transformed on a separate box before it ever reaches the warehouse.
const poly=(pts,o)=>add(rc.polygon(pts,O(o)));
text('ETL',1000,130,110);
// sources
text('data sources',260,330,58);
const src=['Email CRM','Netsuite','Facebook Ads','Backend DB'];
src.forEach((s,i)=>{rect(80,380+i*160,360,110);text(s,260,450+i*160,46);});
// extract
text('extract',620,600,56);
arrow([[490,660],[620,650],[740,665]],{strokeWidth:2.8});
// transform diamond
const cx=1000,cy=660,r=240;
highlight(cx-160,cy-r-100,320,85);
text('transform',cx,cy-r-40,58);
poly([[cx,cy-r],[cx+r,cy],[cx,cy+r],[cx-r,cy]]);
lines(['rename','cast','join','enrich'],cx,cy-70,46,54,'middle');
text('on a separate box',cx,cy+r+70,44,'middle',GREY);
// load
text('load',1380,600,56);
arrow([[1260,660],[1380,650],[1500,665]],{strokeWidth:2.8});
// warehouse
cyl(1560,480,340,380);
lines(['data','warehouse'],1730,680,48,58,'middle');
signature();
