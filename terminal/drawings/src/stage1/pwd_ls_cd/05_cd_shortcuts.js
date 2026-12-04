// size: 2000x900
const box=(x,y,w,h,s,sz=56,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
const ys=[110,270,430,590];
box(770,ys[0],260,90,'sam'); box(770,ys[1],260,90,'projects',46); box(770,ys[2],260,90,'documents',44);
highlight(750,ys[3]-15,300,120);
box(770,ys[3],260,90,'school');
[0,1,2].forEach(i=>line(900,ys[i]+92,900,ys[i+1]-2,{strokeWidth:2.6}));
text('~ = home',1090,175,54,'start');
text('you are here',900,790,54);
arrow([[1050,640],[1190,560],[1050,490]],{strokeWidth:3.2,stroke:BLUE});
text('cd ..',1210,570,70,'start');
arrow([[760,635],[540,520],[560,300],[760,170]],{strokeWidth:3});
text('cd ~',470,390,70,'end'); text('or just cd',470,450,52,'end','#555');
signature();
