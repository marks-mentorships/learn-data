// size: 2000x1000
text('$ sudo apt install tree jq',1000,100,60);
text('tree',500,230,70); text('jq',1500,230,70);
rect(130,270,740,600); line(130,325,870,325,{strokeWidth:2});
text('$ tree project',170,420,50,'start');
text('project',170,505,50,'start');
line(190,530,190,760,{strokeWidth:2.6});
[560,640,730].forEach(y=>line(190,y-8,250,y-8,{strokeWidth:2.6}));
text('data',270,570,50,'start'); text('notes.txt',270,650,50,'start'); text('run.sh',270,740,50,'start');
rect(1090,270,780,600); line(1090,325,1870,325,{strokeWidth:2});
text('$ cat city.json',1130,420,46,'start');
text('{"city": "Oslo", "temp": 4}',1130,495,46,'start');
highlight(1120,570,560,90);
text('$ jq .temp city.json',1130,640,46,'start');
text('4',1130,750,60,'start');
arrow([[1230,760],[1330,780],[1400,740]],{stroke:BLUE});
text('just that value',1540,790,44);
signature();
