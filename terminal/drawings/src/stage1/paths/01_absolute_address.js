// size: 2000x950
const box=(x,y,w,h,s,sz=52,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(160,95,300,120);
const names=['/','Users','sam','projects','notes.txt'];
names.forEach((n,i)=>{box(180,110+i*165,260,90,n,52); if(i)line(310,110+i*165-75,310,110+i*165,{strokeWidth:2.6});});
arrow([[520,800],[480,500],[520,170]],{strokeWidth:3.2,stroke:BLUE});
text('start at the top',560,160,50,'start','#555');
text('/Users/sam/projects/notes.txt',700,430,72,'start');
text('full address',1200,520,56,'start');
arrow([[1180,500],[1100,470],[1060,455]],{strokeWidth:2.8});
text('works from any folder',1000,780,60,'start');
signature();
