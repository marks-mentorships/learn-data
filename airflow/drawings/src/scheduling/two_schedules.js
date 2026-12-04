// size: 2000x950
// out: ../learn_airflow/lessons/img/scheduling_two_schedules.png
// Reader gets: "0 6 * * *" fires every day at 06:00, while the @daily preset is "0 0 * * *" and fires at midnight.
const x0=380,x1=1820,hx=h=>x0+(x1-x0)*h/24;
const row=(y,fires,note)=>{
  line(x0-20,y,x1+20,y,{strokeWidth:3});
  [0,6,12,18,24].forEach(h=>{line(hx(h),y-16,hx(h),y+16,{strokeWidth:2.4});
    text(String(h).padStart(2,'0')+':00',hx(h),y+66,38,'middle',GREY);});
  fires.forEach(h=>{line(hx(h),y-90,hx(h),y+4,{strokeWidth:5});text('run',hx(h),y-130,46);});
  text(note,hx(fires[0])+80,y-40,40,'start',GREY);
};
// row 1: @daily
highlight(590,150,370,80);
text('schedule="@daily"',120,210,54,'start');
text('= "0 0 * * *"',610,210,54,'start');
row(390,[0,24],'midnight');
ell(hx(0),345,80,130,{stroke:BLUE,strokeWidth:3});
// row 2: explicit cron
text('schedule="0 6 * * *"',120,590,54,'start');
row(770,[6],'6 am');
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
