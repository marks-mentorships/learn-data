// size: 2000x1000
person(230,930,{s:0.62,pose:'think',mood:'unsure',look:1});
rect(480,60,1420,230);
text('$ hello-tl',520,150,64,'start');
highlight(510,185,1000,80); text('zsh: command not found: hello-tl',520,250,54,'start');
text('searched:',480,380,48,'start');
['/usr/local/bin','/usr/bin','/bin'].forEach((s,i)=>{const x=480+i*480;rect(x,410,400,100);text(s,x+200,475,44);text('no hello-tl',x+200,570,40);});
rect(800,700,700,200); text('tools/',1150,770,52); rect(960,800,380,75,{strokeWidth:2.6}); text('hello-tl',1150,855,46);
arrow([[1720,845],[1640,790],[1525,790]],{stroke:BLUE,strokeWidth:3.2});
text('not on PATH',1580,910,50,'start');
signature();
