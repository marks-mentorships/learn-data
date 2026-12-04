// size: 2000x1150
// out: ../learn_airflow/lessons/img/control_flow_dependency_shapes.png
// Reader gets: >> draws an edge, and a list on one side of it turns the edge into a fan-out or a fan-in.
const nw=200,nh=80;
const node=(n,x,y)=>{rect(x,y,nw,nh,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});text(n,x+nw/2,y+54,40);};
const edge=(a,b)=>arrow([[a[0]+nw+6,a[1]+nh/2],[(a[0]+nw+b[0])/2,(a[1]+b[1])/2+nh/2+(b[1]>a[1]?-10:10)],[b[0]-8,b[1]+nh/2]],{strokeWidth:2.4});
// the combined pipeline is the one to notice
highlight(1035,945,780,70);
line(1000,30,1002,1030,{strokeWidth:1.6,stroke:GREY});line(30,545,1970,543,{strokeWidth:1.6,stroke:GREY});
const panel=(px,py,title,code,g)=>{text(title,px+40,py+70,50,'start');g(px,py);text(code,px+40,py+440,40,'start');};
panel(0,20,'one-to-one','task_X >> task_Y',(px,py)=>{const X=[px+150,py+190],Y=[px+620,py+190];node('task_X',...X);node('task_Y',...Y);edge(X,Y);});
panel(1000,20,'fan-out','task_A >> [task_B, task_C]',(px,py)=>{const A=[px+150,py+200],B=[px+620,py+120],C=[px+620,py+280];edge(A,B);edge(A,C);node('task_A',...A);node('task_B',...B);node('task_C',...C);});
panel(0,550,'fan-in','[task_B, task_C] >> task_D',(px,py)=>{const B=[px+150,py+120],C=[px+150,py+280],D=[px+620,py+200];edge(B,D);edge(C,D);node('task_B',...B);node('task_C',...C);node('task_D',...D);});
panel(1000,550,'combined','task_A >> [task_B, task_C] >> task_D',(px,py)=>{const A=[px+60,py+200],B=[px+380,py+120],C=[px+380,py+280],D=[px+700,py+200];
  edge(A,B);edge(A,C);edge(B,D);edge(C,D);node('task_A',...A);node('task_B',...B);node('task_C',...C);node('task_D',...D);});
signature();
