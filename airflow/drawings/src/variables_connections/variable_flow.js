// size: 2000x1050
// out: ../learn_airflow/lessons/img/variables_connections_variable_flow.png
// Reader gets: the CLI writes one key-value row (course_env = learning) to the metadata DB, and Variable.get inside the task reads it back at run time.
// 1. cli
const t1=frame(60,140,600,330,'terminal','cli');
lines(['$ airflow variables set','    course_env learning'],90,t1+90,40,70);
// 2. metadata db with the variable row
cyl(760,110,480,640,{strokeWidth:2.8});
text('metadata DB',1000,820,46);
const kx=780,ky=330,kw=440,kr=90;
highlight(kx-6,ky+kr-6,kw+12,kr+12);
rect(kx,ky,kw,kr*2,{strokeWidth:2.4}); line(kx,ky+kr,kx+kw,ky+kr,{strokeWidth:2}); line(kx+250,ky,kx+250,ky+2*kr,{strokeWidth:2});
text('key',kx+125,ky+60,40,'middle',GREY); text('val',kx+345,ky+60,40,'middle',GREY);
text('course_env',kx+125,ky+kr+60,38); text('learning',kx+345,ky+kr+60,40);
arrow([[660,300],[700,340],[790,400]],{strokeWidth:3});
text('writes one row',360,540,40,'middle',GREY);
// 3. the task reading it
const t3=frame(1340,140,610,500,'editor','read_config');
lines(['env = Variable.get(','  "course_env",','  default_var="default")'],1370,t3+80,38,64);
line(1340,t3+290,1950,t3+290,{strokeWidth:1.8});
text('Environment: learning',1370,t3+370,40,'start');
arrow([[1250,470],[1290,420],[1335,330]],{stroke:BLUE,strokeWidth:3.4});
text('reads at run time',1420,740,42,'start',INK);
// missing key fallback
text('no course_env row?  prints "Environment: default"',1000,930,42,'middle',GREY);
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
