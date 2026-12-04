// size: 2000x2000
// out: images/stage0/dbt_flavors/dbt_cloud_ide.png
// Reader gets: the dbt Cloud IDE is one browser tab with the file tree on the left, the SQL editor in the middle, and lineage plus a command bar at the bottom.
const F=34, SX=640, R=1980;           // sidebar edge, right edge
const tw=(s,size=F)=>s.length*0.56*size;   // shortcut: estimate, the webfont is not loaded yet when this runs
frame(20,20,1960,1870,'editor');
// top bar
text('dbt / Jaffle Shop Project',170,68,38,'start');
rect(960,32,700,46,{strokeWidth:1.8});
text('Search Project 372475 (Workspace)',1310,66,F,'middle',GREY);
// ---- left sidebar ----
line(SX,90,SX,1890,{strokeWidth:2.2});
text('Current',50,140,F,'start');
text('v  Version control',40,200,F,'start');
rect(580,172,40,40,{strokeWidth:1.8});text('5',600,203,F);
rect(40,225,580,65,{strokeWidth:2.2});line(550,225,550,290,{strokeWidth:1.8});
text('Commit to new branch',70,270,F,'start');text('v',585,268,F);
text('Changes',40,345,F,'start');
text('dbt_project.yml',40,392,F,'start');text('M',610,392,F,'end');
line(20,420,SX,420,{strokeWidth:1.6});
text('v  File explorer',40,470,F,'start');
const tree=[
  [0,'v','docs-cloud',1],[1,'>','.github',1],[1,'>','.vscode',1],[1,'>','analyses',1],[1,'>','data-tests',1],
  [1,'>','dbt_packages',1],[1,'>','docs',1],[1,'>','logs',1],[1,'>','macros',1],[1,'v','models',1],
  [2,'v','marts',1],[3,'','_models.yml'],[3,'','customers.sql'],[3,'','customers.yml',0,'M'],[3,'','locations.sql'],
  [3,'','locations.yml'],[3,'','metricflow_time_spine.sql'],[3,'','order_items.sql'],[3,'','order_items.yml'],[3,'','orders.sql']];
const ty0=525,tl=60;
highlight(115,ty0+12*tl-38,500,52);   // the file open in the editor
tree.forEach(([d,c,n,folder,flag],i)=>{
  const y=ty0+i*tl, x=45+d*30;
  if(c)text(c,x,y,F,'start');
  if(folder)rect(x+30,y-24,30,24,{strokeWidth:1.6});
  text(n,x+(folder?70:25),y,F,'start');
  if(flag)text(flag,610,y,F,'end');
});
// ---- editor tabs + breadcrumb ----
const ex=SX+20;
text('_models.yml',ex+20,140,F,'start');
line(ex+240,95,ex+240,160,{strokeWidth:1.6});
text('customers.sql  x',ex+270,140,F,'start');
line(ex+260,158,ex+540,158,{strokeWidth:3});
line(SX,165,R,165,{strokeWidth:1.6});
text('docs-cloud  >  models  >  marts  >  customers.sql',ex+20,215,F,'start',GREY);
rect(1810,180,140,52,{strokeWidth:1.8});text('Save',1880,216,F,'middle',GREY);
// ---- code ----
const code=[
  ['1','{{'],['2','  config('],['3','    materialized = "table",'],['4','    tags = ["events", "staging"],'],
  ['5','    meta = {"owner": "data-team"},'],['6','    enabled = true'],['7','  )'],['8','}}'],['9',''],
  ['10','with'],['11',''],[null,'Preview CTE'],['12','customers as ('],['13',''],
  ['14',"    select * from {{ ref('stg_customers') }}"],['15',''],['16','),'],['17',''],[null,'Preview CTE'],
  ['18','orders as ('],['19','']];
const cy0=285,cl=40;
code.forEach(([n,s],i)=>{const y=cy0+i*cl;
  if(n){text(n,ex+60,y,F,'end',GREY);text(s,ex+100,y,36,'start');}
  else text(s,ex+100,y,F,'start',GREY);});
// ---- bottom panel tabs ----
const by=1125;
line(SX,by,R,by,{strokeWidth:2.2});
const tabs=['Copilot','Commands','Results','Problems','Code quality','Compiled code','Lineage'];
const ws=[105,170,115,145,185,220,120],   // measured widths at 34px
      gap=(R-ex-30-ws.reduce((a,b)=>a+b,0))/(tabs.length-1);
let tx=ex+10; tabs.forEach((t,i)=>{text(t,tx,by+48,F,'start');if(i===tabs.length-1)line(tx-6,by+64,tx+ws[i]+6,by+64,{strokeWidth:3.4});tx+=ws[i]+gap;});
line(SX,by+72,R,by+72,{strokeWidth:1.6});
// ---- lineage graph ----
const T=by+72;
rect(1320,T+20,310,60,{strokeWidth:2});text('2+customers+2',1475,T+62,F);
rect(1630,T+20,320,60,{strokeWidth:2.4});text('Update Graph',1790,T+62,F);
const node=(x,y,kind,name,faded)=>{const o=faded?{strokeWidth:1.6,strokeLineDash:[10,8],stroke:GREY}:{strokeWidth:2.2};
  const nl=[].concat(name), w=95+Math.max(...nl.map(s=>tw(s)))+20, h=nl.length*42+18; rect(x,y,w,h,o);
  text(kind,x+16,y+42,F,'start',GREY); lines(nl,x+95,y+42,F,42,'start',faded?GREY:INK); return [x,y,w,h];};
const raw=node(ex,T+110,'SRC','ecom.raw_customers');
const stc=node(raw[0]+raw[2]+60,T+110,'MDL','stg_customers');
const cus=node(stc[0]+stc[2]+60,T+110,'MDL','customers',1);
const sto=node(ex,T+230,'MDL','stg_orders');
const oi=node(sto[0]+sto[2]+60,T+330,'MDL','order_items');
const ord=node(oi[0]+oi[2]+60,T+230,'MDL','orders');
node(oi[0]+oi[2]+60,T+330,'TST',['test_order_items','_compute_to_bools','_correctly'],1);
node(ex,T+480,'TST','test_supply_costs_sum_correctly',1);
const edge=(a,b)=>{const x1=a[0]+a[2],y1=a[1]+30,x2=b[0],y2=b[1]+30;
  arrow([[x1,y1],[(x1+x2)/2,(y1+y2)/2+(y2>y1?8:y2<y1?-8:-6)],[x2-4,y2]],{strokeWidth:1.8});};
edge(raw,stc);edge(stc,cus);edge(ord,cus);edge(sto,ord);edge(sto,oi);edge(oi,ord);
// ---- command / status bar ----
const sb=1760;
line(SX,sb,R,sb,{strokeWidth:1.8});
text('Type a command, ex. dbt build --select <model_name>',ex+10,sb+52,F,'start',GREY);
text('0 errors   0 warnings',R-30,sb+52,F,'end');
text('Defer to: DEV     Status: Connected     dbt version: Fusion (latest)',ex+10,sb+112,F,'start');
signature();
