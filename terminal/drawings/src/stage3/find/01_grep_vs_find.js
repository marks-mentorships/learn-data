// size: 2000x900
text('grep',500,100,70); text('looks inside files',500,170,48);
rect(150,230,700,460);
text('08:07:13 ERROR database',190,330,40,'start');
highlight(180,285,300,65);
text('08:14:26 ERROR payment',190,420,40,'start');
text('08:21:39 INFO user bob',190,510,40,'start');
text('08:28:52 INFO user erin',190,600,40,'start');
text('server.log',500,770,50);
line(1000,110,1000,820,{strokeWidth:2,roughness:2.5});
text('find',1500,100,70); text('looks at names',1500,170,48);
const names=['cat.jpg','budget','summary.txt','app.log','notes.tmp.txt'];
names.forEach((n,i)=>{const x=1130+(i%2)*400,y=300+Math.floor(i/2)*170;rect(x,y-70,320,110);text(n,x+160,y,46);});
text('files and folders',1500,770,50);
signature();
