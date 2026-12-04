// size: 2000x800
const box=(x,y,w,h,s,sz=52,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
text('/',150,140,80,'start');
box(160,200,200,90,'Users');
line(190,290,190,375,{strokeWidth:2.6}); line(190,375,270,375,{strokeWidth:2.6});
highlight(260,325,230,110);
box(280,330,190,90,'sam');
line(310,420,310,505,{strokeWidth:2.6}); line(310,505,390,505,{strokeWidth:2.6});
line(310,505,310,625,{strokeWidth:2.6}); line(310,625,390,625,{strokeWidth:2.6});
box(400,460,220,90,'Desktop'); box(400,580,220,90,'Music');
line(190,170,190,200,{strokeWidth:2.6});
text('you are here',520,385,52,'start');
rect(900,130,1000,160,{strokeWidth:3.6});
text('sam@MacBook-Pro ~ %',940,225,64,'start');
text('~',1130,590,110,'start');
text('= /Users/sam',1260,590,90,'start');
arrow([[1190,480],[1340,390],[1560,300]],{strokeWidth:3,stroke:BLUE});
text('home folder',1440,700,52);
signature();
