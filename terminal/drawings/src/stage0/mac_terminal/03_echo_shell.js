// size: 2000x800
const box=(x,y,w,h,s,sz=56,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
box(100,200,520,120,'echo $SHELL',64);
text('you type',360,160,50);
highlight(780,190,520,140);
box(800,200,480,120,'echo /bin/zsh',64);
text('shell fills in',1040,160,50);
box(1460,200,440,120,'/bin/zsh',64);
text('echo prints',1680,160,50);
arrow([[640,260],[700,240],[780,260]],{strokeWidth:3});
arrow([[1300,260],[1370,240],[1445,260]],{strokeWidth:3});
text('$SHELL',360,420,60);
arrow([[360,440],[420,540],[600,585]],{strokeWidth:2.8,stroke:BLUE});
text('a name the shell knows',900,600,50);
text('old mac: /bin/bash',1500,640,46,'middle','#666');
text('new mac: /bin/zsh',1500,560,46,'middle','#666');
signature();
