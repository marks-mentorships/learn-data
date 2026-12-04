// size: 2000x900
text('ls',480,100,80); text('ls -a',1450,100,80);
rect(150,170,660,420,{strokeWidth:3.6});
text('README.txt',200,290,56,'start'); text('notes.txt',200,390,56,'start'); text('photos',200,490,56,'start');
highlight(1000,200,780,200);
rect(1000,170,780,560,{strokeWidth:3.6});
text('.hidden_note',1050,290,56,'start'); text('.secrets',1050,390,56,'start');
text('README.txt',1050,490,56,'start'); text('notes.txt',1050,590,56,'start'); text('photos',1050,690,56,'start');
text('(plus . and ..)',1390,800,46,'middle','#666');
arrow([[830,380],[900,330],[990,370]],{strokeWidth:3.2,stroke:BLUE});
text('-a adds the dots',520,740,54,'start');
signature();
