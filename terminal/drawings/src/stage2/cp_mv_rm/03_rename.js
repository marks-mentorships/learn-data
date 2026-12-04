// size: 2000x850
const file=(x,y,w,h)=>rect(x,y,w,h);
person(220,800,{pose:'point',mood:'happy',look:1,s:0.8,to:[560,330]});
text('$ mv teh_notes.txt the_notes.txt',1160,110,60);
file(600,260,230,300); text('hello',715,380,46);
text('teh_notes.txt',715,640,50);
highlight(1160,590,310,70);
file(1200,260,230,300); text('hello',1315,380,46);
text('the_notes.txt',1315,640,50);
arrow([[860,360],[1000,300],[1160,360]],{stroke:BLUE,strokeWidth:3.4});
text('same file, new name',1010,215,44,'middle',BLUE);
text('rename = move to a new name',1250,780,50);
signature();
