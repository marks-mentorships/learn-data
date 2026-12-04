// size: 2000x1000
person(1760,890,{s:0.55,pose:'point',mood:'happy',look:-1,to:[1560,420]});
rect(60,70,1450,860);
text('$ alias tl',100,160,46,'start'); text("tl='ls -la'",140,225,46,'start');
text('$ echo $LEARN_TERMINAL_NAME',100,320,46,'start'); text('Sam',140,385,46,'start');
text("$ echo $PATH | tr ':' '\\n' | head -3",100,480,46,'start');
highlight(125,505,420,70); text('/Users/sam/tl-bin',140,555,46,'start'); text('/opt/homebrew/bin',140,620,46,'start'); text('/usr/local/bin',140,685,46,'start');
text('$ which learn-hello',100,790,46,'start'); text('/Users/sam/tl-bin/learn-hello',140,855,46,'start');
text('Mac output.',1560,160,46,'start'); text('WSL paths start',1560,225,42,'start'); text('with /home/sam/',1560,285,42,'start');
signature();
