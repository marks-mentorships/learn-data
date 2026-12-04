// size: 2000x1000
text('tree',500,110,70); text('jq',1500,110,70);
rect(130,160,740,700); line(130,215,870,215,{strokeWidth:2});
text('$ tree notes',170,310,50,'start');
text('notes',170,400,50,'start');
// branches drawn by hand
line(190,430,190,730,{strokeWidth:2.6});
[480,660,740].forEach(y=>line(190,y-10,250,y-10,{strokeWidth:2.6}));
text('archive',270,490,50,'start'); text('ideas.txt',270,670,50,'start'); text('todo.txt',270,750,50,'start');
line(270,510,270,570,{strokeWidth:2.6}); line(270,570,320,570,{strokeWidth:2.6});
text('old.txt',340,590,50,'start');
text('the whole folder at once',500,920,46);
rect(1090,160,780,700); line(1090,215,1870,215,{strokeWidth:2});
text('$ cat user.json',1130,310,46,'start');
text('{"name": "sam", "age": 31}',1130,385,46,'start');
highlight(1120,470,640,90);
text('$ jq .name user.json',1130,540,46,'start');
text('"sam"',1130,650,60,'start');
arrow([[1700,600],[1720,640],[1690,700]],{stroke:BLUE});
text('picks one value',1560,760,44);
signature();
