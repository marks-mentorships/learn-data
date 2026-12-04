// size: 2000x1000
person(200,930,{s:0.6,pose:'point',mood:'happy',look:1,to:[420,380]});
rect(420,250,260,120); text('$ tl',550,335,66);
highlight(825,205,450,210); rect(840,220,420,180); text('tl = ls -la',1050,325,56);
arrow([[690,310],[760,290],[830,310]],{stroke:BLUE,strokeWidth:3.2});
arrow([[1270,310],[1350,290],[1430,310]],{strokeWidth:3});
rect(1440,150,520,360);
[['drwxr-xr-x ... .',230],['drwxr-xr-x ... ..',300],['-rw-r--r-- ... .zshrc',370],['-rw-r--r-- ... notes.txt',440]].forEach(([s,y])=>text(s,1465,y,36,'start'));
text('you type',550,460,48); text('shell swaps',1050,460,48); text('ls -la runs',1700,570,48);
text("$ alias tl='ls -la'",1000,760,64);
text('one short word, one long command',1000,860,50);
signature();
