// size: 2000x1000
text('~',300,140,90);
text('you are here',410,110,52,'start',BLUE); arrow([[400,95],[370,95],[340,110]],{stroke:BLUE,strokeWidth:3.2});
curve([[300,175],[250,270],[200,370]],{strokeWidth:2.6}); curve([[320,175],[450,270],[560,370]],{strokeWidth:2.6});
rect(50,380,300,100); text('tl-bin',200,450,54); rect(430,380,340,100); text('Documents',600,450,54);
curve([[200,480],[200,540],[200,600]],{strokeWidth:2.6});
highlight(25,610,370,115); rect(40,620,340,95); text('learn-hello',210,690,50);
rect(880,150,1090,300); text('$ cd ~',920,230,52,'start'); text('$ learn-hello',920,310,52,'start');
text('Hello from learn-hello. Your PATH setup works!',920,400,42,'start');
text('$ which learn-hello',920,600,56,'start');
text('/Users/sam/tl-bin/learn-hello',1060,690,54,'start'); text('Mac',920,690,46,'start');
text('/home/sam/tl-bin/learn-hello',1060,780,54,'start'); text('WSL',920,780,46,'start');
signature();
