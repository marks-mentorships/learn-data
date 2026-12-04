// size: 2000x1000
person(190,930,{pose:'think',mood:'unsure',look:1,s:0.65});
text('1  look first',720,100,62);
text('$ find . -name "*.tmp"',720,190,46);
rect(400,230,640,260);
['./budget/2024/draft.tmp','./budget/old/backup.tmp','./projects/api/.cache/session.tmp'].forEach((l,i)=>text(l,425,320+i*75,34,'start'));
text('read the list',720,640,54,'middle',BLUE);
arrow([[900,620],[1100,640],[1260,500]],{stroke:BLUE,strokeWidth:3.4});
text('2  then delete',1580,100,62);
text('$ find . -name "*.tmp" -delete',1500,190,40);
highlight(1280,250,540,240);
rect(1300,260,520,220);
text('files gone',1560,390,60);
text('no undo, no trash',1560,570,46);
signature();
