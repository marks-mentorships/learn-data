// size: 2000x1000
text(`echo 'export PATH="$HOME/tl-bin:$PATH"' >> ~/.zshrc`,1000,110,56);
arrow([[1000,150],[970,190],[1000,235]],{stroke:BLUE,strokeWidth:3.2});
highlight(260,260,1480,100); rect(250,250,1500,110); text('export PATH="$HOME/tl-bin:$PATH"',1000,330,56);
text('single quotes: words stay words',1000,440,50);
line(100,520,1900,516,{strokeWidth:2});
text('echo "export PATH=$HOME/tl-bin:$PATH" >> ~/.zshrc',1000,610,56);
arrow([[1000,650],[970,690],[1000,735]],{strokeWidth:3});
rect(250,750,1500,110); text('export PATH=/Users/sam/tl-bin:/usr/local/bin:/usr/bin:...',1000,825,48);
text('double quotes: filled in now. giant fixed line',1000,935,50);
signature();
