// size: 2000x1560
// out: images/stage0/what_is_dbt/dbt_lineage_graph.png
// Reader gets: in dbt Explorer every model is a node and every ref() an edge, sources first, metrics last.
// Explorer lays this graph out left to right; it is drawn top to bottom here so every name fits at a readable size.
const CW=19;                                   // approx px per char at 34px
const ty=frame(20,20,1960,1520,'editor','dbt Explorer');
// toolbar
rect(45,ty+25,60,70,{strokeWidth:2.4}); text('x',75,ty+72,40);
rect(120,ty+25,465,70,{strokeWidth:2.4}); text('.. / Jaffle Shop Snowflake',138,ty+72,34,'start');
rect(600,ty+25,620,70,{strokeWidth:2.4}); ell(630,ty+55,24,24,{strokeWidth:2}); line(638,ty+64,648,ty+76,{strokeWidth:2});
text('3+jaffle_shop.marts.customers+3',662,ty+72,34,'start');
rect(1235,ty+25,65,70,{strokeWidth:2.4}); text('↻',1267,ty+74,40);
// graph nodes: [id, tag, name, x, layer]
const NH=96, LY=l=>ty+150+l*165;
const nodes={};
const node=(id,tag,name,x,l)=>{const w=name.length*CW+44,y=LY(l);nodes[id]={x,y,w,cx:x+w/2};
  rect(x,y,w,NH,{fill:'#fff',fillStyle:'solid',strokeWidth:id==='customers'?4:2.6});
  text(tag,x+22,y+38,34,'start',GREY); text(name,x+22,y+80,34,'start');};
highlight(545,LY(4)-18,250,NH+36);              // the selected model
const edge=(a,b)=>{const A=nodes[a],B=nodes[b];const x1=A.cx,y1=A.y+NH,x2=B.cx,y2=B.y;
  curve([[x1,y1],[x1+(x2-x1)*0.15,y1+(y2-y1)*0.45],[x2-(x2-x1)*0.15,y2-(y2-y1)*0.45],[x2,y2]],{strokeWidth:2,roughness:0.9});};
node('raw_orders','SRC','ecom.raw_orders',60,0);
node('stg_orders','MDL','stg_orders',70,1);
node('stg_order_items','MDL','stg_order_items',345,1);
node('stg_products','MDL','stg_products',700,1);
node('stg_supplies','MDL','stg_supplies',1000,1);
node('order_items','MDL','order_items',380,2);
node('raw_customers','SRC','ecom.raw_customers',870,2);
node('orders','MDL','orders',420,3);
node('stg_customers','MDL','stg_customers',900,3);
node('customers','MDL','customers',565,4);
node('customers_sem','SEM','customers',565,5);
node('clo','MET','count_lifetime_orders',150,6);
node('lsp','MET','lifetime_spend_pretax',740,6);
node('aov','MET','average_order_value',470,7);
[['raw_orders','stg_orders'],['stg_orders','order_items'],['stg_order_items','order_items'],['stg_products','order_items'],
 ['stg_supplies','order_items'],['order_items','orders'],['raw_customers','stg_customers'],['orders','customers'],
 ['stg_customers','customers'],['customers','customers_sem'],['customers_sem','clo'],['customers_sem','lsp'],
 ['clo','aov'],['lsp','aov']].forEach(([a,b])=>edge(a,b));
// stg_orders also feeds orders directly
{const A=nodes.stg_orders,B=nodes.orders;curve([[A.cx-60,A.y+NH],[A.cx-80,B.y-120],[B.x-30,B.y+20],[B.x,B.y+NH/2]],{strokeWidth:2,roughness:0.9});}
rect(1130,LY(7),150,NH,{strokeWidth:2.4}); text('lenses',1205,LY(7)+62,34);
// side panel
const px=1330; line(px,ty,px+2,1540,{strokeWidth:2.6});
rect(px+30,ty+30,130,56,{strokeWidth:2.2}); text('Model',px+95,ty+70,34);
text('</>',px+470,ty+68,34); text('x',px+590,ty+68,38);
ell(px+410,ty+58,40,40,{strokeWidth:2}); rect(px+515,ty+42,32,34,{strokeWidth:2});
text('customers',px+30,ty+170,52,'start'); text('jaffle_shop',px+30,ty+220,36,'start',GREY);
text('general',px+90,ty+300,38); line(px+30,ty+322,px+160,ty+322,{strokeWidth:3.4}); line(px+10,ty+330,1960,ty+330,{strokeWidth:1.8});
text('description',px+30,ty+390,34,'start',GREY);
lines(['Customer overview data mart,','offering key details for each','unique customer. One row per','customer.'],px+30,ty+440,34,44);
const R=px+610; let y=ty+660;
const row=(k,v,o={})=>{text(k,px+30,y,34,'start',GREY);
  if(o.below){y+=46;} const t=text(v,R,y,34,'end'); if(o.link)line(R-v.length*CW+20,y+8,R,y+8,{strokeWidth:1.6});
  y+=60;};
row('unique id','model.jaffle_shop.customers',{below:1,link:1});
row('project','Jaffle Shop Snowflake',{link:1});
row('relation','jaffle_shop_dx.prod.customers',{below:1,link:1});
row('language','sql'); row('materialized type','table'); row('contract enforced','False'); row('tags','');
text('latest run',px+30,y,34,'start',GREY); ell(R-75,y-12,170,58,{strokeWidth:2.2}); text('Success',R-75,y,34); y+=60;
row('ended at','Apr 14, 2024, 12:01 AM PDT',{below:1});
row('package','jaffle_shop');
signature();
