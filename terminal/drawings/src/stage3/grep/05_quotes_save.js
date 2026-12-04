// size: 2000x900
text('no quotes',500,90,58);
text('$ grep payment failed server.log',90,200,44,'start');
rect(90,260,820,200);
text('grep: failed: No such',120,340,40,'start');
text('file or directory',120,410,40,'start');
text('"failed" looks like a file',500,550,46,'middle',BLUE);
line(960,120,960,820,{strokeWidth:2,roughness:2.5});
text('with quotes',1480,90,58);
highlight(1000,150,900,80);
text('$ grep "payment failed" server.log',1010,205,44,'start');
rect(1010,260,880,200);
text('2024-03-14 08:14:26 ERROR payment',1030,340,36,'start');
text('failed for user alice',1030,400,36,'start');
text('> errors.txt',1450,570,54);
arrow([[1450,610],[1450,680],[1450,720]],{strokeWidth:3});
rect(1280,730,340,100); text('errors.txt',1450,800,48);
signature();
