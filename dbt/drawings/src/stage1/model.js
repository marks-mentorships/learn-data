// size: 2000x1700
// out: images/stage1/first_model/model.png
// Reader gets: a real project's lineage gets messy fast: 29 sources and models all feed one fact_interaction.
const fs=34,cw=17.6,lh=40;
const N={}; // id -> {x,y(center),w,h,lines,src}
const node=(id,label,x,y,o={})=>{const ls=label.split('|');const w=Math.max(...ls.map(s=>s.length))*cw+40,h=ls.length*lh+28;
  N[id]={x:o.right?x-w:x,y,w,h,ls,src:!!o.src};};
// col A: sources (right-aligned at 440), stacked
const A=[['agent','sid.dim_agent'],['detail','sid.dim_interaction_|detail'],['text','sid.dim_interaction_|text'],
  ['account','sid.dim_account'],['retailer','sid.dim_retailer'],['sla','mappings.int_sla_def'],['plan','sid.dim_plan'],
  ['product','sid.dim_product'],['srcsub','sid.dim_source_|subscription'],['subtype','sid.dim_subscription_|type'],
  ['promo','promo_details_|helper_mpp'],['transcripts','salesforce.live_|chat_transcripts'],['skill','salesforce.skill']];
let ya=50;
A.forEach(([id,l])=>{const h=l.split('|').length*lh+28;node(id,l,440,ya+h/2,{right:true,src:id!=='promo'});ya+=h+24;});
// col B
node('sd','00_add_dimension_|keys_salesforce_date',490,880);node('zu','01_add_dimension_|keys_zuora',490,1020);
node('crm','00_case_rule_match',490,1140);node('mpp','02_add_dimension_|keys_mpp',490,1260);node('chrm','00_chat_rule_match',490,1500);
// col C
node('case','case',990,660);node('union','union_fact_|interaction_subs',940,950);node('chat','chat',990,1370);
// col D
node('f0','00_final_staging_|cases',1320,150);node('f1','01_final_staging_|tasks',1320,310);node('f2','02_final_staging_|live_chat',1320,470);
// tail
node('stage','stage_fact_|interaction',1720,310);node('raw','raw_fact_|interaction',1720,540);
node('latest','00_latest_|values',1720,770);node('fact','fact_|interaction',1720,1000);
const E=`agent>f0 agent>f1 agent>f2 detail>f0 detail>f1 detail>f2 text>f0 text>f1 text>f2
account>f0 account>f2 account>sd account>zu account>mpp account>crm retailer>f1 retailer>f2 retailer>sd retailer>zu retailer>mpp
sla>case sla>crm sla>sd plan>sd plan>zu plan>mpp product>sd product>zu product>mpp
srcsub>sd srcsub>zu srcsub>mpp srcsub>crm subtype>sd subtype>zu subtype>mpp subtype>crm
promo>mpp transcripts>chat transcripts>chrm skill>chrm
sd>union zu>union crm>union mpp>union mpp>chat chrm>chat case>f0 union>f1 union>f2 chat>f2 f0>stage f1>stage f2>stage`.split(/\s+/);
const head=(x,y,a)=>add(rc.polygon([[x,y],[x-16*Math.cos(a-0.5),y-16*Math.sin(a-0.5)],[x-16*Math.cos(a+0.5),y-16*Math.sin(a+0.5)]],O({fill:INK,fillStyle:'solid',strokeWidth:1})));
const eo={strokeWidth:1.5,roughness:0.6,bowing:0.5};
highlight(N.fact.x-25,N.fact.y-N.fact.h/2-22,N.fact.w+50,N.fact.h+44);
E.forEach(e=>{const [a,b]=e.split('>'),s=N[a],t=N[b];const sx=s.x+s.w,sy=s.y,tx=t.x-4,ty=t.y,dx=tx-sx;
  curve([[sx,sy],[sx+dx*0.35,sy+(ty-sy)*0.15],[sx+dx*0.65,sy+(ty-sy)*0.85],[tx,ty]],eo);head(tx,ty,Math.atan2((ty-sy)*0.15,dx*0.35)||0);});
// tail flows downward
const down=(a,b)=>{const s=N[a],t=N[b];const x=s.x+s.w/2;line(x,s.y+s.h/2,x,t.y-t.h/2-4,eo);head(x,t.y-t.h/2-4,Math.PI/2);};
down('stage','raw');down('raw','latest');down('latest','fact');
{const s=N.raw,t=N.fact;curve([[s.x+14,s.y+s.h/2],[1675,700],[1672,900],[t.x-4,t.y]],eo);head(t.x-4,t.y,Math.atan2(t.y-900,t.x-4-1672));}
Object.values(N).forEach(n=>{rect(n.x,n.y-n.h/2,n.w,n.h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.4},n.src?{strokeLineDash:[12,9]}:{}));
  lines(n.ls,n.x+n.w/2,n.y-n.h/2+14+fs*0.95,fs,lh,'middle');});
// legend
rect(1320,1180,110,56,{strokeLineDash:[12,9],strokeWidth:2.4});text('source',1450,1220,36,'start');
rect(1320,1260,110,56,{strokeWidth:2.4});text('model',1450,1300,36,'start');
text('29 nodes upstream',1960,1130,36,'end',GREY);
signature();
