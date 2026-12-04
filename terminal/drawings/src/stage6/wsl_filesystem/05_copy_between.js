// size: 2000x1100
rect(80,100,640,560,{strokeWidth:2.6}); text('windows',400,175,56);
text('Downloads',140,290,46,'start'); text('data.csv',200,370,50,'start');
text('Desktop',140,500,46,'start'); text('(report.txt lands here)',140,570,38,'start','#666');
rect(1280,100,640,560,{strokeWidth:2.6}); text('ubuntu',1600,175,56);
text('~/projects',1330,290,46,'start'); highlight(1370,320,300,80); text('data.csv',1390,375,50,'start');
text('report.txt',1390,460,50,'start');
arrow([[560,350],[1000,230],[1340,360]],{stroke:BLUE});
arrow([[1370,500],[1000,620],[710,570]]);
text('cp /mnt/c/Users/sam/Downloads/data.csv ~/projects/',1000,780,44);
text('cp ~/projects/report.txt /mnt/c/Users/sam/Desktop/',1000,860,44);
text('Data.csv and data.csv are two files in ubuntu',1000,980,46);
signature();
