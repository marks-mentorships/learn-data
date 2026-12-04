// size: 2000x1000
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
// left panel: in projects
text('in projects',500,90,64);
highlight(370,130,260,110);
box(380,140,240,90,'projects');
box(150,380,260,90,'notes.txt'); box(590,380,200,90,'docs'); box(590,600,260,90,'guide.txt');
line(450,230,280,380,{strokeWidth:2.6}); line(550,230,690,380,{strokeWidth:2.6}); line(690,470,720,600,{strokeWidth:2.6});
text('cat notes.txt',470,830,60);
text('found',470,900,50,'middle','#666');
// right panel: in sam
text('in sam',1480,90,64);
box(1360,140,240,90,'sam'); box(1360,380,260,90,'projects'); line(1480,230,1490,380,{strokeWidth:2.6});
text('cat notes.txt',1480,830,60);
line(1280,760,1700,880,{strokeWidth:5}); line(1700,760,1280,880,{strokeWidth:5});
text('no such file',1480,950,50,'middle','#666');
arrow([[820,780],[1000,830],[1240,780]],{strokeWidth:3,stroke:BLUE});
text('same words',1030,900,50);
signature();
