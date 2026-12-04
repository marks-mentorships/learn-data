// size: 2000x1200
// out: images/stage5/exposures/exposures_dag_2.png
// Reader gets: in the docs lineage graph the exposure "Jaffles by the Week" is the last node, fed by a metric, two models and a source.
const ct=frame(20,20,1960,1060,'browser','Lineage Graph');
const node=(s,kind,x,y,w,o={})=>{rect(x,y,w,100,o);text(s,x+w/2,y+64,46);text(kind,x+w/2,y+140,34,'middle',GREY);};
highlight(1320,465,535,150);                     // the exposure
node('fct_orders','model',220,400,300);
node('Number of orders','metric',710,190,460);
node('dim_customers','model',750,420,380);
node('gsheets.goals','source',760,660,360);
node('Jaffles by the Week','exposure',1335,480,500,{strokeWidth:4.5});
const E={strokeWidth:2.4};
curve([[520,450],[620,420],[640,240],[710,240]],E);
curve([[520,450],[640,448],[750,468]],E);
curve([[1170,240],[1250,260],[1290,500],[1335,528]],E);
curve([[1130,460],[1250,465],[1335,530]],E);
curve([[1130,490],[1250,505],[1335,532]],E);
curve([[1120,710],[1250,700],[1290,560],[1335,535]],E);
// filter bar at the bottom
line(20,900,1980,902,{strokeWidth:2.4});
const f=[['resources','All selected ▾'],['packages','jaffle_shop ▾'],['tags','All selected ▾'],['--select','1+exposure:weekly_jaffle_metr...'],['--exclude','...']];
const fx=[50,360,640,920,1500];
f.forEach(([k,v],i)=>{text(k,fx[i],960,34,'start',GREY);text(v,fx[i],1020,36,'start');});
text('Update Graph',1950,1020,36,'end');
signature();
