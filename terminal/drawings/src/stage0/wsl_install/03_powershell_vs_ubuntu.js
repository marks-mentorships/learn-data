// size: 2000x900
const win=(x,y,w,h)=>{rect(x,y,w,h,{strokeWidth:3.6});line(x,y+65,x+w,y+65,{strokeWidth:2.4});[x+40,x+90,x+140].forEach(cx=>ell(cx,y+33,24,24,{strokeWidth:2.2}));};
text('powershell',480,110,66); text('ubuntu',1500,110,66);
highlight(1105,150,790,370);
win(110,160,740,330); win(1130,160,740,330);
text('PS C:\\Users\\sam>',160,310,52,'start');
text('sam@DESKTOP:~$',1180,310,52,'start');
// cross for wrong
line(330,560,630,700,{strokeWidth:5}); line(630,560,330,700,{strokeWidth:5});
text('not this one',480,780,56);
arrow([[1500,720],[1500,640],[1500,540]],{strokeWidth:3,stroke:BLUE});
text('use this one',1500,790,56);
signature();
