// size: 2000x2500
// out: images/stage2/dbt_docs/dbt_docs_example_2.png
// Reader gets: the lineage panel on a model page shows what feeds it: subscription_transactions_typed flows into fct_subscription_transactions.
const url='localhost:8080/index.html#!/model/model.fishtown_internal_analytics.fct_subscription_transactions';
// browser chrome: tab row + url row
rect(40,40,1920,2350,{strokeWidth:3}); line(40,110,1960,110,{strokeWidth:2.4}); line(40,190,1960,190,{strokeWidth:2.4});
[0,1,2].forEach(i=>ell(80+i*38,75,22,22,{strokeWidth:2}));
rect(200,52,480,58,{strokeWidth:1.8}); text('Overview - DBT Docs',225,94,36,'start'); text('x',650,92,34,'middle',GREY);
rect(80,124,1840,52,{strokeWidth:1.8}); text(url,100,163,34,'start',GREY);
// page header
rect(90,225,150,78,{strokeWidth:2.6}); text('dbt_',165,280,52);
rect(900,225,1010,76,{strokeWidth:1.8}); text('Search for models...',930,276,36,'start',GREY);
line(40,340,1960,340,{strokeWidth:2});
// sidebar
text('Overview',90,410,42,'start');
rect(90,440,270,66,{strokeWidth:2.4}); text('Project',225,486,36);
rect(360,440,270,66,{strokeWidth:1.6}); text('Database',495,486,36,'middle',GREY);
const tree=[[0,'fishtown_internal_analytics',1],[1,'models',1],[2,'admin'],[2,'marts',1],[3,'consulting'],[3,'finance',1],[4,'mrr',1],
 [5,'fct_subscription_transactions',2],[5,'utils'],[4,'transactions'],[3,'product'],[2,'staging'],[2,'util'],[0,'quickbooks'],[0,'redshift'],
 [0,'snowplow',1],[1,'models',1],[2,'base'],[2,'identification'],[2,'page_views',1],
 [3,'snowplow_page_views',3],[3,'snowplow_web_events',3],[3,'snowplow_web_events_internal_fixed',3],[3,'snowplow_web_events_scroll_depth',3],
 [3,'snowplow_web_events_time',3],[3,'snowplow_web_page_context',3]];
const ty0=580,tlh=48;
tree.forEach(([lvl,name,k],i)=>{const x=90+lvl*26,y=ty0+i*tlh;
  if(k>=2){rect(x,y-30,28,36,{strokeWidth:1.8});line(x+6,y-18,x+22,y-18,{strokeWidth:1.2});line(x+6,y-8,x+22,y-8,{strokeWidth:1.2});}
  else {rect(x,y-26,36,26,{strokeWidth:1.8,fill:k?INK:undefined,fillStyle:'hachure',hachureGap:7});}
  if(k===2)rect(x-12,y-44,780-lvl*26,54,{strokeWidth:1.6,strokeLineDash:[8,8]});
  text(name,x+46,y,34,'start',k===1||k===2?INK:GREY);});
// main column
const mx=900;
text('analytics.fct_subscription_transactions',mx,425,42,'start'); text('table',mx+925,425,34,'start',GREY);
['Details','Description','Columns','SQL'].reduce((x,t)=>{text(t,x,510,38,'start');return x+t.length*21+50;},mx);
line(mx,545,1910,545,{strokeWidth:2});
text('Description',mx,610,42,'start');
rect(mx,640,1030,700,{strokeWidth:2.2});
const cx=mx+40;
text('Subscription Transactions - Fact Table',cx,720,44,'start');
text('About this table',cx,800,40,'start');
lines(['This table contains information about revenue','earned by Fishtown Analytics. Transactions are','broken down by month, category, and customer.'],cx,870,36,50,'start',GREY);
text('Data Sources',cx,1050,40,'start');
text('This table is sourced from:',cx,1120,36,'start',GREY);
['Trello boards for consulting clients','Quickbooks','Stripe'].forEach((s,i)=>{ell(cx+12,1180+i*52,10,10,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,cx+40,1192+i*52,36,'start');});
text('Columns',90,1875,42,'start');
rect(90,1900,1820,420,{strokeWidth:2.2});
const cols=[130,280,700,1080,1840];
['TESTS','COLUMN','TYPE','DESCRIPTION','MORE?'].forEach((h,i)=>text(h,cols[i],1970,34,i===4?'middle':'start',GREY));
const rows=[['P','id','character varying','This is a unique identif...'],['F N','customer_id','character varying','The unique id for the ...'],
 ['N','customer_name','character varying','The name of the custo...'],['N','category','character varying','This column indicates ...'],
 ['N','date_month','date','This column indicates ...']];
rows.forEach((r,i)=>{const y=2040+i*62;r.forEach((c,j)=>text(c,cols[j],y,36,'start',j===3?GREY:INK));text('>',cols[4],y,36);});
// lineage button
ell(1840,1760,100,100,{strokeWidth:2.6}); line(1815,1735,1845,1735,{strokeWidth:2.2}); line(1830,1735,1830,1785,{strokeWidth:2.2}); line(1830,1760,1862,1760,{strokeWidth:2.2}); line(1830,1785,1862,1785,{strokeWidth:2.2});
// lineage panel slid over the right of the page
const px=1220,py=560,pw=720,ph=1780;
rect(px,py,pw,ph,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
text('Lineage Graph',px+40,py+80,42,'start');
[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([sx,sy])=>{const cx=px+pw-70+sx*22,cy=py+65+sy*22;line(cx,cy,cx-sx*14,cy,{strokeWidth:2});line(cx,cy,cx,cy-sy*14,{strokeWidth:2});});
const n1=py+520,n2=py+1060;
ell(px+50,n1,30,30,{strokeWidth:2.4});
text('subscription_transactions_typed',px+80,n1+12,36,'start');
arrow([[px+50,n1+30],[px+56,(n1+n2)/2],[px+50,n2-34]],{stroke:BLUE,strokeWidth:3});
highlight(px+70,n2-38,pw-90,68);
ell(px+50,n2,30,30,{fill:INK,fillStyle:'solid',strokeWidth:2.4});
text('fct_subscription_transactions',px+80,n2+12,36,'start');
line(px+pw-80,py+ph-100,px+pw-44,py+ph-64,{strokeWidth:2.4}); line(px+pw-44,py+ph-100,px+pw-80,py+ph-64,{strokeWidth:2.4});
signature();
