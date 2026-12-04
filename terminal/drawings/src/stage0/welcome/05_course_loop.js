// size: 2000x800
const box=(x,y,w,h,s,sz=54,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(1060,160,380,170);
const xs=[90,580,1070,1560], names=['read lesson','do exercise','press v','press n'], subs=['','second tab','check','next item'];
xs.forEach((x,i)=>{box(x,180,360,130,names[i],54);if(subs[i])text(subs[i],x+180,370,44,'middle','#666');});
[0,1,2].forEach(i=>arrow([[xs[i]+370,245],[xs[i]+430,232],[xs[i]+490,245]],{strokeWidth:3}));
arrow([[1250,410],[1180,570],[820,560],[770,420]],{strokeWidth:3,stroke:BLUE});
text('not yet? retry',1000,640,50);
text('h = hint',1500,560,54); text('x = reset',1500,650,54);
arrow([[1380,540],[1330,470],[1290,400]],{strokeWidth:2.6});
signature();
