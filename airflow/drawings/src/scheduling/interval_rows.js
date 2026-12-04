// size: 2000x1100
// out: ../learn_airflow/lessons/img/scheduling_interval_rows.png
// Reader gets: the run that fires on 2026-04-05 at 06:00 keeps only orders from 04-04 06:00 (included) up to 04-05 06:00 (excluded); the edge row goes to the next run.
lines(["WHERE created_at >= '2026-04-04 06:00:00'",
       "  AND created_at <  '2026-04-05 06:00:00'"],120,120,44);
text('run fires 2026-04-05 06:00',1880,120,40,'end',GREY);
const tx=160,cw=[240,640,360],rh=100,ty=300;
const rows=[['101','2026-04-04 05:59:00','no'],['102','2026-04-04 06:00:00','yes'],
            ['103','2026-04-04 18:30:00','yes'],['104','2026-04-05 05:59:00','yes'],
            ['105','2026-04-05 06:00:00','no']];
const tw=cw[0]+cw[1]+cw[2];
highlight(tx-10,ty+2*rh-8,tw+20,3*rh+16);
text('orders',tx,ty-30,46,'start');
rect(tx,ty,tw,rh*6,{strokeWidth:2.8});
for(let i=1;i<6;i++)line(tx,ty+i*rh,tx+tw,ty+i*rh,{strokeWidth:i===1?2.8:1.8});
line(tx+cw[0],ty,tx+cw[0],ty+6*rh,{strokeWidth:1.8});line(tx+cw[0]+cw[1],ty,tx+cw[0]+cw[1],ty+6*rh,{strokeWidth:1.8});
const cx=[tx+cw[0]/2,tx+cw[0]+cw[1]/2,tx+cw[0]+cw[1]+cw[2]/2];
['order_id','created_at','in this run?'].forEach((h,j)=>text(h,cx[j],ty+66,42));
rows.forEach((r,i)=>r.forEach((v,j)=>text(v,cx[j],ty+(i+1)*rh+66,42,'middle',j===2&&v==='no'?GREY:INK)));
const ax=tx+tw+60;
text('previous run',ax+30,ty+rh+66,42,'start',GREY);
text('>= keeps the start',ax+30,ty+2*rh+66,42,'start');
text('< drops the end',ax+30,ty+5*rh+66,42,'start');
text('next run',ax+30,ty+5*rh+130,42,'start',INK);
arrow([[ax+20,ty+5*rh+110],[ax-20,ty+5*rh+95],[ax-45,ty+5*rh+60]],{stroke:BLUE,strokeWidth:3});
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
