// size: 2000x850
text('ls',360,90,70); text('ls -la',1340,90,70);
rect(80,130,560,480,{strokeWidth:3.6});
text('$ ls',120,230,50,'start'); text('visible.txt',120,320,50,'start');
rect(740,130,1180,480,{strokeWidth:3.6});
highlight(760,420,1010,85);
text('$ ls -la',780,230,50,'start');
text('drwxr-xr-x ... .',780,320,44,'start'); text('drwxr-xr-x ... ..',780,390,44,'start');
text('-rw-r--r-- ... .clue1',780,480,44,'start'); text('-rw-r--r-- ... visible.txt',780,550,44,'start');
arrow([[1620,700],[1640,620],[1540,500]],{strokeWidth:3,stroke:BLUE});
text('hidden clue',1500,740,56,'start');
signature();
