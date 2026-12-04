// size: 2000x1000
rect(700,60,600,200); text('~/.zshrc',1000,130,52); text("alias tl='ls -la'",1000,215,48);
arrow([[820,285],[600,350],[400,430]],{stroke:BLUE,strokeWidth:3.4});
highlight(75,455,570,80); 
rect(60,450,600,400); text('window A',360,510,52);
text('$ source ~/.zshrc',100,600,40,'start'); text('$ tl',100,680,44,'start'); text('works',100,760,44,'start');
rect(700,450,600,400); text('window B',1000,510,52);
text('$ tl',740,620,44,'start'); text('zsh: command not found: tl',740,700,34,'start');
rect(1340,450,600,400); text('window C',1640,510,52);
text('$ tl',1380,620,44,'start'); text('zsh: command not found: tl',1380,700,34,'start');
text('only the window where you typed source changes',1000,930,52);
signature();
