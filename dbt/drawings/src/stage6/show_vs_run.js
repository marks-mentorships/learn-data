// size: 2000x1100
// out: images/stage6/dbt_show_command/show_vs_run.png
// Reader gets: dbt run writes the model into the warehouse, while dbt show only runs the query and prints rows.
// dbt run: reads + writes
text('reads + writes',80,95,40,'start',GREY);
rect(60,130,960,110); text('dbt run --select fct_orders',100,200,46,'start');
cyl(1460,70,440,280); text('dev.duckdb',1680,230,46); text('fct_orders',1680,300,40,'middle',GREY);
arrow([[1040,190],[1240,160],[1440,200]],{strokeWidth:3});
text('create table / view',1240,130,38);
// dbt show: reads only
highlight(40,700,1000,150);
text('reads only',80,665,40,'start',GREY);
rect(60,710,960,120); text('dbt show --select fct_orders --limit 5',90,785,44,'start');
const ct=frame(1150,540,800,340,'terminal')+70;
[['order_id','status','amount'],['1','returned','10.00'],['2','completed','20.00']].forEach((r,i)=>r.forEach((c,j)=>text(c,[1250,1520,1800][j],ct+i*75,38,'middle',i?INK:GREY)));
line(1180,ct+22,1920,ct+24,{strokeWidth:1.8,stroke:GREY});
arrow([[1040,770],[1090,760],[1140,770]],{strokeWidth:3});
curve([[1680,370],[1640,450],[1620,535]],{stroke:BLUE,strokeWidth:3,strokeLineDash:[12,10]});
text('query runs, no write',1600,470,38,'end',BLUE);
text('rows printed, nothing saved',1550,950,40);
signature();
