// size: 2000x1000
// out: ../learn_airflow/lessons/img/dag_params_reading_params.png
// Reader gets: the triggered value env = "staging" reaches a @task through context["params"]["env"] and a BashOperator through {{ params.env }}.
highlight(1420,700,400,80);
rect(40,370,400,230,{fill:'#fff',fillStyle:'solid'});text('params',240,450,52);text('env: "staging"',240,530,44);
// 1. python task
rect(560,110,760,230,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});
text('show_env  @task',600,180,46,'start');text('context["params"]["env"]',600,260,40,'start',GREY);
arrow([[450,420],[500,300],[550,230]],{strokeWidth:2.6});text('**context',420,280,40,'end');
arrow([[1330,225],[1370,215],[1400,225]],{strokeWidth:2.6});
text('log:',1420,160,38,'start',GREY);text('Running in: staging,',1420,230,42,'start');text('full_refresh=False',1420,290,42,'start');
// 2. jinja in an operator
rect(560,620,760,230,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});
text('print_env  BashOperator',600,690,46,'start');text('"echo {{ params.env }}"',600,770,40,'start',GREY);
arrow([[450,550],[500,670],[550,735]],{strokeWidth:2.6});text('jinja',420,690,40,'end');
arrow([[1330,735],[1370,725],[1400,735]],{strokeWidth:2.6});
text('rendered:',1420,670,38,'start',GREY);text('echo staging',1440,755,48,'start');
signature();
