// size: 2000x900
person(190,850,{pose:'think',mood:'unsure',look:1,s:0.6});
text('$ cat a.txt > a.txt',1180,100,60);
const x=[520,1000,1480];
x.forEach((cx,i)=>{rect(cx-150,200,300,230);text(['1','2','3'][i],cx-110,255,50);});
text('first',x[0]+10,340,56); text('second',x[0]+10,410,56);
text('empty!',x[1]+10,350,56);
text('nothing',x[2]+10,350,56);
text('file has text',x[0],510,46);
text('> empties it first',x[1],510,46);
text('cat reads nothing',x[2],510,46);
arrow([[690,320],[740,280],[830,320]],{strokeWidth:3});
highlight(x[1]-140,300,280,70);
arrow([[1170,320],[1230,280],[1310,320]],{strokeWidth:3});
text('data lost',1480,700,70,'middle',BLUE);
arrow([[1480,630],[1485,580],[1480,545]],{stroke:BLUE,strokeWidth:3.4});
signature();
