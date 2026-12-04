// size: 2000x1150
// install gh on mac and wsl
text('mac',500,90,76);
text('wsl / ubuntu',1500,90,76);
line(1000,110,1000,1100,{strokeWidth:2.4});
rect(100,150,800,120,{});
text('$ brew install gh',140,230,56,'start');
rect(100,380,800,120,{});
text('$ gh --version',140,460,56,'start');
text('check it installed',500,570,50);
rect(1060,150,840,230,{});
text('$ sudo apt update',1100,230,52,'start');
text('$ sudo apt install -y gh',1100,320,52,'start');
rect(1060,470,840,120,{});
text('$ gh --version',1100,550,52,'start');
arrow([[1480,400],[1500,430],[1500,460]],{strokeWidth:3});
// decision
highlight(1090,670,780,170);
ell(1480,755,760,160,{});
text('older than 2.40,',1480,745,48);
text('or gh not found?',1480,805,48);
arrow([[1480,600],[1500,630],[1480,660]],{strokeWidth:3});
arrow([[1480,850],[1500,890],[1480,925]],{stroke:BLUE,strokeWidth:3.4});
rect(1100,930,760,130,{});
text('use the official apt repo',1480,990,48);
text('from cli.github.com',1480,1040,42);
signature();
