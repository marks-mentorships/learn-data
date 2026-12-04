// size: 2000x1000
// out: ../learn_airflow/lessons/img/first_tasks_taskflow_xcom.png
// Reader gets: one nested call load(transform(extract())) sets the run order and hands each return value to the next task through xcom.
text('load(transform(extract()))',1000,130,66);
text('one line: order + data',1000,200,40,'middle',GREY);
// tasks
const B=[['extract',120],['transform',810],['load',1500]], by=330, bw=380, bh=140;
B.forEach(([n,x],i)=>{rect(x,by,bw,bh);text(n,x+bw/2,by+90,58);text(String(i+1),x+bw/2,by-25,40,'middle',GREY);});
arrow([[510,by+70],[655,by+60],[800,by+70]]);
arrow([[1200,by+70],[1345,by+60],[1490,by+70]]);
// xcom shelf
const sy=640;
highlight(470,sy+50,370,90);
rect(120,sy,1760,170,{strokeWidth:2.6});
text('xcom',160,sy+55,44,'start',GREY);
text('{"rows": 100}',655,sy+115,42);
text('{"rows": 100, "processed": True}',1345,sy+115,40);
// push down, pull up
arrow([[400,by+bh+10],[440,sy-40],[520,sy+60]],{strokeWidth:2.4});
arrow([[790,sy+60],[860,sy-40],[900,by+bh+10]],{strokeWidth:2.4});
arrow([[1090,by+bh+10],[1100,sy-40],[1130,sy+60]],{strokeWidth:2.4});
arrow([[1600,sy+60],[1620,sy-40],[1640,by+bh+10]],{strokeWidth:2.4});
text('push',395,sy-40,38,'end',GREY); text('pull',900,sy-40,38,'start',GREY);
signature();
