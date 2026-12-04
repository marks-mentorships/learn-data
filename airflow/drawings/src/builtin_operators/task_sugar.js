// size: 2000x1000
// out: ../learn_airflow/lessons/img/builtin_operators_task_sugar.png
// Reader gets: @task def process() and PythonOperator(task_id="process", ...) build the same single task, process.
highlight(1360,340,500,210);
rect(60,80,1000,330,{strokeWidth:2.8});
text('# modern, TaskFlow',100,150,38,'start',GREY);
lines(['@task','def process():','    print("Processing")'],100,225,44,62);
rect(60,500,1000,330,{strokeWidth:2.8});
text('# classic',100,570,38,'start',GREY);
lines(['PythonOperator(','    task_id="process",','    python_callable=lambda: print(...))'],100,645,42,62);
rect(1390,360,440,170,{fill:'#fff',fillStyle:'solid'});text('process',1610,465,64);
arrow([[1070,245],[1230,300],[1380,420]],{strokeWidth:2.8});
arrow([[1070,665],[1230,600],[1380,480]],{strokeWidth:2.8});
text('same task',1610,610,46);
text('task_id: process',1610,670,38,'middle',GREY);
signature();
