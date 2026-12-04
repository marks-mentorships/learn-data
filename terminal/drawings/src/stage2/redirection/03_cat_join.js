// size: 2000x850
text('$ cat part1.txt part2.txt > combined.txt',1000,100,58);
rect(120,230,320,260); text('apple',280,380,64); text('part1.txt',280,560,50);
rect(560,230,320,260); text('banana',720,380,64); text('part2.txt',720,560,50);
arrow([[900,360],[1020,300],[1140,340]],{stroke:BLUE,strokeWidth:3.4});
text('joined',1020,270,48,'middle',BLUE);
highlight(1190,225,560,270);
rect(1200,230,540,260); text('apple',1470,340,60); text('banana',1470,430,60); text('combined.txt',1470,560,50);
text('part1 first, then part2',1470,700,52);
signature();
