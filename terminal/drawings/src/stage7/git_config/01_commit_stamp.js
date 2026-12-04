// size: 2000x800
// a commit carries a name + email stamp
rect(180,130,860,430,{});
text('commit a3f9c1e',610,215,60);
line(200,245,1020,243,{strokeWidth:2});
text('fix typo in readme',610,330,54);
text('readme.md  +1 line',610,410,46);
text('a snapshot of your project',610,510,46);
highlight(1260,190,560,230);
rect(1280,200,520,210,{});
text('author:',1330,270,46,'start');
text('Sam Lee',1330,340,62,'start');
text('sam@example.com',1330,393,46,'start');
arrow([[1260,300],[1180,250],[1070,300]],{stroke:BLUE,strokeWidth:3});
text('stamped on it',1520,500,52);
text('so the team knows who',1520,560,46);
text('changed what',1520,612,46);
text('git does not guess: you set it once',1000,720,54);
signature();
