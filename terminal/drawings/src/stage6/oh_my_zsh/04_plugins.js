// size: 2000x700
text('zsh-autosuggestions',500,100,58); text('zsh-syntax-highlighting',1500,100,58);
rect(100,150,800,330); line(100,205,900,205,{strokeWidth:2});
highlight(375,290,150,90);
text('$ git sta',140,350,64,'start'); text('tus',395,350,64,'start','#888');
text('grey hint from history',500,570,46);
arrow([[640,430],[600,405],[545,392]],{stroke:BLUE}); text('right arrow accepts',140,445,42,'start');
rect(1100,150,800,330); line(1100,205,1900,205,{strokeWidth:2});
text('$ ls',1140,300,60,'start'); text('valid = green',1450,300,46,'start');
text('$ lss',1140,420,60,'start'); text('typo = red',1450,420,46,'start');
line(1140,435,1290,432,{strokeWidth:2.4,roughness:2.4});
text('colors the command as you type',1500,570,46);
signature();
