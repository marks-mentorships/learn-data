// size: 2000x1730
// out: images/stage2/dbt_docs/dbt_docs_lineage_example.png
// Reader gets: the docs lineage graph shows every source flowing through staging models into intermediate models and marts, left to right.
const NW=340, LH=42, X=[30,430,830,1230,1630];
const N={};
// node(id, col, centre y, label lines, opts) ; sources are dashed
const node=(id,c,y,lab,o={})=>{N[id]={x:X[c],y,h:18+lab.length*LH,lab,o};};
const src=(id,c,y,lab)=>node(id,c,y,lab,{dash:true});
src('part',0,190,['tpch_test.part']); src('partsupp',0,380,['tpch_test.partsupp']); src('lineitem',0,500,['tpch_test.lineitem']);
src('orders',0,620,['tpch_test.orders']); src('supplier',0,800,['tpch_test.supplier']); src('nation',0,880,['tpch_test.nation']);
src('region',0,960,['tpch_test.region']); src('deutsche',0,1062,['deutsche_boerse.','trading_data']); src('customer',0,1165,['tpch_test.customer']);
node('my_first',0,1300,['my_first_model']); node('json',0,1380,['json_example']);
node('s_parts',1,190,['stg_tpch_parts']); node('s_ps',1,380,['stg_tpch_part_','suppliers']); node('s_li',1,500,['stg_tpch_','line_items']);
node('s_orders',1,620,['stg_tpch_orders']); node('s_sup',1,800,['stg_tpch_suppliers']); node('s_nat',1,880,['stg_tpch_nations']);
node('s_reg',1,960,['stg_tpch_regions']); node('s_cust',1,1100,['stg_tpch_customers']); node('mat_inc',1,1200,['materialization_','incremental']);
node('my_second',1,1300,['my_second_model']); node('json_parse',1,1380,['json_parse_example']);
node('dim_parts',2,180,['dim_parts']); node('order_items',2,290,['order_items']); node('part_suppliers',2,400,['part_suppliers']);
node('t1',2,560,['macro_stg_tpch_','orders_assert_','pos_price']); node('t2',2,720,['stg_tpch_orders_','assert_positive_','price']);
node('t3',2,880,['macro_stg_tphc_','suppliers_assert_','pos_acct_bal']); node('dim_sup',2,1010,['dim_suppliers']); node('dim_cust',2,1090,['dim_customers']);
node('fct_oi',3,350,['fct_order_items']); node('fct_orders',3,470,['fct_orders'],{hl:true});
node('tmv2',3,1010,['test_model_v2']); node('new_cust',3,1090,['New Customers']);
node('agg',4,210,['agg_ship_modes_','hardcoded_pivot']); node('use_vars',4,350,['use_variables']); node('sel',4,470,['select_from_','orders_example']);
const E=[['part','s_parts'],['partsupp','s_ps'],['lineitem','s_li'],['orders','s_orders'],['supplier','s_sup'],['nation','s_nat'],['region','s_reg'],
 ['customer','s_cust'],['customer','mat_inc'],['my_first','my_second'],['json','json_parse'],
 ['s_parts','dim_parts'],['s_parts','part_suppliers'],['s_ps','part_suppliers'],['s_li','order_items'],
 ['s_orders','order_items'],['s_orders','fct_orders'],['s_orders','t1'],['s_orders','t2'],
 ['s_sup','part_suppliers'],['s_sup','t3'],['s_sup','dim_sup'],['s_nat','dim_sup'],['s_nat','dim_cust'],['s_reg','dim_sup'],['s_reg','dim_cust'],['s_cust','dim_cust'],
 ['order_items','fct_oi'],['order_items','fct_orders'],['part_suppliers','fct_oi'],['dim_sup','tmv2'],['dim_cust','new_cust'],
 ['fct_oi','agg'],['fct_oi','use_vars'],['fct_orders','sel']];
text('Lineage Graph',50,90,48,'start');
// edges first, so white node boxes sit on top
E.forEach(([a,b])=>{const A=N[a],B=N[b],x1=A.x+NW,x2=B.x-4,dx=x2-x1;
  arrow([[x1,A.y],[x1+dx*0.5,(A.y+B.y)/2+(B.y>A.y?4:-4)],[x2,B.y]],{strokeWidth:1.8,stroke:GREY,roughness:0.9});});
const hl=N.fct_orders; highlight(hl.x-14,hl.y-hl.h/2-12,NW+28,hl.h+24);
Object.values(N).forEach(n=>{
  rect(n.x,n.y-n.h/2,NW,n.h,Object.assign({strokeWidth:2.4},n.o.hl?{}:{fill:'#fff',fillStyle:'solid'},n.o.dash?{strokeLineDash:[12,9]}:{}));
  n.lab.forEach((s,i)=>{const t=text(s,n.x+NW/2,n.y-n.h/2+48+i*LH,34);t.style.letterSpacing='-1px';});});
// filter bar
line(20,1460,1980,1460,{strokeWidth:2.4});
[['resources','All selected'],['packages','All selected'],['tags','All selected'],['--select','...'],['--exclude','...']].forEach(([k,v],i)=>{
  const x=50+i*330; text(k,x,1525,36,'start',GREY); text(v,x,1600,38,'start');
  if(v!=='...'){line(x+250,1580,x+265,1595,{strokeWidth:2});line(x+265,1595,x+280,1580,{strokeWidth:2});}});
text('Update Graph',1730,1600,40,'middle');
line(1900,1570,1940,1610,{strokeWidth:2.4}); line(1940,1570,1900,1610,{strokeWidth:2.4});
rect(20,20,1960,1630,{strokeWidth:3});
signature();
