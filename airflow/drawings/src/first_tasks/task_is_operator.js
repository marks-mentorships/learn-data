// size: 2000x1000
// out: ../learn_airflow/lessons/img/first_tasks_task_is_operator.png
// Reader gets: @task is a shortcut: your function becomes a PythonOperator, and the worker calls its execute() to run it.
// top row: the two equivalent forms
rect(80,80,560,330);
lines(['@task','def my_task():','    print("Hello")'],120,170,44);
text('=',720,270,90);
text('same task',720,470,38,'middle',GREY);
rect(800,80,1120,330);
lines(['PythonOperator(','    task_id="my_task",','    python_callable=lambda: print("Hello"),',')'],840,160,40,62);
// bottom row: what the worker does
const y=720;
rect(120,y-90,360,170);text('worker',300,y+15,58);
highlight(640,y-60,420,110);
text('.execute()',850,y+15,64);
rect(1300,y-90,520,170,{strokeWidth:2.6});
text('task log',1340,y-40,36,'start',GREY);
text('Hello',1560,y+40,60);
arrow([[490,y],[560,y-15],[630,y]]);
text('calls',560,y-50,38,'middle',GREY);
arrow([[1070,y],[1180,y-15],[1290,y]]);
text('runs',1180,y-50,38,'middle',GREY);
arrow([[1360,420],[1150,500],[900,y-75]],{stroke:BLUE,strokeWidth:3});
text('every operator has one',1420,540,40,'start');
signature();
