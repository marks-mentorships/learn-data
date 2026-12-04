// size: 2000x850
const file=(x,y,w,h)=>{rect(x,y,w,h);};
// left: new file
text('file does not exist',480,100,56);
text('$ touch notes.txt',130,230,54,'start');
file(260,330,260,330);
text('notes.txt',390,730,54);
text('empty',390,520,50);
text('created',700,420,52,'middle',BLUE);
arrow([[640,450],[590,500],[540,520]],{stroke:BLUE,strokeWidth:3.2});
line(960,130,960,780,{strokeWidth:2,roughness:2.5});
// right: file exists
text('file already exists',1480,100,56);
text('$ touch notes.txt',1060,230,54,'start');
file(1100,330,260,330);
text('hello',1230,430,50);
text('notes.txt',1230,730,54);
text('changed 09:00',1620,440,48,'start');
highlight(1600,470,330,100);
text('changed 14:30',1620,540,48,'start');
arrow([[1590,440],[1560,480],[1590,520]],{strokeWidth:2.6});
text('text is kept',1600,640,48,'start');
signature();
