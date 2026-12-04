// size: 2000x1000
highlight(100,130,720,110);
text('$ brew install tree',460,205,56);
arrow([[460,250],[420,330],[460,400]]);
rect(120,420,680,320); line(120,480,800,480,{strokeWidth:2});
text('$ tree notes',160,560,46,'start'); text('...prints a folder',160,640,40,'start','#666');
text('a command line tool',460,830,50); text('no window of its own',460,890,44);
text('$ brew install --cask iterm2',1400,205,52);
arrow([[1400,250],[1440,330],[1400,400]],{stroke:BLUE});
rect(1100,420,640,320); line(1100,480,1740,480,{strokeWidth:2});
ell(1140,450,22,22,{strokeWidth:2});ell(1180,450,22,22,{strokeWidth:2});
text('iTerm2',1420,462,40);
text('$ _',1140,560,52,'start');
text('a normal app, with a window',1420,830,50); text('lands in Applications',1420,890,44);
curve([[960,130],[975,500],[955,900]],{strokeWidth:2,roughness:2});
signature();
