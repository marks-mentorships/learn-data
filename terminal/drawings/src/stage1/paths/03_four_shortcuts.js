const dot=(x,y,r=18)=>ell(x,y,r*2,r*2,{fill:INK,fillStyle:'solid',strokeWidth:1.5});
// size: 2000x900
const box=(x,y,w,h,s,sz=52,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
const bx=[[300,100,'/'],[490,200,'Users'],[780,160,'sam'],[1030,260,'projects'],[1380,200,'docs']];
highlight(1360,115,240,130);
bx.forEach(([x,w,n],i)=>{box(x,130,w,90,n,50); if(i<4){const nx=bx[i+1][0];arrow([[x+w+8,175],[x+w+(nx-x-w)/2,160],[nx-10,175]],{strokeWidth:2.6});}});
const lab=[[350,'/','root','cd /'],[860,'~','home','cd ~'],[1160,'..','parent','cd ..'],[1480,'.','here','./notes.txt']];
lab.forEach(([x,sym,word,cmd],i)=>{
  if(sym==='..'){dot(x-26,468,18);dot(x+26,468,18);}else if(sym==='.'){dot(x,468,18);}else text(sym,x,470,110); text(word,x,550,54); text(cmd,x,630,46,'middle','#666');
  arrow([[x,400],[x+10,330],[x,240]],{strokeWidth:2.8,stroke:(sym==='..'?BLUE:INK)});
});
text('you are in docs',1480,780,52,'middle','#555');
signature();
