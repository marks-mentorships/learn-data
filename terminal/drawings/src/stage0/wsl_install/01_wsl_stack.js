// size: 2000x1000
const box=(x,y,w,h,s,sz=56,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
// stack of layers
rect(150,730,900,170,{strokeWidth:3.6}); text('windows',600,835,76);
rect(150,520,900,170,{strokeWidth:3.6}); text('WSL (real linux)',600,625,66);
highlight(130,310,940,200);
rect(150,330,900,170,{strokeWidth:3.6}); text('Ubuntu: bash',600,435,66);
arrow([[1090,415],[1170,350],[1280,330]],{strokeWidth:3,stroke:BLUE});
text('shown in',1170,270,50);
rect(1300,130,600,340,{strokeWidth:3.6}); line(1300,195,1900,195,{strokeWidth:2.4});
rect(1325,148,200,46,{strokeWidth:2.4}); text('Ubuntu',1425,184,36);
text('sam@DESKTOP-4F2K:~$',1340,320,44,'start');
text('windows terminal',1600,550,56);
text('(just the window)',1600,620,44,'middle','#666');
signature();
