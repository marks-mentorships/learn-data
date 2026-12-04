// size: 2000x1000
// out: ../learn_airflow/lessons/img/custom_operator_kwargs_split.png
// Reader gets: table, conn_id and min_rows land on self, while task_id rides through **kwargs into BaseOperator.
const y0=230,lh=84;
highlight(70,y0+lh-55,560,72);
rect(40,130,740,620,{strokeWidth:2.8});
lines(['DataQualityOperator(','    task_id="check_orders",','    table="orders",','    conn_id="postgres_prod",','    min_rows=100,',')'],80,y0,44,lh);
// base class gets the standard params
rect(1150,90,790,270,{fill:'#fff',fillStyle:'solid'});
text('BaseOperator',1545,160,52);text('task_id="check_orders"',1545,235,42);text('retries, on_failure_callback, …',1545,300,36,'middle',GREY);
arrow([[680,y0+lh-14],[920,y0+lh-60],[1140,230]],{stroke:BLUE,strokeWidth:3.4});
text('**kwargs',960,y0+lh-110,42,'middle',BLUE);
// your own args stay on self
rect(1150,520,790,330,{fill:'#fff',fillStyle:'solid'});
text('self',1545,590,52);
lines(['self.table = "orders"','self.conn_id = "postgres_prod"','self.min_rows = 100'],1190,670,40,62);
[2,3,4].forEach(i=>arrow([[800,y0+i*lh-14],[980,y0+i*lh+20+i*10],[1140,560+i*60]],{strokeWidth:2.4}));
text('super().__init__(**kwargs)',410,840,40,'middle',GREY);
signature();
