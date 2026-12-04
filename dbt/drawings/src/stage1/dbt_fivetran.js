// size: 2000x1600
// out: images/stage1/ingestion/dbt_fivetran.png
// Reader gets: in the modern stack, Fivetran ingests raw data and dbt transforms it, side by side in the pipelines layer.
const tool=(s,cx,cy,sz=36)=>{const w=s.length*sz*0.55+36;rect(cx-w/2,cy-sz*0.85,w,sz*1.3,{strokeWidth:2});text(s,cx,cy+sz*0.05,sz);};
// header
tool('dbt Labs',640,105,60);text('+',880,125,80);tool('Fivetran',1110,105,60);
const X=400,WW=1185,bw=362,bx=i=>X+30+i*(bw+25);
const card=(i,y,h,label,tools,ls=40)=>{rect(bx(i),y,bw,h,{fill:'#fff',fillStyle:'solid'});text(label,bx(i)+bw/2,y+55,ls);
  const n=tools.length;tools.forEach((t,k)=>tool(t,bx(i)+bw/2,y+h-50-(n-1-k)*62,34));};
// swipes first: ingestion + transformation
highlight(bx(0)-15,605,2*bw+55,230);
// control plane
rect(X,190,WW,330);text('control plane',X+30,240,44,'start');
card(0,270,230,'orchestration',['dbt Labs','Fivetran']);
card(1,270,230,'observability',['dbt Labs']);
card(2,270,230,'metadata & semantics',['dbt Labs','Fivetran'],34);
// pipelines
rect(X,540,WW,380);text('pipelines',X+30,590,44,'start');
card(0,620,190,'ingestion',['Fivetran']);
card(1,620,190,'transformation',['dbt Labs']);
rect(bx(2),620,bw,190,{fill:'#fff',fillStyle:'solid'});text('reverse ETL',bx(2)+bw/2,675,40);
tool('Census',bx(2)+bw/2,735,36);text('a Fivetran company',bx(2)+bw/2,795,34,'middle',GREY);
arrow([[bx(0)+bw/2,822],[bx(0)+bw+12,890],[bx(1)+bw/2,822]],{stroke:BLUE,strokeWidth:3.2});
text('raw data, then models',bx(1)+bw+20,895,34,'start',GREY);
// open compute
rect(X,960,WW,90);text('open compute',X+WW/2,1020,44);
// data lake
rect(X,1090,WW,430);text('data lake',X+30,1140,44,'start');
const wide=(y,label)=>{rect(X+30,y,WW-60,160,{fill:'#fff',fillStyle:'solid'});text(label,X+WW/2,y+55,40);tool('Fivetran',X+WW/2,y+118);};
wide(1165,'catalog & governance');wide(1345,'storage');
// sides
rect(40,720,330,330);
rect(150,800,110,40,{strokeWidth:2});rect(150,850,110,40,{strokeWidth:2});
text('systems of',205,950,44);text('record',205,1005,44);
rect(1610,560,350,330);
text('✦',1785,690,80);text('AI & agents',1785,800,44);
rect(1610,960,350,330);
rect(1720,1020,130,90,{strokeWidth:2});line(1740,1090,1770,1060,{strokeWidth:2});line(1770,1060,1795,1075,{strokeWidth:2});line(1795,1075,1830,1035,{strokeWidth:2});
line(1785,1110,1785,1130,{strokeWidth:2});line(1755,1132,1815,1132,{strokeWidth:2});
text('BI & analytics',1785,1210,44);
signature();
