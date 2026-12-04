// size: 2000x850
const folder=(x,y,w,h)=>{rect(x,y,w*0.38,40);rect(x,y+30,w,h-30);};
text('without quotes',500,100,60);
text('$ mkdir my project',130,230,58,'start');
folder(220,400,220,150);
text('my',330,620,52);
folder(520,400,220,150);
text('project',630,620,52);
text('two folders!',480,740,56,'middle',BLUE);
line(980,130,980,780,{strokeWidth:2,roughness:2.5});
text('with quotes',1480,100,60);
highlight(1020,150,920,110);
text('$ mkdir "my project"',1040,230,58,'start');
folder(1330,400,300,190);
text('my project',1480,660,52);
text('one folder',1480,760,56);
text('better: my_project',1480,330,48,'middle',BLUE);
signature();
