// size: 2000x900
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
box(70,270,520,120,'cd ~/projects',56);
text('you type',330,230,50);
highlight(730,255,380,150);
rect(740,270,360,120,{strokeWidth:3.4});
text('shell swaps ~',920,345,48);
text('before it runs',920,450,46,'middle','#666');
arrow([[600,330],[665,315],[730,330]],{strokeWidth:3});
box(1250,150,690,110,'cd /Users/sam/projects',46);
box(1250,420,690,110,'cd /home/sam/projects',46);
arrow([[1110,310],[1180,250],[1240,215]],{strokeWidth:3});
arrow([[1110,350],[1180,420],[1240,470]],{strokeWidth:3});
text('mac',1595,310,50,'middle','#666'); text('wsl',1595,600,50,'middle','#666');
text('cd "~/projects"',560,760,60);
line(240,690,880,800,{strokeWidth:5,stroke:BLUE});
text('no swap inside quotes',560,880,52,'middle','#555');
signature();
