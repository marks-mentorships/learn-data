// size: 2000x1000
rect(700,60,600,140); text('edited rc file',1000,150,60);
arrow([[900,215],[700,290],[500,370]],{strokeWidth:3}); arrow([[1100,215],[1300,290],[1500,370]],{stroke:BLUE,strokeWidth:3.4});
rect(100,390,800,330); text('open a new window',500,470,56); text('reads the file from the top',500,560,46);
rect(1100,390,800,330); text('source',1500,470,56);
highlight(1140,520,720,80); text('$ source ~/.zshrc',1500,580,52);
text('$ source ~/.bashrc  (WSL)',1500,660,46);
text('short form:  . ~/.zshrc',1500,830,50);
text('every new window does this',500,830,46);
signature();
