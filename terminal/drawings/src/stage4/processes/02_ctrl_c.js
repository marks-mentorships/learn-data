// size: 2000x900
rect(80,150,640,300); text('$ sleep 300',120,240,54,'start'); text('no prompt back',120,350,46,'start');
rect(1280,150,640,300); text('$ sleep 300',1320,240,54,'start'); text('^C',1320,320,54,'start');
highlight(1305,345,100,75); text('$',1320,400,54,'start');
rect(790,290,210,120);text('Ctrl',895,375,62);text('+',1035,375,64);rect(1070,290,110,120);text('C',1125,375,64);
arrow([[1195,330],[1235,310],[1275,330]],{stroke:BLUE,strokeWidth:3.2});
text('hold Ctrl, tap C',985,520,50);
text('Mac: Control, not Cmd',985,590,50);
text('stuck',400,540,54); text('free again',1600,540,54);
signature();
