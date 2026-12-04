const dot=(x,y,r=18)=>ell(x,y,r*2,r*2,{fill:INK,fillStyle:'solid',strokeWidth:1.5});
// size: 2000x800
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
dot(270,275,22);dot(335,275,22); text('parent',520,235,56,'start');
dot(300,575,22); text('this folder',520,535,56,'start');
box(1250,150,460,110,'playground');
highlight(1230,435,500,150);
box(1250,450,460,110,'hidden_files');
line(1480,260,1480,450,{strokeWidth:2.6});
arrow([[760,230],[1000,170],[1230,200]],{strokeWidth:3});
arrow([[800,540],[1000,490],[1230,500]],{strokeWidth:3,stroke:BLUE});
text('in every folder',1000,730,60);
signature();
