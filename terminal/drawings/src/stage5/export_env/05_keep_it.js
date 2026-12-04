// size: 2000x900
text(`echo 'export LEARN_TERMINAL_NAME="Sam"' >> ~/.zshrc`,1000,110,60);
text('WSL: ~/.bashrc',1000,190,46);
rect(60,300,840,230); text('~/.zshrc',100,370,46,'start');
text('export LEARN_TERMINAL_NAME="Sam"',100,470,40,'start');
arrow([[915,420],[1020,390],[1125,420]],{stroke:BLUE,strokeWidth:3.4}); text('source',1020,360,46);
rect(1140,300,800,230); text('$ echo $LEARN_TERMINAL_NAME',1180,390,42,'start');
highlight(1170,430,170,90); text('Sam',1190,500,76,'start');
text('also works in every new window',1000,700,56);
signature();
