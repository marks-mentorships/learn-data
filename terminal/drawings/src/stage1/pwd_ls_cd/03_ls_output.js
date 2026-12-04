// size: 2000x800
rect(80,120,1300,420,{strokeWidth:3.6}); line(80,190,1380,190,{strokeWidth:2.4});
[130,185,240].forEach(x=>ell(x,155,26,26,{strokeWidth:2.2}));
text('$ ls',150,290,52,'start');
highlight(135,335,730,100);
text('photos',220,410,46,'start'); text('documents',420,410,46,'start'); text('music',730,410,46,'start'); text('notes.txt',1000,410,46,'start');
ell(495,385,780,120,{strokeWidth:2.8});
ell(1115,385,310,110,{strokeWidth:2.8,stroke:BLUE});
text('folders',495,620,56); arrow([[495,575],[500,520],[495,455]],{strokeWidth:2.6});
text('a file',1115,620,56); arrow([[1115,575],[1120,520],[1115,450]],{strokeWidth:2.6,stroke:BLUE});
text('ls only looks',1700,300,64);
text('it changes nothing',1700,390,50,'middle','#555');
signature();
