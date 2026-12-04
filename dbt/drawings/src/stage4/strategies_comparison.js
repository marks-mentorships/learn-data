// size: 2000x1220
// out: images/stage4/incremental_merge/strategies_comparison.png
// Reader gets: which incremental strategies each adapter supports; merge works almost everywhere.
const xs=[30,480,730,960,1290,1670,1970];
const heads=['append','merge','delete+insert','insert_overwrite','microbatch'];
const data=[
  ['dbt-postgres',  [1,1,1,0,1]],
  ['dbt-redshift',  [1,1,1,0,1]],
  ['dbt-bigquery',  [0,1,0,1,1]],
  ['dbt-spark',     [1,1,0,1,1]],
  ['dbt-databricks',[1,1,0,1,1]],
  ['dbt-snowflake', [1,1,1,1,1]],
  ['dbt-trino',     [1,1,1,0,0]],
  ['dbt-fabric',    [1,0,1,0,0]],
  ['dbt-athena',    [1,1,0,1,0]],
  ['dbt-teradata',  [1,1,1,0,1]],
];
const y0=40, hh=110, rh=95, yE=y0+hh+data.length*rh;
highlight(xs[2]+8,y0+6,xs[3]-xs[2]-16,yE-y0-12);   // merge: the strategy this lesson is about
rect(xs[0],y0,xs[6]-xs[0],yE-y0);
line(xs[0],y0+hh,xs[6],y0+hh+2,{strokeWidth:3.2});
data.forEach((_,i)=>i&&line(xs[0],y0+hh+i*rh,xs[6],y0+hh+i*rh+2,{strokeWidth:1.8}));
xs.slice(1,-1).forEach(x=>line(x,y0,x+2,yE,{strokeWidth:2}));
text('data platform adapter',xs[0]+20,y0+70,40,'start');
heads.forEach((h,i)=>text(h,(xs[i+1]+xs[i+2])/2,y0+70,40));
const check=(cx,cy)=>curve([[cx-24,cy-2],[cx-8,cy+18],[cx+28,cy-28]],{strokeWidth:4});
const dash=(cx,cy)=>line(cx-16,cy,cx+16,cy+1,{strokeWidth:2.6,stroke:GREY});
data.forEach(([n,v],r)=>{const cy=y0+hh+r*rh+rh/2;
  text(n,xs[0]+25,cy+14,42,'start');
  v.forEach((ok,c)=>(ok?check:dash)((xs[c+1]+xs[c+2])/2,cy));
});
signature();
