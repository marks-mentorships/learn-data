// size: 2000x1050
const U=['Canada','Canada','Vietnam','Japan','Vietnam','Japan','Vietnam','Canada'];
const S=['Canada','Canada','Canada','Japan','Japan','Vietnam','Vietnam','Vietnam'];
text('uniq alone',480,90,62);
text('sort | uniq -c',1480,90,62);
line(1000,120,1000,960,{strokeWidth:2,roughness:2.5});
U.forEach((c,i)=>text(c,170,230+i*85,48,'start'));
text('uniq',500,260,50);
arrow([[430,390],[520,370],[600,390]],{strokeWidth:3});
['Canada','Vietnam','Japan','Vietnam','Japan','Vietnam','Canada'].forEach((c,i)=>text(c,650,230+i*85,48,'start'));
text('duplicates stay',640,900,50,'middle',BLUE);
arrow([[640,860],[700,830],[760,810]],{stroke:BLUE,strokeWidth:3});
highlight(1060,160,260,720);
S.forEach((c,i)=>text(c,1080,230+i*85,48,'start'));
text('uniq -c',1500,260,50);
arrow([[1360,430],[1450,410],[1530,430]],{strokeWidth:3});
[['3','Canada'],['2','Japan'],['3','Vietnam']].forEach((r,i)=>{text(r[0],1640,260+i*85+100,48,'end');text(r[1],1670,260+i*85+100,48,'start');});
signature();
