// size: 2000x1300
// out: images/stage0/welcome/dbt_overview.png
// out: images/stage0/what_is_dbt/dbt_overview.png
// Reader gets: dbt takes raw data, lets you develop, test & document, and deploy it on your data platform, and serves clean datasets to BI, ML and operational analytics.
const poly=(pts,o)=>add(rc.polygon(pts,O(o)));
const dia=(cx,cy,w,h,o)=>poly([[cx,cy-h/2],[cx+w/2,cy],[cx,cy+h/2],[cx-w/2,cy]],o);
// raw data: scattered dots
text('raw data',270,150,52);
[[180,250,60],[300,265,40],[260,330,80],[370,320,55],[160,380,40],[340,410,40],
 [180,470,60],[300,480,75],[400,475,55],[160,560,40],[250,600,55],[360,590,40],
 [320,660,80],[420,640,55],[230,700,40],[360,740,40],[290,780,60]]
 .forEach(([x,y,d])=>ell(x,y,d,d,{strokeWidth:2.4}));
arrow([[470,360],[530,430],[610,480]],{strokeWidth:2.6});
arrow([[470,640],[530,560],[610,510]],{strokeWidth:2.6});
// platform with dbt
poly([[560,870],[1080,760],[1440,840],[920,980]],{strokeWidth:3});
highlight(890,820,200,90);
rect(900,825,180,80,{strokeWidth:2.8});
text('dbt',990,885,56);
// develop / test & document / deploy
text('develop',760,150,50);
lines(['test &','document'],1000,115,50,56,'middle');
text('deploy',1250,150,50);
dia(760,490,270,560);
[[740,330],[790,370],[720,420],[780,470],[740,520],[800,560],[730,610],[780,650]].forEach(([x,y])=>ell(x,y,12,20,{fill:INK,fillStyle:'solid',strokeWidth:1}));
[[1000,300],[960,450],[1050,450],[1000,600]].forEach(([x,y])=>dia(x,y,150,190,{strokeWidth:2.6}));
dia(1250,490,270,560);
ell(1250,490,140,140,{strokeWidth:3});
curve([[1200,490],[1235,530],[1300,440]],{strokeWidth:4});
// datasets
text('datasets',1480,240,52);
for(let r=0;r<6;r++)for(let c=0;c<2;c++)ell(1445+c*75,310+r*70,52,52,{strokeWidth:2.4});
// consumers
const cy=480;
arrow([[1580,cy],[1640,cy-30],[1680,cy-150]],{strokeWidth:2.6});
arrow([[1580,cy],[1640,cy-5],[1690,cy]],{strokeWidth:2.6});
arrow([[1580,cy],[1640,cy+30],[1680,cy+150]],{strokeWidth:2.6});
text('BI tools',1710,cy-170,46,'start');
text('ML models',1710,cy+15,46,'start');
lines(['operational','analytics'],1710,cy+175,46,54,'start');
// data platforms
const pl=['Snowflake','Redshift','BigQuery','Databricks'];
pl.forEach((p,i)=>{const x=430+i*300;rect(x,1060,270,90,{strokeWidth:2.6});text(p,x+135,1120,44);});
text('data platforms',1000,1225,50);
line(1000,995,1000,1045,{strokeWidth:2.4});
signature();
