// size: 2000x900
// three common gh mistakes
const P=[[60,'pasted a token into','the prompt?','pick "Login with','a web browser"','never share a token'],[700,'the code expired','','run gh auth login','again','it lasts a few minutes',''],[1340,'gh: command not found','after install','open a new tab','','']];
P.forEach(([x,a,b,c,d,e],i)=>{
  rect(x,100,600,640,{});
  text(a,x+300,200,48);
  if(b) text(b,x+300,260,48);
  line(x+40,300,x+560,298,{strokeWidth:2});
  arrow([[x+300,320],[x+330,350],[x+300,385]],{stroke:i===2?BLUE:INK,strokeWidth:3});
  if(i===2) highlight(x+50,420,500,100);
  text(c,x+300,470,50);
  if(d) text(d,x+300,530,50);
  if(e) text(e,x+300,630,44);
});
signature();
