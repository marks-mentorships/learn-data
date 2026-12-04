// size: 2000x900
const folder=(x,y,w,h)=>{rect(x,y,w*0.38,40);rect(x,y+30,w,h-30);};
text('the tree you made',480,100,56);
folder(130,200,260,170); text('app',260,300,56);
curve([[260,375],[250,470],[330,520]],{strokeWidth:2.6});
folder(330,520,260,170); text('src',460,620,56);
curve([[460,695],[450,760],[540,790]],{strokeWidth:2.6});
rect(540,760,300,80); text('main.py',690,820,52);
text('$ ls -R app',1470,200,56);
rect(1100,250,740,470);
highlight(1130,440,520,200);
text('src',1150,350,58,'start');
text('app/src:',1150,520,58,'start');
text('main.py',1150,610,58,'start');
arrow([[1090,520],[900,500],[630,600]],{stroke:BLUE,strokeWidth:3.4});
text('lists every level',1480,100,56);
signature();
