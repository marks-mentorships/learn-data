// size: 2000x900
const box=(x,y,w,h,s,sz=56,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
const row=(y,top,names)=>{
  const xs=[120,360,700,1040], ws=[140,240,240,340];
  text(top,120,y-50,70,'start');
  names.forEach((n,i)=>{box(xs[i],y,ws[i],110,n);});
  [0,1,2].forEach(i=>arrow([[xs[i]+ws[i]+10,y+55],[xs[i]+ws[i]+50,y+40],[xs[i+1]-12,y+55]],{strokeWidth:2.8}));
};
highlight(100,215,180,140);
row(230,'/Users/sam/projects',['/','Users','sam','projects']);
row(620,'/home/sam/projects',['/','home','sam','projects']);
text('mac',1500,200,56,'start','#666'); text('wsl',1500,590,56,'start','#666');
text('start at the top',260,420,48,'middle','#666');
arrow([[200,395],[200,380],[200,360]],{strokeWidth:2.4});
arrow([[1560,460],[1400,430],[1320,385]],{strokeWidth:3,stroke:BLUE});
text('you are here',1650,490,50);
signature();
