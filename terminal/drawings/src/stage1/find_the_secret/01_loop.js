// size: 2000x900
const box=(x,y,w,h,s,sz=64,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(1280,130,440,150);
box(300,150,400,110,'pwd'); box(1300,150,440,110,'ls -la'); box(1300,560,440,110,'cat FILE'); box(300,560,400,110,'cd FOLDER',60);
text('where am I?',500,320,50,'middle','#555'); text('see hidden too',1520,320,50,'middle','#555');
text('read the clue',1520,730,50,'middle','#555'); text('go deeper',500,730,50,'middle','#555');
arrow([[720,200],[1000,150],[1290,200]],{strokeWidth:3});
arrow([[1520,350],[1560,450],[1520,550]],{strokeWidth:3});
arrow([[1290,640],[1000,700],[720,640]],{strokeWidth:3});
arrow([[500,550],[460,420],[500,350]],{strokeWidth:3.2,stroke:BLUE});
text('repeat',1000,450,70);
signature();
