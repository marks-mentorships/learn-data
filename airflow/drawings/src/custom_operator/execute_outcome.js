// size: 2000x1050
// out: ../learn_airflow/lessons/img/custom_operator_execute_outcome.png
// Reader gets: execute() counts rows; below min_rows it raises and the task fails, otherwise it returns and the task succeeds.
highlight(1240,620,720,240);
rect(60,370,500,240,{fill:'#fff',fillStyle:'solid'});
text('execute()',310,445,54);text('SELECT COUNT(*)',310,510,38,'middle',GREY);text('FROM orders',310,560,38,'middle',GREY);
arrow([[570,490],[610,480],[640,490]],{strokeWidth:2.6});
// decision
add(rc.polygon([[880,350],[1110,490],[880,630],[650,490]],O({strokeWidth:2.8})));
text('row_count',880,480,40);text('< 100 ?',880,530,40);
// no: returns
arrow([[1010,420],[1120,300],[1250,240]],{strokeWidth:2.6});
text('no',1180,370,42,'start');
rect(1260,150,680,180,{fill:'#fff',fillStyle:'solid'});text('returns normally',1600,225,50);text('task: success',1600,290,40,'middle',GREY);
text('e.g. 250 rows',1600,380,38,'middle',GREY);
// yes: raise
arrow([[1010,560],[1120,690],[1250,730]],{stroke:BLUE,strokeWidth:3.4});
text('yes',1180,650,42,'start',BLUE);
rect(1260,640,680,200,{fill:'#fff',fillStyle:'solid'});text('raise ValueError',1600,720,50);text('task: failed',1600,790,40,'middle',GREY);
text("'orders' has 42 rows, expected >= 100",1600,900,36,'middle',GREY);
text('min_rows=100',310,680,40,'middle',GREY);
signature();
