// size: 2000x1100
// out: ../learn_airflow/lessons/img/dag_unit_test_three_checks.png
// Reader gets: the three test kinds zoom in: the file imports, the whole dag has the right shape, and one task has the right setting.
// the dag file
const ct=frame(400,300,1200,520,'editor','exercises/dag_unit_test.py');
const ty=ct+190, bw=260, bh=140;
const T=[['extract',470],['transform',870],['load',1270]];
highlight(1160,100,560,80);
T.forEach(([n,x])=>{rect(x,ty,bw,bh);text(n,x+bw/2,ty+(n==='extract'?65:85),48);});
text('retries=2',600,ty+115,34,'middle',GREY);
arrow([[735,ty+70],[800,ty+62],[862,ty+70]]);
arrow([[1135,ty+70],[1200,ty+62],[1262,ty+70]]);
// 2. structure: box the whole graph
rect(420,ty-60,1160,260,{strokeWidth:2,strokeLineDash:[14,12]});
// 3. task property: ring extract
ell(600,ty+70,330,220,{stroke:BLUE,strokeWidth:3});
// labels
text('1. import check',60,110,52,'start');
text('import_module(...) ok',60,170,40,'start',GREY);
arrow([[260,200],[300,280],[390,330]]);
text('2. dag structure',1940,80,52,'end');
text('len(dag.tasks) == 3',1700,160,44,'end');
text('no cycles',1940,220,40,'end',GREY);
arrow([[1700,250],[1640,380],[1585,ty-50]]);
text('3. task property',60,960,52,'start');
text('dag.get_task("extract").retries >= 1',60,1030,44,'start');
arrow([[470,910],[520,860],[580,ty+190]]);
signature();
