// size: 2000x1100
text('typed in the window only',60,70,54,'start');
rect(60,110,740,250); text("$ alias tl='ls -la'",100,210,46,'start'); text('works here',100,300,44,'start');
arrow([[830,235],[920,215],[1080,235]],{strokeWidth:3}); text('close window',955,175,44);
rect(1100,110,840,250); text('$ tl',1140,210,50,'start'); text('zsh: command not found: tl',1140,300,46,'start');
line(60,440,1940,436,{strokeWidth:2});
text('saved in the rc file',60,520,54,'start');
rect(60,570,740,300); text('~/.zshrc',100,640,48,'start'); text('(WSL: ~/.bashrc)',420,640,40,'start');
highlight(85,700,520,80); text("alias tl='ls -la'",100,760,48,'start');
arrow([[830,720],[920,700],[1080,720]],{stroke:BLUE,strokeWidth:3.4}); text('new window',955,655,42);
rect(1100,570,840,300); text('$ tl',1140,670,50,'start'); text('drwxr-xr-x ... .',1140,760,46,'start'); text('works!',1140,835,46,'start');
signature();
