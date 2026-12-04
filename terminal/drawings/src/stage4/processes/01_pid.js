// size: 2000x900
text('$ ps',150,125,64,'start');
highlight(170,200,230,270);
rect(150,170,1330,310);
const r=[[270,'PID','TTY','TIME','CMD'],[350,'4210','ttys001','0:00.05','-zsh'],[430,'4488','ttys001','0:00.00','ps']];
r.forEach(([y,a,b,c,d])=>{text(a,380,y,52,'end');text(b,450,y,52,'start');text(c,1000,y,52,'end');text(d,1080,y,52,'start');});
text('your shell',1580,355,52,'start'); arrow([[1570,335],[1540,320],[1480,335]],{strokeWidth:2.4});
text('the ps itself',1580,440,52,'start'); arrow([[1570,420],[1540,405],[1480,415]],{strokeWidth:2.4});
text('pid = process id',390,640,58);
arrow([[290,600],[270,550],[285,500]],{stroke:BLUE,strokeWidth:3.2});
signature();
