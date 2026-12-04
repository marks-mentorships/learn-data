// size: 2000x1000
// out: images/stage3/seed_basics/seeds_basic.png
// Reader gets: seeds are small CSV files that live in the seeds/ folder next to a Schema.yml that documents them.
const y0=frame(200,60,1600,860,'editor');
const rows=[[2,'Staging','dir'],[1,'Source.yml','yml'],[0,'seeds','open','*'],[1,'.gitkeep','git'],[1,'GA_Property_test.csv','csv','U'],[1,'Schema.yml','yml','U'],[0,'snapshots','closed']];
const lh=105, rx=300;
highlight(rx+40,y0+4*lh+18,1000,84);
rows.forEach(([lvl,name,k,mark],i)=>{const x=rx+lvl*70,y=y0+90+i*lh;
  if(k==='open'||k==='closed'){k==='open'?(line(x-50,y-30,x-35,y-15,{strokeWidth:2.4}),line(x-35,y-15,x-20,y-30,{strokeWidth:2.4})):(line(x-45,y-38,x-30,y-23,{strokeWidth:2.4}),line(x-30,y-23,x-45,y-8,{strokeWidth:2.4}));}
  if(['dir','open','closed'].includes(k))rect(x,y-38,52,38,{strokeWidth:2.2,fill:k==='open'?INK:undefined,fillStyle:'hachure',hachureGap:8});
  else {rect(x+6,y-44,40,50,{strokeWidth:2.2}); text(k==='csv'?'x':k==='git'?'<>':'{}',x+26,y-6,24,'middle',GREY);}
  text(name,x+80,y,52,'start');
  if(mark==='U')text('U',1700,y,52,'middle');
  if(mark==='*')ell(1700,y-18,26,26,{fill:INK,fillStyle:'solid',strokeWidth:2});});
signature();
