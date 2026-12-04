// size: 2000x900
// gh browse: terminal -> browser
rect(60,120,760,360,{});
text('$ gh browse',110,220,60,'start');
text('Opening github.com/',110,320,44,'start');
text('your-name/my-notes',110,380,44,'start');
text('in your browser.',110,440,44,'start');
arrow([[840,300],[960,250],[1080,300]],{stroke:BLUE,strokeWidth:3.6});
rect(1100,100,840,540,{});
rect(1130,130,780,70,{strokeWidth:2.4});
text('github.com/your-name/my-notes',1160,182,44,'start');
highlight(1150,240,470,80);
text('your-name/my-notes',1170,300,56,'start');
text('list.md',1170,400,48,'start');
text('README.md',1170,480,48,'start');
text('notes.txt',1170,560,48,'start');
text('also:',60,640,50,'start');
text('gh browse --settings',60,730,52,'start');
text('gh browse 7',60,810,52,'start');
text('gh browse -n',700,730,52,'start');
text('prints the address only',700,800,42,'start');
signature();
