// size: 2000x1000
// out: ../learn_airflow/lessons/img/deferrable_sensor_slot_timeline.png
// Reader gets: over a 6 hour wait, poke holds the worker slot the whole time, reschedule only during each poke, deferrable only at the start and on resume.
const x0=620,x1=1880,hx=(x1-x0)/6;
// time axis
line(x0,170,x1,170,{strokeWidth:2.4});
for(let h=0;h<=6;h++){line(x0+h*hx,158,x0+h*hx,182,{strokeWidth:2});text(h+'h',x0+h*hx,140,38,'middle',GREY);}
rect(60,110,50,40,{fill:INK,fillStyle:'hachure',strokeWidth:2});
text('= worker slot held',130,145,38,'start',GREY);
const rows=[['mode="poke"',300],['mode="reschedule"',520],['deferrable=True',740]], bh=80;
highlight(x0+60,rows[2][1]-55,x1-x0-120,110);
rows.forEach(([n,y])=>text(n,60,y+15,46,'start'));
const held=(x,w,y)=>rect(x,y-bh/2,w,bh,{fill:INK,fillStyle:'hachure',hachureGap:14,strokeWidth:2.6});
// poke: whole wait
held(x0,x1-x0,rows[0][1]);
text('held all 6 h',x0,rows[0][1]+95,38,'start',GREY);
// reschedule: only during each poke
for(let h=0;h<=6;h++)held(x0+h*hx-(h===6?34:0),34,rows[1][1]);
line(x0,rows[1][1],x1,rows[1][1],{strokeWidth:1.6,stroke:GREY,strokeLineDash:[12,14]});
text('held only while poking',x0,rows[1][1]+95,38,'start',GREY);
// deferrable: start and resume only
const y2=rows[2][1];
held(x0,40,y2); held(x1-40,40,y2);
line(x0+50,y2+22,x1-50,y2+22,{strokeWidth:1.8,stroke:GREY,strokeLineDash:[12,14]});
text('slot free, triggerer waits',(x0+x1)/2,y2-8,42);
text('held at start + resume',x0,y2+95,38,'start',GREY);
signature();
