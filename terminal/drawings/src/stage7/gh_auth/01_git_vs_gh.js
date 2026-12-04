// size: 2000x1000
// git = code history, gh = the github website
text('git',500,110,90);
text('gh',1500,110,90);
// git: chain of commits
['a3f9c1e','7b2d044','e91c5a8'].forEach((h,i)=>{
  ell(250+i*250,330,200,140,{});
  text(h,250+i*250,342,38);
  if(i<2) arrow([[345+i*250,330],[375+i*250,310],[400+i*250,330]],{strokeWidth:2.6});
});
text('the history of',500,520,50);
text('your code',500,580,50);
// gh: website things
highlight(1210,230,600,330);
['repos','pull requests','issues'].forEach((t,i)=>{ rect(1230,250+i*105,560,85,{strokeWidth:2.6}); text(t,1510,312+i*105,50); });
text('talks to the',1500,620,50);
text('github website',1500,680,50);
line(1000,160,1000,700,{strokeWidth:2.4});
rect(300,790,1400,120,{});
text('your terminal',1000,872,64);
arrow([[500,720],[510,750],[520,780]],{strokeWidth:3});
arrow([[1500,720],[1490,750],[1480,780]],{stroke:BLUE,strokeWidth:3.4});
signature();
