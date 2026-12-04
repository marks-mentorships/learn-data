// size: 2000x1000
// ssh -T git@github.com, piece by piece
text('ssh',120,240,80,'start');
text('-T',620,240,80,'start');
text('git',1050,240,80,'start');
text('@',1170,240,80,'start');
text('github.com',1300,240,80,'start');
arrow([[190,300],[200,340],[210,370]],{strokeWidth:3});
text('connect to',230,420,46);
text('another computer',230,470,46);
arrow([[660,300],[670,340],[680,370]],{strokeWidth:3});
text('just test,',690,420,46);
text('no shell',690,470,46);
arrow([[1090,300],[1100,340],[1110,370]],{stroke:BLUE,strokeWidth:3.4});
text('always "git",',1130,420,46);
text('not your name',1130,470,46);
arrow([[1480,300],[1480,340],[1480,370]],{strokeWidth:3});
text('the host',1560,420,46);
rect(80,580,1840,300,{});
highlight(110,630,1400,120);
text('Hi your-username! You\'ve successfully authenticated,',120,700,56,'start');
text('but GitHub does not provide shell access.',120,790,56,'start');
text('it worked. exit code 1 is normal here',1000,940,52);
signature();
