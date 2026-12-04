// size: 2000x1400
// out: images/stage5/exposures/exposures_dag.png
// Reader gets: the exposure weekly_dbt_metrics sits at the far right of the lineage, fed by fct_dbt_projects and stg_github__stars.
const ct=frame(10,20,1980,1280,'browser','3+fishtown_internal_analytics.exposures.weekly_dbt_metrics+3');
const N={};
const node=(id,tag,name,x,y,w,o={})=>{rect(x,y,w,110,o);text(tag,x+18,y+42,34,'start',GREY);text(name,x+18,y+90,34,'start');N[id]={l:[x,y+55],r:[x+w,y+55]};};
const edge=(a,b)=>{const [x1,y1]=N[a].r,[x2,y2]=N[b].l,m=(x1+x2)/2;curve([[x1,y1],[m,y1+(y2-y1)*0.15],[m,y2-(y2-y1)*0.15],[x2,y2]],{strokeWidth:2});};
highlight(1595,700,385,150);                 // the exposure: the dashboard at the end of the lineage
text('.. / Internal Analytics',1960,145,34,'end',GREY);
// nodes cut off by the left edge of the canvas, as in the Explorer view
const stubs=[['s0','snapshot_daily',112],['s1','ulticell_migrat…',230],['s2','p_request',350],['s3','velop_request',470],['s4','develop_request',590],['s5','n',800],['s6','run',920]];
stubs.forEach(([id,n,y])=>{rect(-150,y,260,100,{strokeWidth:2.4});text(n,95,y+65,34,'end');N[id]={r:[110,y+50]};});
node('int','MDL','int_cloud__account_plan_history',165,100,575);
node('dev','MDL','stg_cloud__develop_requests',165,360,510);
node('runs','MDL','stg_cloud__runs',165,700,300);
node('rpc','MDL','context_core__rpc_request',165,1010,505);
node('inv','MDL','fct_dbt_invocations',805,700,365);
node('gh','SRC','github.stargazers',805,870,335);
node('proj','MDL','fct_dbt_projects',1225,720,315);
node('stars','MDL','stg_github__stars',1225,880,330);
node('exp','EXP','weekly_dbt_metrics',1615,720,350,{strokeWidth:4.5});
[['s1','dev'],['s2','dev'],['s3','dev'],['s4','dev'],['s1','runs'],['s5','runs'],['s6','runs'],
 ['int','inv'],['dev','inv'],['runs','inv'],['rpc','inv'],['inv','proj'],['gh','stars'],['proj','exp'],['stars','exp']].forEach(([a,b])=>edge(a,b));
// edges from nodes off the canvas
curve([[12,1066],[80,1064],[165,1065]],{strokeWidth:2});
// legend bar
rect(30,1195,1560,80,{strokeWidth:2.2});
text('lenses   resource type ▾',50,1248,34,'start');
text('Model · Source · Snapshot · Seed · Metric · Semantic Model · Exposure',470,1248,34,'start',GREY);
signature();
