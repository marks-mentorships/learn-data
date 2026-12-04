// size: 2000x1000
const keycap=(x,y,w,h,s,sz=56)=>{rect(x,y,w,h,{strokeWidth:3.4});text(s,x+w/2,y+h/2+sz*0.33,sz);};
person(230,930,{s:0.85,pose:'wave',mood:'happy',look:1});
text('tab completes',1000,100,62);
rect(520,160,500,130,{strokeWidth:3.2}); text('$ cd doc',560,245,56,'start');
keycap(1100,170,180,110,'Tab');
highlight(1380,155,520,140);
rect(1390,160,500,130,{strokeWidth:3.2}); text('$ cd documents/',1415,245,50,'start');
arrow([[1030,225],[1065,210],[1095,225]],{strokeWidth:3});
arrow([[1290,225],[1330,210],[1380,225]],{strokeWidth:3,stroke:BLUE});
text('up arrow = last command',1000,540,62);
rect(520,610,500,200,{strokeWidth:3.2}); text('$ pwd',560,690,50,'start'); text('$ cd documents',560,770,50,'start');
rect(1100,640,180,140,{strokeWidth:3.4});
arrow([[1190,745],[1192,700],[1190,670]],{strokeWidth:3.2});
arrow([[1030,710],[1065,695],[1095,710]],{strokeWidth:3});
rect(1390,640,500,130,{strokeWidth:3.2}); text('$ cd documents',1415,725,50,'start');
arrow([[1290,710],[1335,695],[1380,710]],{strokeWidth:3});
signature();
