// size: 2000x1000
text('one pc, two sets of files',1000,90,60);
rect(80,150,760,520,{strokeWidth:2.6}); text('windows files',460,230,56);
text('C:\\Users\\sam\\Documents',460,360,46);
text('seen from ubuntu:',460,480,42,'middle','#666');
text('/mnt/c/Users/sam/Documents',460,550,42);
rect(1160,150,760,520,{strokeWidth:2.6}); text('ubuntu files',1540,230,56);
text('/home/sam/projects',1540,360,46);
text('seen from ubuntu:',1540,480,42,'middle','#666');
text('~/projects',1540,550,46);
highlight(900,330,200,110);
text('/mnt/c',1000,415,54);
arrow([[1150,470],[1000,520],[850,470]],{stroke:BLUE});
text('mounted = plugged in',1000,760,46);
text('fast',1540,760,70); text('slow',460,760,70);
text('from ubuntu',460,830,42); text('from ubuntu',1540,830,42);
signature();
