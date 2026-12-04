// size: 2000x1100
// out: ../learn_airflow/lessons/img/top_level_code_before_after.png
// Reader gets: Variable.get at top level hits the metadata DB on every parse; moved inside process() it hits the DB once, when the task runs.
const x0=200,x1=1850,n=8,step=(x1-x0)/(n+0.5),tx=i=>x0+70+i*step;
const timeline=(y,label)=>{text(label,x0-120,y-250,50,'start');
  line(x0-40,y,x1,y,{strokeWidth:3});
  for(let i=0;i<n;i++){line(tx(i),y-18,tx(i),y+18,{strokeWidth:2.6});text('parse',tx(i),y+70,36,'middle',GREY);}};
const db=(x,y,o={})=>cyl(x-32,y,64,74,Object.assign({strokeWidth:2.2},o));
// before: a DB hit on every parse
timeline(400,'top level: Variable.get("environment")');
for(let i=0;i<n;i++){db(tx(i),260);line(tx(i),340,tx(i),378,{strokeWidth:2});}
text('a db hit on every parse',x1,150,42,'end',GREY);
// after: one hit, at task run
const y2=880,trun=tx(4)+step/2;
highlight(trun-90,y2-250,180,280);
timeline(y2,'inside process()');
line(trun,y2-110,trun,y2+4,{strokeWidth:5});
db(trun,y2-220);
ell(trun,y2-140,200,230,{stroke:BLUE,strokeWidth:3});
text('task runs:',trun+130,y2-170,42,'start');text('one db hit',trun+130,y2-110,42,'start');
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
