// size: 2000x1000
// out: ../learn_airflow/lessons/img/builtin_hooks_hook_chain.png
// Reader gets: the task asks HttpHook, the hook looks up the http_example Connection for host and auth, then calls httpbin.org, so the DAG file holds no URL or secret.
const box=(x,y,w,h,a,b)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});text(a,x+w/2,y+h/2,56);text(b,x+w/2,y+h/2+60,40,'middle',GREY);};
// the point: credentials live in the Connection, not the code
highlight(690,540,620,360);
rect(60,140,400,190,{fill:'#fff',fillStyle:'solid'});text('@task fetch()',260,235,50);text('what to do',260,295,40,'middle',GREY);
box(800,140,400,190,'HttpHook','how to connect');
box(1540,140,400,190,'httpbin.org','external system');
arrow([[470,230],[630,215],[790,230]],{strokeWidth:2.8});
text('run("/get")',630,190,40);
arrow([[1210,230],[1370,215],[1530,230]],{strokeWidth:2.8});
text('GET /get',1370,190,40);
// connection card
rect(720,570,560,300,{strokeWidth:3});
text('connection',1000,630,40,'middle',GREY);
text('http_example',1000,700,54);
line(750,730,1250,728,{strokeWidth:2});
text('host: httpbin.org',770,795,44,'start');
text('schema: https',770,850,44,'start');
arrow([[1000,340],[1030,450],[1000,560]],{stroke:BLUE,strokeWidth:3.2});
text('reads by conn_id',1050,460,44,'start',BLUE);
// dag file stays clean
text('dag file:',260,560,44);
text('no url, no secret',260,620,44);
signature();
