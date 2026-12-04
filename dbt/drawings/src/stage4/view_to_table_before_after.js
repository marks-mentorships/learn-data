// size: 2000x1150
// out: images/stage4/view_to_table/view_to_table_before_after.png
// Reader gets: after config(materialized='table') and dbt run, the manifest says "table", DuckDB says BASE TABLE, and reads stop re-running the aggregation.
text('int_order_payments: view to table',1000,100,78);
const lx=80, vx=980, tx=1530, rows=[400,590,780];
highlight(tx-230,rows[1]-70,460,110);                // BASE TABLE: what the warehouse now holds
text('before',vx,250,56,'middle',GREY); text('after',tx,250,56);
rect(vx-230,275,460,8,{strokeWidth:1.6}); rect(tx-230,275,460,8,{strokeWidth:1.6});
const label=(y,a,b)=>{text(a,lx,y-10,44,'start'); text(b,lx,y+45,38,'start',GREY);};
label(rows[0],'manifest.json','config.materialized');
label(rows[1],'information_schema','table_type');
label(rows[2],'every read of it','e.g. from a BI query');
text('"view"',vx,rows[0]+10,50); text('"table"',tx,rows[0]+10,50);
text('VIEW',vx,rows[1]+10,50); text('BASE TABLE',tx,rows[1]+10,50);
lines(['re-runs the','sum() + group by'],vx,rows[2]-10,42,54,'middle');
lines(['reads stored','rows'],tx,rows[2]-10,42,54,'middle');
[rows[0],rows[1],rows[2]+10].forEach(y=>arrow([[vx+195,y-5],[(vx+tx)/2+20,y-25],[tx-180,y-5]],{strokeWidth:2.2}));
line(lx,rows[0]+95,1900,rows[0]+93,{strokeWidth:1.6,stroke:GREY}); line(lx,rows[1]+95,1900,rows[1]+97,{strokeWidth:1.6,stroke:GREY});
lines(["{{ config(materialized='table') }}",'then dbt run --select int_order_payments'],1000,960,40,56,'middle',BLUE);
signature();
