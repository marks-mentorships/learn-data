// size: 2000x900
text(`echo "alias tl='ls -la'" >> ~/.zshrc`,1000,150,70);
text('WSL: use ~/.bashrc instead',1000,885,46);
text('outer: double quotes',560,380,48); text('inner: single quotes',1100,430,48);
text('add to end',1600,380,48);
arrow([[600,340],[660,290],[700,215]],{strokeWidth:2.6});
arrow([[1010,390],[950,320],[930,215]],{strokeWidth:2.6});
arrow([[1480,340],[1300,290],[1190,215]],{stroke:BLUE,strokeWidth:3.2});
arrow([[1000,500],[960,560],[1000,610]],{strokeWidth:3});
rect(500,630,1000,200); text('~/.zshrc',540,700,44,'start');
highlight(525,735,580,80); text("alias tl='ls -la'",540,795,56,'start');
signature();
