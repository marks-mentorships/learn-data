// size: 2000x850
const file=(x,y,w,h)=>rect(x,y,w,h);
text('$ cp report.txt report_backup.txt',1000,110,60);
text('before',350,250,54);
file(240,300,220,300); text('report.txt',350,680,50);
text('after',1350,250,54);
file(1050,300,220,300); text('report.txt',1160,680,50);
highlight(1440,290,240,320);
file(1450,300,220,300); text('report_backup.txt',1560,680,50);
text('same text',1560,470,40);
text('same text',1160,470,40);
text('same text',350,470,40);
arrow([[560,450],[700,380],[900,450]],{stroke:BLUE,strokeWidth:3.4});
arrow([[1290,440],[1350,400],[1420,440]],{strokeWidth:2.8});
text('original untouched',1160,770,48);
signature();
