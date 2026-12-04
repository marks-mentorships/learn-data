// size: 2000x900
const mark=(x,y,ok)=>{ if(ok){line(x,y,x+35,y+45,{strokeWidth:5});line(x+35,y+45,x+95,y-45,{strokeWidth:5});}else{line(x,y-40,x+80,y+40,{strokeWidth:5});line(x+80,y-40,x,y+40,{strokeWidth:5});} };
highlight(130,380,1010,105);
[['export NAME=Sam Lee',false,'the space splits it'],['export NAME="Sam Lee"',true,'quote values with spaces'],['export NAME = "Sam"',false,'no spaces around =']].forEach(([c,ok,n],i)=>{
  const y=250+i*200; text(c,160,y,64,'start'); mark(1250,y-20,ok); text(n,1400,y,48,'start');});
signature();
