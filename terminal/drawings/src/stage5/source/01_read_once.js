// size: 2000x900
rect(60,200,800,300); text('window (opened earlier)',460,265,50);
text('$ tl',100,370,52,'start'); text('zsh: command not found: tl',100,450,46,'start');
rect(1140,200,800,300); text('~/.zshrc',1180,265,48,'start'); text('WSL: ~/.bashrc',1500,265,40,'start');
text('# my settings',1180,360,50,'start');
highlight(1165,385,500,90); text("alias tl='ls -la'",1180,450,50,'start');
arrow([[1120,350],[1000,300],[880,350]],{stroke:BLUE,strokeWidth:3.4});
text('no reread',1000,420,48,'middle',BLUE);
text('edited after the window opened',1540,560,46);
text('the window read the file once, at the start',1000,720,58);
signature();
