// size: 2000x800
const box=(x,y,w,h,s,sz=64,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
box(150,270,500,170,'lobby',80); box(1350,270,500,170,'greenhouse',80);
text('cd ../garden/greenhouse',1000,150,52);
arrow([[660,300],[1000,200],[1340,300]],{strokeWidth:3.2});
highlight(850,545,300,150);
text('cd -',1000,640,100);
arrow([[1340,410],[1000,530],[660,410]],{strokeWidth:3.4,stroke:BLUE});
text('back to the folder you left',1000,760,50,'middle','#666');
signature();
