// size: 2000x1000
const box=(x,y,w,h,s,sz=52,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
text('/',1000,130,80);
box(500,200,200,90,'home'); box(1300,200,200,90,'mnt');
line(980,150,600,200,{strokeWidth:2.6}); line(1020,150,1400,200,{strokeWidth:2.6});
highlight(420,380,360,120);
box(500,400,200,90,'sam');
line(600,290,600,400,{strokeWidth:2.6});
box(1300,400,200,90,'c'); line(1400,290,1400,400,{strokeWidth:2.6});
text('~',600,610,120);
text('stay here',600,680,56);
text('/mnt/c',1400,590,64); text('windows C: drive',1400,660,50,'middle','#666');
// no sign
ell(1400,800,170,170,{strokeWidth:4,stroke:BLUE}); line(1340,860,1460,740,{strokeWidth:4,stroke:BLUE});
text('slow, confusing',1400,950,50);
signature();
