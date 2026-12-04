// size: 2000x800
// where to click on github
text('github.com',200,100,64);
const steps=[[60,'1','your profile','picture'],[560,'2','Settings',''],[1060,'3','SSH and','GPG keys'],[1560,'4','New SSH key','']];
steps.forEach(([x,n,a,b],i)=>{
  if(i===2) highlight(x-10,290,400,260);
  rect(x,300,380,240,{});
  text(n,x+45,365,64);
  text(a,x+190,b?430:455,50);
  if(b) text(b,x+190,490,50);
  if(i<3) arrow([[x+395,420],[x+450,390],[x+515,420]],{stroke:i===2?BLUE:INK,strokeWidth:3});
});
text('in the sidebar',1250,640,46);
text('fill in the form',1750,640,46);
signature();
