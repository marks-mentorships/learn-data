// size: 2000x1050
// out: ../learn_airflow/lessons/img/variables_connections_connection_flow.png
// Reader gets: the dag code only names "my_db"; the conn type and host live in a Connection record that BaseHook.get_connection looks up by that id.
// dag code: just the name
const t1=frame(60,120,660,420,'editor','dag code');
highlight(170,t1+180,230,70);
lines(['conn = BaseHook','  .get_connection(','    "my_db")'],100,t1+90,44,72);
text('only a name in code',390,640,44,'middle',GREY);
// the connection record in the metadata store
cyl(1100,80,820,800,{strokeWidth:2.8});
text('metadata DB',1510,940,46);
const cx=1170,cy=320,cw=680,rh=88;
text('connection',cx,cy-30,44,'start');
rect(cx,cy,cw,rh*3,{strokeWidth:2.6});
[1,2].forEach(i=>line(cx,cy+i*rh,cx+cw,cy+i*rh,{strokeWidth:1.8}));
line(cx+290,cy,cx+290,cy+3*rh,{strokeWidth:1.8});
[['conn_id','my_db'],['conn_type','postgres'],['host','localhost']].forEach(([k,v],i)=>{
  text(k,cx+30,cy+i*rh+58,40,'start',GREY); text(v,cx+320,cy+i*rh+58,42,'start');});
text('credentials live here',1510,cy+3*rh+90,42,'middle',GREY);
arrow([[400,t1+215],[800,t1+250],[cx-20,cy+rh/2]],{stroke:BLUE,strokeWidth:3.4});
text('looks up',910,t1+350,40,'middle',INK);text('by conn_id',910,t1+405,40,'middle',INK);
// how the record got there
text('$ airflow connections add my_db --conn-type postgres --conn-host localhost',60,1010,36,'start',GREY);
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
