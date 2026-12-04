// size: 2000x1000
const box=(x,y,w,h,s,sz=48,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
person(260,940,{s:0.85,pose:'think',mood:'unsure',look:1});
const names=['learn_terminal','playground','find_the_secret','garden','greenhouse'];
names.forEach((n,i)=>{ if(i==4)highlight(1230,775,440,130); box(1250,130+i*165,400,90,n,48); if(i)line(1450,130+i*165-75,1450,130+i*165,{strokeWidth:2.6});});
text('lost?',560,160,60,'start');
text('cd ~/learn_terminal',960,560,52,'end');
arrow([[1240,830],[1060,800],[1040,400],[1240,180]],{strokeWidth:3.2,stroke:BLUE});
signature();
