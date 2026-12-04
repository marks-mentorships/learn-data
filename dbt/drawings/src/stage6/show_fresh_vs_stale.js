// size: 2000x1000
// out: images/stage6/dbt_show_command/show_fresh_vs_stale.png
// Reader gets: dbt show compiles the model file as it is now, while a SQL client only sees the table the last dbt run left behind.
const ok=(x,y)=>{ell(x,y,64,64,{strokeWidth:2.6});curve([[x-15,y],[x-4,y+13],[x+17,y-13]],{strokeWidth:3});};
const no=(x,y)=>{ell(x,y,64,64,{strokeWidth:2.6});line(x-14,y-14,x+14,y+14,{strokeWidth:3.2});line(x+14,y-14,x-14,y+14,{strokeWidth:3.2});};
// top: the model file, edited after the last run
rect(60,110,560,210); text('fct_orders.sql',340,200,50); text('changed since last run',340,265,36,'middle',GREY);
text('dbt',760,110,38,'start',GREY);
rect(740,150,700,120); text('dbt show --select fct_orders',1090,225,40);
arrow([[630,215],[690,205],[730,212]],{strokeWidth:3});
arrow([[1450,212],[1500,205],[1545,212]],{strokeWidth:3});
highlight(1560,150,400,120);                      // dbt show sees the current file
ok(1610,210); text('sees the',1660,200,40,'start'); text('change',1660,250,40,'start');
// bottom: the table the last run built
cyl(60,560,560,320); text('dev.duckdb',340,730,48); text('fct_orders from last run',340,800,36,'middle',GREY);
text('SQL client',760,620,38,'start',GREY);
rect(740,660,700,120); text('select * from fct_orders limit 5',1090,735,40);
arrow([[630,725],[690,715],[730,722]],{strokeWidth:3});
arrow([[1450,722],[1500,715],[1545,722]],{strokeWidth:3});
no(1610,720); text('stale',1660,736,44,'start');
// the edit only reaches dbt show
curve([[340,330],[300,420],[340,540]],{stroke:BLUE,strokeWidth:3,strokeLineDash:[12,10]});
text('not built yet',380,450,38,'start',BLUE);
signature();
