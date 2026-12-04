// size: 2000x1050
// out: ../learn_airflow/lessons/img/virtualenv_task_conflict.png
// Reader gets: in one shared worker env, pandas==1.5 and pandas==2.0 cannot both be installed; @task.virtualenv gives each task its own env.
// left: one shared env
text('one shared worker env',480,110,50);
rect(100,170,760,620,{strokeWidth:3});
text('celery worker',130,235,40,'start',GREY);
const task=(x,y,name,need)=>{rect(x,y,300,150,{strokeWidth:2.6});text(name,x+150,y+60,44);text(need,x+150,y+120,40,'middle',GREY);};
task(150,290,'task a','pandas==1.5');
task(510,290,'task b','pandas==2.0');
rect(250,560,460,130,{strokeWidth:2.6});
text('site-packages',480,615,40,'middle',GREY);
text('pandas==?',480,670,46);
arrow([[300,445],[320,500],[360,555]],{strokeWidth:2.4});
arrow([[660,445],[640,500],[600,555]],{strokeWidth:2.4});
text('only one version fits',480,870,44,'middle');
// middle arrow
arrow([[900,480],[960,460],[1020,480]],{strokeWidth:3});
// right: one env per task
text('@task.virtualenv',1460,110,50);
highlight(1080,180,820,560);
const venv=(x,name,pkg)=>{rect(x,200,370,520,{strokeWidth:3});text('own venv',x+185,265,40,'middle',GREY);
  rect(x+35,300,300,150,{strokeWidth:2.6});text(name,x+185,360,44);text(pkg,x+185,420,40,'middle',GREY);
  rect(x+35,520,300,130,{strokeWidth:2.6});text(pkg,x+185,600,44);};
venv(1100,'task a','pandas==1.5');
venv(1510,'task b','pandas==2.0');
text('both run fine',1490,820,44,'middle',INK);
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
