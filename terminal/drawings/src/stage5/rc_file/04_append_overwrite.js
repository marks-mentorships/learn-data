// size: 2000x1000
text(">> adds",500,90,66); text("> replaces",1500,90,66);
line(1000,60,1000,900,{strokeWidth:2.2});
text("echo '# hello from me' >> ~/.zshrc",500,190,44); text("echo '# hello from me' > ~/.zshrc",1500,190,44);
arrow([[500,225],[470,270],[500,310]],{strokeWidth:2.6}); arrow([[1500,225],[1470,270],[1500,310]],{strokeWidth:2.6});
rect(100,330,800,300); rect(1100,330,800,300);
text('# old line 1',140,420,50,'start'); text('# old line 2',140,500,50,'start');
highlight(125,545,500,85); text('# hello from me',140,605,50,'start');
text('# old line 1',1140,420,50,'start'); text('# old line 2',1140,500,50,'start');
line(1130,405,1450,400,{strokeWidth:3}); line(1130,485,1450,480,{strokeWidth:3});
text('# hello from me',1140,605,50,'start');
text('gone!',1650,450,60,'start',BLUE); arrow([[1640,440],[1580,430],[1480,440]],{stroke:BLUE,strokeWidth:3.2});
text('safe: adds to the end',500,760,52); text('danger: erases the file',1500,760,52);
text('(WSL: ~/.bashrc)',1500,850,44);
signature();
