// size: 2000x900
// out: ../learn_airflow/lessons/img/virtualenv_task_lifecycle.png
// Reader gets: every run of compute builds a fresh venv, installs httpx==0.27.0, runs the function, then throws the venv away.
const bw=380,gap=100,x0=70,by=220,bh=280,bx=i=>x0+i*(bw+gap);
highlight(bx(2)-12,by-12,bw+24,bh+24);
const step=(i,n,l1,l2,l3)=>{const x=bx(i);rect(x,by,bw,bh,{strokeWidth:3});
  ell(x+50,by-10,70,70,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});text(n,x+50,by+5,40);
  text(l1,x+bw/2,by+100,46);text(l2,x+bw/2,by+170,40,'middle',l3?INK:GREY);if(l3)text(l3,x+bw/2,by+235,40,'middle',GREY);};
step(0,'1','create','fresh venv');
step(1,'2','pip install','httpx==0.27.0');
step(2,'3','run compute()','Status: 200','printed');
step(3,'4','destroy','the venv');
// cross out the venv in step 4
line(bx(3)+90,by+130,bx(3)+bw-90,by+190,{strokeWidth:2.6});line(bx(3)+90,by+190,bx(3)+bw-90,by+130,{strokeWidth:2.6});
for(let i=0;i<3;i++)arrow([[bx(i)+bw+10,by+bh/2],[bx(i)+bw+gap/2,by+bh/2-12],[bx(i+1)-10,by+bh/2]],{strokeWidth:3});
// lifetime bracket
const ly=by+bh+60;
curve([[bx(0),ly],[bx(0)+20,ly+40],[(bx(0)+bx(3)+bw)/2,ly+45],[bx(3)+bw-20,ly+40],[bx(3)+bw,ly]],{strokeWidth:2.6});
text('lives only for this one task run',(bx(0)+bx(3)+bw)/2,ly+120,46);
// next run starts over
arrow([[bx(3)+bw/2,by-40],[(bx(0)+bx(3)+bw)/2,by-150],[bx(0)+bw/2+60,by-40]],{stroke:BLUE,strokeWidth:3});
text('next run starts over',(bx(0)+bx(3)+bw)/2,by-170,42,'middle',INK);
// system_site_packages note
text('system_site_packages=False: worker packages not visible inside',80,ly+230,40,'start',GREY);
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
