// size: 2000x2620
// out: images/stage5/state_selection/state_defer.png
// Reader gets: with --defer you build only model_c in dev and read its parents from prod, instead of rebuilding the whole chain.
const D={strokeWidth:2.4,strokeLineDash:[12,10]};
const box=(x,y,s)=>{rect(x,y,380,140);text(s,x+190,y+86,48);};
const chain=(y)=>{[250,810,1370].forEach((x,i)=>box(x,y,['model_a','model_b','model_c'][i]));
  [[630,810],[1190,1370]].forEach(([a,b])=>{line(a+5,y+70,b-30,y+70,D);arrow([[b-40,y+70],[b-20,y+70],[b-4,y+70]],{strokeWidth:2.4});});};
text('defer',1000,110,80);
line(60,160,1940,162,{strokeWidth:2.4});
// don't do this
ell(120,265,70,70,{strokeWidth:3}); line(102,247,138,283,{strokeWidth:3.4}); line(138,247,102,283,{strokeWidth:3.4});
text("don't do this",185,285,58,'start');
rect(150,350,740,130); text('dbt build -s +model_c',185,432,48,'start');
highlight(225,675,1550,190);                 // dev rebuilds all three models
rect(150,550,1700,420); text('dev environment',190,620,44,'start',GREY);
chain(700);
// do this instead
ell(120,1120,70,70,{strokeWidth:3}); curve([[100,1120],[115,1138],[142,1100]],{strokeWidth:3.6});
text('do this instead',185,1140,58,'start');
rect(150,1205,1700,130); text('dbt build -s model_c --defer --state path/to/artifacts',185,1287,48,'start');
rect(150,1405,1700,440); text('prod environment',190,1475,44,'start',GREY);
chain(1545);
highlight(1345,2185,430,190);                // only model_c is built in dev
rect(150,1905,1700,560); text('dev environment',190,1975,44,'start',GREY);
box(1370,2210,'model_c');
curve([[1000,1685],[1000,2000],[1005,2200],[1040,2280],[1120,2282]],{stroke:BLUE,strokeWidth:3,strokeLineDash:[12,10]});
arrow([[1200,2281],[1300,2280],[1366,2280]],{stroke:BLUE,strokeWidth:3});
line(1120,2282,1200,2281,{stroke:BLUE,strokeWidth:3,strokeLineDash:[12,10]});
text('model_b read from prod',1040,2400,40,'middle',BLUE);
signature();
