// size: 2000x1050
// out: images/stage7/analysis_to_model/analysis_graduates.png
// Reader gets: once any one signal shows up, the compile-only analysis graduates into a tested, documented mart that BI tools can query.
const card=(x,w,title,items)=>{rect(x,70,w,580);text(title,x+w/2,145,36);line(x+20,180,x+w-20,182,{strokeWidth:2});
  items.forEach((s,i)=>text(s,x+50,265+i*76,40,'start'));};
card(60,800,'analyses/top_customers_by_revenue.sql',['compile only','no tests','no description','no meta: / tags:','BI tools cannot see it']);
highlight(1150,60,820,600);                          // the production asset
card(1160,800,'models/marts/mart_customer_revenue.sql',["materialized='table'",'tests: unique, not_null','description:','meta: owner, pii','tags: revenue, finance']);
arrow([[880,380],[1010,340],[1140,380]],{stroke:BLUE,strokeWidth:4});
text('graduates',1010,300,42,'middle',BLUE);
// the three signals
text('any one is enough:',60,760,40,'start',GREY);
[['queried more than once',60],['a dashboard depends on it',700],['needs docs or contracts',1340]].forEach(([s,x])=>{rect(x,800,600,110);text(s,x+300,868,40);});
signature();
