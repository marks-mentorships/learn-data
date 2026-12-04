// size: 2000x900
highlight(100,400,560,90); text('$ echo $SHELL',380,465,62);
arrow([[400,380],[500,300],[660,265]],{strokeWidth:3}); arrow([[400,520],[500,590],[660,630]],{strokeWidth:3});
rect(680,200,300,140);text('/bin/zsh',830,285,58); rect(680,500,300,140);text('/bin/bash',830,585,58);
arrow([[1000,270],[1070,250],[1150,270]],{strokeWidth:3}); arrow([[1000,570],[1070,550],[1150,570]],{strokeWidth:3});
rect(1170,200,420,140);text('~/.zshrc',1380,285,58); rect(1170,500,420,140);text('~/.bashrc',1380,585,58);
text('Mac',1700,285,60,'start'); text('WSL',1700,585,60,'start');
text('zsh does not read .bashrc',1000,800,52);
signature();
