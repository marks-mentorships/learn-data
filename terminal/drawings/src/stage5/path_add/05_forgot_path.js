// size: 2000x1000
person(220,940,{s:0.62,pose:'think',mood:'unsure',look:1});
text('export PATH="$HOME/tl-bin"',1150,110,60); text('forgot :$PATH',1150,190,50);
rect(500,260,420,110); text('$HOME/tl-bin',710,330,52); text('PATH = only this',710,420,46);
arrow([[940,320],[990,300],[1060,320]],{strokeWidth:3});
rect(1070,230,860,200); text('$ ls',1110,310,52,'start');
highlight(1095,340,640,80); text('zsh: command not found: ls',1110,400,48,'start');
arrow([[1500,450],[1470,500],[1500,560]],{stroke:BLUE,strokeWidth:3.4});
text('close the window. open a new one.',1250,640,54);
text('Mac:  cp ~/.zshrc.bak ~/.zshrc',620,780,52,'start');
text('WSL:  cp ~/.bashrc.bak ~/.bashrc',620,870,52,'start');
text('or restore the backup:',620,710,46,'start');
signature();
