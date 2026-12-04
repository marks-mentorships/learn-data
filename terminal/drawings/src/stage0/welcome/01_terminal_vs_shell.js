// size: 2000x800
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(1290,200,620,270);
// terminal window
rect(120,130,860,420,{strokeWidth:3.6});
line(120,200,980,200,{strokeWidth:2.4});
[170,225,280].forEach(x=>ell(x,165,26,26,{strokeWidth:2.4}));
text('sam@MacBook-Pro ~ % echo hello',165,290,44,'start');
text('hello',165,350,44,'start');
text('sam@MacBook-Pro ~ %',165,410,44,'start');
text('terminal = the screen',550,650,58);
// shell
rect(1320,230,560,210,{strokeWidth:3.6});
text('shell (zsh)',1600,320,76);
text('reads, runs, prints',1600,400,46);
text('shell = the brain',1600,540,58);
arrow([[1000,290],[1140,235],[1310,300]],{strokeWidth:3});
text('you type',1160,200,48);
arrow([[1310,380],[1160,455],[1000,420]],{strokeWidth:3,stroke:BLUE});
text('answer',1160,520,48);
signature();
