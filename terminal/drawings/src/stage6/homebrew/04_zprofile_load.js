// size: 2000x900
text('open a terminal',300,120,56);
rect(130,160,340,260); line(130,215,470,215,{strokeWidth:2});
text('$ _',160,330,60,'start');
arrow([[480,290],[540,250],[640,290]]);
text('zsh reads',560,200,36);
highlight(680,330,640,140);
rect(660,150,700,520);
text('~/.zprofile',1010,215,54);
line(660,245,1360,245,{strokeWidth:2});
text('eval "$(/opt/homebrew/bin/',700,380,34,'start');
text('brew shellenv)"',700,440,34,'start');
text('runs at every new terminal',1010,740,46);
arrow([[1370,420],[1440,460],[1500,420]],{stroke:BLUE});
rect(1520,200,420,400,{strokeWidth:2.6}); text('PATH',1730,265,54);
line(1520,290,1940,290,{strokeWidth:2});
['/opt/homebrew/bin','/opt/homebrew/sbin','/usr/bin','/bin'].forEach((d,i)=>text(d,1545,360+i*65,36,'start'));
text('added at the front',1730,680,46);
signature();
