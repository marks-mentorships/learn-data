// size: 2000x1000
const T=[[0,'. (start)'],[1,'budget'],[2,'2023'],[3,'summary.txt'],[2,'2024'],[3,'draft.tmp'],[3,'summary.txt'],[2,'old'],[3,'backup.tmp'],[1,'logs'],[2,'app.log'],[1,'photos']];
const hit=[3,6];
T.forEach((t,i)=>{const x=110+t[0]*70,y=130+i*68;text(t[1],x,y,42,'start');});
hit.forEach(i=>{const t=T[i];const x=110+t[0]*70,y=130+i*68;ell(x+118,y-14,310,64,{strokeWidth:3});});
text('...',180,130+12*68,42,'start');
text('$ find . -name "summary.txt"',1350,170,52);
highlight(1000,285,880,160);
rect(980,240,900,250);
text('./budget/2024/summary.txt',1010,330,44,'start');
text('./budget/2023/summary.txt',1010,430,44,'start');
text('every folder below . was searched',1430,640,50);
arrow([[1100,590],[800,640],[560,600]],{strokeWidth:3});
signature();
