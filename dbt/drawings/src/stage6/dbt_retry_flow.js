// size: 2000x1050
// out: images/stage6/commands_tour/dbt_retry_flow.png
// Reader gets: when int_order_payments errors mid-build, dbt retry reads run_results.json and re-runs only it and the skipped fct_orders, not the 4 models that passed.
text('dbt retry: only the failed node + downstream',1000,100,74);
text('1st run: dbt build',80,215,44,'start',GREY);
const bh=110;
const node=(x,y,w,name,st)=>{rect(x,y,w,bh,st==='ok'?{strokeWidth:2.4}:{}); text(name,x+w/2,y+50,42,'middle',st==='ok'?GREY:INK); text(st,x+w/2,y+93,36,'middle',st==='ok'?GREY:INK);};
const c1=180,c2=760,c3=1380, w1=400,w2=440,w3=340, r=[260,420,580];
highlight(c2-20,r[2]-20,w2+40,bh+40);               // the node that errored
highlight(c3-20,r[1]-20,w3+40,bh+40);               // and the node it blocked
const e=(x1,y1,x2,y2)=>arrow([[x1,y1],[(x1+x2)/2,(y1+y2)/2-8],[x2,y2]],{strokeWidth:2,stroke:GREY});
e(c1+w1+10,r[0]+55,c2-10,r[0]+55);                 // stg__customers -> dim_customers
arrow([[c1+w1+10,r[0]+85],[c2-40,r[0]+135],[c2+w2/2,r[0]+138],[c3-10,r[1]+28]],{strokeWidth:2,stroke:GREY});   // stg__customers -> fct_orders, under dim_customers
e(c1+w1+10,r[1]+55,c3-10,r[1]+55);                 // stg__orders -> fct_orders
e(c1+w1+10,r[2]+55,c2-10,r[2]+55);                 // stg__payments -> int_order_payments
e(c2+w2+10,r[2]+55,c3-10,r[1]+85);                 // int_order_payments -> fct_orders
node(c1,r[0],w1,'stg__customers','ok'); node(c1,r[1],w1,'stg__orders','ok'); node(c1,r[2],w1,'stg__payments','ok');
node(c2,r[0],w2,'dim_customers','ok'); node(c2,r[2],w2,'int_order_payments','error');
node(c3,r[1],w3,'fct_orders','skipped');
// what retry does
text('then: dbt retry',80,810,50,'start');
lines(['reads target/run_results.json','re-runs int_order_payments + fct_orders','leaves the 4 ok models alone'],520,810,40,58,'start');
arrow([[1350,870],[1500,820],[1550,r[1]+bh+30]],{stroke:BLUE,strokeWidth:3.2});
signature();
