// size: 2000x1000
// internet
rect(140,120,420,200,{strokeWidth:2.6}); text('ubuntu servers',350,200,50); text('(the internet)',350,270,40);
// local list
rect(740,120,500,320,{strokeWidth:2.6}); text('your list',990,185,52);
['tree','jq','git'].forEach((s,i)=>text(s,990,265+i*55,44));
// installed
rect(1440,120,420,320,{strokeWidth:2.6}); text('installed',1650,185,52);
text('(empty)',1650,300,44,'middle','#666');
// step 1
highlight(560,520,420,110);
text('1. sudo apt update',770,595,50);
arrow([[470,330],[600,420],[760,440]]);
text('downloads the list',480,470,42);
// step 2
text('2. sudo apt install tree',1500,670,50);
arrow([[1100,450],[1300,500],[1520,450]],{stroke:BLUE});
text('uses the list',1280,570,42);
// error
text('skip step 1?',500,820,50);
arrow([[640,840],[820,880],[960,860]]);
text('E: Unable to locate package tree',1000,880,50,'start');
signature();
