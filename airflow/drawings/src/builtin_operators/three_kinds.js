// size: 2000x1000
// out: ../learn_airflow/lessons/img/builtin_operators_three_kinds.png
// Reader gets: action operators do the work, transfer operators move data between systems, sensors wait for a condition.
const cx=[340,1000,1660];
highlight(130,70,420,80);
line(670,60,672,880,{strokeWidth:1.8,stroke:GREY});line(1330,60,1328,880,{strokeWidth:1.8,stroke:GREY});
[['action','do something'],['transfer','move data'],['sensor','wait for something']].forEach(([h,s],i)=>{text(h,cx[i],130,64);text(s,cx[i],195,42,'middle',GREY);});
// action: a bash command and a python function
rect(90,280,500,110,{strokeWidth:2.6});text("echo 'Hello from Bash'",340,350,40);
rect(90,450,500,110,{strokeWidth:2.6});text('my_function()',340,520,44);
// transfer: one store to another
cyl(740,300,180,240);text('S3',830,450,48);
cyl(1080,300,180,240);text('GCS',1170,450,48);
arrow([[930,420],[1000,385],[1070,420]],{stroke:BLUE,strokeWidth:3.4});
text('files',1000,355,38,'middle',BLUE);
// sensor: poke until the thing shows up
rect(1430,290,200,250,{strokeWidth:2.6});line(1580,290,1630,340,{strokeWidth:2.2});text('file?',1530,435,44);
text('not yet…',1790,330,38,'middle',GREY);text('not yet…',1790,410,38,'middle',GREY);text('found!',1790,490,42);
// real examples
const ex=[['BashOperator','PythonOperator'],['S3ToGCSOperator','MySqlToPostgresOperator'],['FileSensor','ExternalTaskSensor']];
ex.forEach((pair,i)=>pair.forEach((s,k)=>text(s,cx[i],700+k*80,44)));
signature();
