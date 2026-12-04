// size: 2000x1000
text('Mac (zsh)',500,90,66); text('WSL (bash)',1500,90,66);
line(1000,60,1000,880,{strokeWidth:2.2});
rect(200,200,600,170); text('~/.zprofile',500,285,56); text('once per login',500,345,44);
highlight(185,525,630,190); rect(200,540,600,170); text('~/.zshrc',500,625,56); text('each new window',500,685,44);
rect(1200,200,600,170); text('~/.profile',1500,285,56); text('once per login',1500,345,44);
rect(1200,540,600,170); text('~/.bashrc',1500,625,56); text('each new window',1500,685,44);
arrow([[1500,385],[1560,450],[1500,525]],{strokeWidth:3}); text('runs it',1620,460,48,'start');
text('put your settings here',500,800,52); text('put your settings here',1500,800,52);
signature();
