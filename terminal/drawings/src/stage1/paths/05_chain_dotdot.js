// size: 2000x950
const box=(x,y,w,h,s,sz=52,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
line(900,215,700,320,{strokeWidth:2.6}); line(1100,215,1350,320,{strokeWidth:2.6}); line(650,410,650,520,{strokeWidth:2.6});
box(880,130,240,90,'projects'); box(540,320,220,90,'docs'); box(1240,320,220,90,'music');
highlight(520,500,260,120);
box(540,520,220,90,'school');
text('you are here',650,680,52);
arrow([[560,505],[480,460],[540,400]],{strokeWidth:3});
text('1',450,450,60);
arrow([[560,320],[600,200],[870,170]],{strokeWidth:3});
text('2',700,140,60);
arrow([[1130,190],[1280,215],[1350,310]],{strokeWidth:3,stroke:BLUE});
text('3',1290,200,60);
text('cd',650,860,80); text('../',820,860,80); text('../',980,860,80); text('music',1200,860,80);
text('up',820,925,46,'middle','#666'); text('up',980,925,46,'middle','#666'); text('into',1200,925,46,'middle','#666');
signature();
