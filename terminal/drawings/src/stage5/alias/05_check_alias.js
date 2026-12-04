// size: 2000x1000
text('Mac (zsh)',500,90,62); text('WSL (bash)',1500,90,62);
rect(100,140,800,180); text('$ alias tl',140,225,52,'start'); text("tl='ls -la'",140,295,56,'start');
rect(1100,140,800,180); text('$ alias tl',1140,225,52,'start'); text("alias tl='ls -la'",1140,295,56,'start');
text('zsh leaves off the word alias',500,400,46);
line(100,470,1900,466,{strokeWidth:2.2});
text("alias tl = 'ls -la'",500,620,64); line(130,560,230,680,{strokeWidth:5}); line(230,560,130,680,{strokeWidth:5});
highlight(1040,570,780,95); text("alias tl='ls -la'",1450,640,64);
line(950,620,985,660,{strokeWidth:5}); line(985,660,1040,560,{strokeWidth:5});
text('spaces around =',500,780,52); text('no spaces',1450,780,52);
signature();
