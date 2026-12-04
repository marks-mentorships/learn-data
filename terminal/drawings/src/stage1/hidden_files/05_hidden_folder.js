// size: 2000x900
const box=(x,y,w,h,s,sz=52,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(745,155,400,150);
box(80,170,400,110,'hidden_files'); box(760,170,380,110,'.secrets'); box(1420,170,470,110,'.password.txt',50);
arrow([[490,225],[620,205],[750,225]],{strokeWidth:3});
text('cd .secrets',620,150,50);
arrow([[1150,225],[1280,205],[1410,225]],{strokeWidth:3});
text('ls -la',1280,150,50);
text('hidden folders work like any folder',1000,400,56);
box(300,540,380,110,'cd .se',56);
rect(790,540,180,110,{strokeWidth:3.4}); text('Tab',880,612,56);
box(1080,540,500,110,'cd .secrets/',56);
arrow([[690,595],[740,580],[780,595]],{strokeWidth:3});
arrow([[980,595],[1030,580],[1070,595]],{strokeWidth:3,stroke:BLUE});
text('tab works with the dot',1000,780,54,'middle','#555');
signature();
