// size: 2000x1000
text('before export',1000,90,60);
rect(100,130,700,230); text('my shell',450,190,48); text('GREETING=hello',450,290,56);
rect(1200,130,700,230); text('child program',1550,190,48); text('child sees:',1550,290,56);
line(985,150,985,340,{strokeWidth:3}); line(1015,150,1015,340,{strokeWidth:3});
arrow([[820,250],[890,235],[970,250]],{strokeWidth:2.6});
text('export GREETING',1000,560,60);
rect(100,620,700,230); text('my shell',450,680,48); text('GREETING=hello',450,780,56);
rect(1200,620,700,230); text('child program',1550,680,48);
highlight(1630,725,150,80); text('child sees: hello',1550,780,56);
arrow([[820,740],[1000,700],[1180,740]],{stroke:BLUE,strokeWidth:3.6});
signature();
