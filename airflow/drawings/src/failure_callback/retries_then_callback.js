// size: 2000x1000
// out: ../learn_airflow/lessons/img/failure_callback_retries_then_callback.png
// Reader gets: on_failure_callback fires once, after the last retry fails; each retry in between only triggers on_retry_callback.
text('@task(retries=2, on_failure_callback=notify_failure)',1000,110,44);
text('example: fail_task with 2 retries',1000,170,36,'middle',GREY);
const y=330, bw=260, bh=160, X=[80,560,1040];
const xmark=(cx,cy)=>{line(cx-40,cy-40,cx+40,cy+40,{strokeWidth:3});line(cx+40,cy-40,cx-40,cy+40,{strokeWidth:3});};
X.forEach((x,i)=>{rect(x,y,bw,bh);text('try '+(i+1),x+bw/2,y+55,46);xmark(x+bw/2,y+110);});
text('final fail',X[2]+bw/2,y+bh+55,40,'middle',GREY);
[0,1].forEach(i=>{const a=X[i]+bw+8,b=X[i+1]-8,m=(a+b)/2;arrow([[a,y+80],[m,y+66],[b,y+80]]);text('retry',m,y+45,40);text('on_retry_callback',m,y-40,34,'middle',GREY);});
// the callback
highlight(1385,300,530,220);
rect(1395,310,510,200);
text('on_failure_callback',1650,375,38,'middle',GREY);
text('notify_failure(context)',1650,450,40);
arrow([[X[2]+bw+8,y+80],[1360,y+60],[1388,y+80]],{stroke:BLUE,strokeWidth:3.2});
text('fires once',1650,580,40);
// what it writes
arrow([[1500,600],[1440,640],[1400,690]],{strokeWidth:2.4});
const ct=frame(560,700,860,200,'editor','failure.log');
text('Task fail_task failed: Simulated failure',600,ct+80,36,'start');
signature();
