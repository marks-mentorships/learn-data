// size: 2000x900
text('Mac:',250,100,52,'start'); text('cp ~/.zshrc ~/.zshrc.bak',400,100,52,'start');
text('WSL:',250,185,52,'start'); text('cp ~/.bashrc ~/.bashrc.bak',400,185,52,'start');
rect(250,320,430,200); text('.zshrc',465,415,62); text('WSL: .bashrc',465,485,44);
highlight(1105,305,500,230);
rect(1120,320,470,200); text('.zshrc.bak',1355,415,62); text('WSL: .bashrc.bak',1355,485,44);
arrow([[700,400],[880,370],[1090,400]],{strokeWidth:3.2}); text('copy',895,330,50);
arrow([[1355,550],[950,690],[465,550]],{stroke:BLUE,strokeWidth:3.4});
text('undo = copy it back',900,790,56);
signature();
