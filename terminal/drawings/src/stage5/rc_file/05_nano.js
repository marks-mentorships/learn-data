// size: 2000x1000
text('$ nano ~/.zshrc      WSL: nano ~/.bashrc',1000,90,56);
rect(300,150,1400,590);
text('# my settings',350,260,56,'start'); text('# hello from me',350,350,56,'start'); text('_',350,430,56,'start');
highlight(320,640,1360,80);
text('^O Write Out',380,695,50,'start'); text('^X Exit',900,695,50,'start');
text('save: Ctrl + O, then Enter',700,860,52);
text('exit: Ctrl + X',1400,860,52);
arrow([[640,810],[560,760],[520,725]],{stroke:BLUE,strokeWidth:3.4});
text('^ means Ctrl',1260,695,44,'start');
signature();
