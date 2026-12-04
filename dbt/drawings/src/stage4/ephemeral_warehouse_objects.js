// size: 2000x1100
// out: images/stage4/ephemeral_model/ephemeral_warehouse_objects.png
// Reader gets: once ephemeral (and the old table is cleaned up), dev.duckdb has no int_order_payments object, yet fct_orders still has its 99 rows.
text('gone from the warehouse, still in fct_orders',1000,100,74);
cyl(90,190,800,820);
text('once the old table is dropped',490,935,36,'middle',GREY);   // leftover from view_to_table persists until cleaned
text('dev.duckdb',490,300,54);
const row=(y,name,note,dashed)=>{rect(170,y,640,130,dashed?{strokeLineDash:[14,12],strokeWidth:2.4}:{});
  text(name,490,y+62,46,'middle',dashed?GREY:INK); text(note,490,y+108,36,'middle',GREY);};
row(390,'stg__payments','view',false);
row(570,'int_order_payments','nothing here',true);
row(750,'fct_orders','table, 99 rows',false);
// terminal 1: the ephemeral cannot be queried
highlight(995,330,920,150);                         // the error: no object to query
let y=frame(980,170,960,340,'terminal','dev.duckdb');
lines(['> select * from int_order_payments','Catalog Error: Table with name','int_order_payments does not exist!'],1010,y+65,38,62);
// terminal 2: but its logic still lives inside fct_orders
y=frame(980,620,960,260,'terminal','dev.duckdb');
lines(['> select count(*) from fct_orders','99'],1010,y+65,38,62);
arrow([[1100,y+170],[1000,y+260],[830,840]],{stroke:BLUE,strokeWidth:3});
text('the CTE did the work',1180,y+250,40,'start',BLUE);
arrow([[970,410],[900,480],[820,600]],{strokeWidth:2.4});
signature();
