// size: 2000x1100
// out: images/stage2/more_staging/staging_one_per_source.png
// Reader gets: each source table gets exactly one staging model (1:1, same grain); a model that joins tables is not staging.
text('one staging model per source table',1000,110,80);
text('sources',430,250,48,'middle',GREY); text('models/staging/',1300,250,48,'middle',GREY);
const rows=[['jaffle_shop.raw_customers','stg__customers'],['jaffle_shop.raw_orders','stg__orders'],['stripe.raw_payments','stg__payments']];
const y0=300,gap=170,bh=110,lx=100,lw=660,rx=1050,rw=500;
highlight(rx-25,y0-25,rw+50,2*gap+bh+50);          // the staging layer: three clean 1:1 models
rows.forEach(([s,m],i)=>{const y=y0+i*gap;
  rect(lx,y,lw,bh); text(s,lx+lw/2,y+70,44);
  rect(rx,y,rw,bh); text(m,rx+rw/2,y+70,48);
  arrow([[lx+lw+20,y+bh/2],[(lx+lw+rx)/2,y+bh/2-10],[rx-15,y+bh/2]],{strokeWidth:2.6});
});
lines(['1 row in,','1 row out'],1700,y0+gap+30,46,60,'start');
arrow([[1680,y0+gap+20],[1640,y0+gap+20],[rx+rw+20,y0+gap+bh/2-10]],{stroke:BLUE,strokeWidth:3});
// the anti-pattern: one model joining all three
const by=y0+3*gap+40;
rect(300,by,560,bh,{strokeLineDash:[14,12],strokeWidth:2.4}); text('stg__all_orders',580,by+70,48);
line(180,by+20,250,by+90,{strokeWidth:4}); line(180,by+90,250,by+20,{strokeWidth:4});   // big X: not a staging model
lines(['joins customers + orders + payments:','that is fct_orders, not staging'],930,by+40,44,60);
signature();
