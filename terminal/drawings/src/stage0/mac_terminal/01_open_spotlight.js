// size: 2000x800
const keycap=(x,y,w,h,s,sz=56)=>{rect(x,y,w,h,{strokeWidth:3.4});text(s,x+w/2,y+h/2+sz*0.33,sz);};
text('1',130,200,70);
keycap(190,130,200,100,'Cmd'); text('+',430,200,70); keycap(480,130,300,100,'Space');
// spotlight search box
text('2',130,470,70);
rect(190,390,720,120,{strokeWidth:3.6});
ell(250,450,50,50,{strokeWidth:3});line(272,472,292,494,{strokeWidth:3.4});
highlight(330,415,320,70);
text('Terminal',340,470,64,'start');
// enter
text('3',1020,470,70); keycap(1080,400,260,100,'Enter');
// window
arrow([[1370,450],[1430,440],[1480,420]],{strokeWidth:3,stroke:BLUE});
rect(1500,330,420,300,{strokeWidth:3.6}); line(1500,385,1920,385,{strokeWidth:2.4});
[1535,1580,1625].forEach(x=>ell(x,358,22,22,{strokeWidth:2.2}));
text('sam@MacBook-Pro ~ %',1520,470,34,'start');
text('spotlight',550,300,52,'middle','#666'); arrow([[550,320],[545,350],[550,380]],{strokeWidth:2.4});
text('new window',1710,700,50);
signature();
