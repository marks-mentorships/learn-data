// size: 2000x900
const box=(x,y,w,h,s,sz=64,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(745,155,260,140);
box(450,170,200,110,'ls'); box(760,170,230,110,'-la'); box(1100,170,320,110,'photos');
text('command',550,120,48,'middle','#666'); text('option',875,120,48,'middle','#666'); text('folder, last',1260,120,48,'middle','#666');
arrow([[880,340],[870,310],[875,295]],{strokeWidth:2.6,stroke:BLUE});
text('glued to the dash',875,400,50);
line(150,480,1850,475,{strokeWidth:2,roughness:2.4});
text('ls - la',520,640,80); line(300,560,740,700,{strokeWidth:5});line(740,560,300,700,{strokeWidth:5});
text('no space',520,790,52,'middle','#555');
text('ls photos -la',1380,640,80); line(1050,560,1710,700,{strokeWidth:5});line(1710,560,1050,700,{strokeWidth:5});
text('wrong order',1380,790,52,'middle','#555');
signature();
