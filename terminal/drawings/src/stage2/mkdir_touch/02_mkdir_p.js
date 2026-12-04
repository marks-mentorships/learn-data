// size: 2000x900
const folder=(x,y,w,h)=>{rect(x,y,w*0.38,40);rect(x,y+30,w,h-30);};
// left: error
text('without -p',500,100,62);
text('$ mkdir app/src',130,230,56,'start');
text('mkdir: app: No such file',130,320,46,'start');
text('or directory',130,385,46,'start');
folder(230,520,200,130);
text('app',330,720,50);
text('?',330,610,70);
line(210,520,450,650,{stroke:INK,strokeWidth:5});
line(450,520,210,650,{stroke:INK,strokeWidth:5});
text('app does not exist yet',330,800,44);
// right: works
text('with -p',1450,100,62);
highlight(1050,150,880,110);
text('$ mkdir -p app/src',1070,230,56,'start');
folder(1090,420,300,200);
text('app',1240,690,50);
arrow([[1390,520],[1470,510],[1530,520]],{strokeWidth:3});
folder(1530,450,240,160);
text('src',1650,690,50);
text('both made',1500,800,50,'middle',BLUE);
arrow([[1500,760],[1450,720],[1400,700]],{stroke:BLUE,strokeWidth:2.6});
line(980,130,980,840,{strokeWidth:2,roughness:2.5});
signature();
