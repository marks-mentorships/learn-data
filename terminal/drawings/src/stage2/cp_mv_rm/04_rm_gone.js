// size: 2000x850
const file=(x,y,w,h)=>rect(x,y,w,h);
text('terminal',500,100,60);
text('$ rm junk.tmp',500,200,56);
file(250,300,200,260); text('junk.tmp',350,630,48);
arrow([[490,430],[570,380],[650,430]],{stroke:BLUE,strokeWidth:3.4});
// void: dashed empty
for(let i=0;i<8;i++){const a=i*Math.PI/4;line(760+Math.cos(a)*40,430+Math.sin(a)*40,760+Math.cos(a)*100,430+Math.sin(a)*100,{strokeWidth:2.4});}
text('gone for good',640,700,54,'middle',BLUE);
text('no undo',640,770,50);
line(1000,130,1000,760,{strokeWidth:2,roughness:2.5});
text('Finder',1490,100,60);
text('drag to Trash',1490,200,56);
file(1130,300,200,260); text('junk.tmp',1230,630,48);
arrow([[1370,430],[1430,390],[1500,430]],{strokeWidth:3});
// trash can
rect(1560,380,240,290);
line(1540,370,1820,370,{strokeWidth:3.5});
rect(1640,335,80,35);
[1620,1680,1740].forEach(x=>line(x+10,420,x+10,630,{strokeWidth:2.4}));
text('Trash',1680,740,52);
text('you can get it back',1350,800,46);
signature();
