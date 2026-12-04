// size: 2000x1000
rect(40,110,700,420); text('$ sleep 300',80,200,54,'start'); text('waiting...',80,300,50,'start');
rect(900,110,780,420); text('$ sleep 300 &',940,200,54,'start'); text('[1] 5201',940,290,54,'start');
highlight(925,335,80,80); text('$',940,390,54,'start'); text('$ kill %1',940,475,54,'start');
ell(1075,275,150,70,{stroke:BLUE,strokeWidth:3.2});
text('pid',1400,290,52,'start',BLUE); arrow([[1390,270],[1330,250],[1160,265]],{stroke:BLUE,strokeWidth:3});
text('foreground: no prompt',390,620,50); text('background: prompt is back',1290,620,50);
person(1820,860,{s:0.5,pose:'wave',mood:'happy'});
signature();
