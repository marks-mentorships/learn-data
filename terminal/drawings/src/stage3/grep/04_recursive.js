// size: 2000x1000
const folder=(x,y,w,h)=>{rect(x,y,w*0.38,40);rect(x,y+30,w,h-30);};
text('$ grep -r "TODO" .',1000,90,60);
folder(100,200,220,140); text('.',210,300,60);
text('you are here',350,290,44,'start');
line(150,350,150,830,{strokeWidth:2.6});
line(150,450,230,450,{strokeWidth:2.6}); text('notes.txt',250,465,50,'start');
line(150,580,230,580,{strokeWidth:2.6}); folder(240,520,200,120); text('src',340,610,48);
line(300,640,300,830,{strokeWidth:2.6});
line(300,730,370,730,{strokeWidth:2.6}); text('main.py',390,745,50,'start');
line(300,830,370,830,{strokeWidth:2.6}); text('utils.py',390,845,50,'start');
rect(1000,150,900,470);
highlight(1020,270,860,80);
text('file name first',1030,225,46,'start',BLUE);
ell(1125,320,235,76,{stroke:BLUE,strokeWidth:3});
text('./notes.txt:TODO buy milk',1030,332,40,'start');
text('./src/main.py:# TODO add tests',1030,452,40,'start');
text('./src/utils.py:# TODO rename',1030,572,40,'start');
signature();
