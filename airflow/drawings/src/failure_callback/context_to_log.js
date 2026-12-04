// size: 2000x1000
// out: ../learn_airflow/lessons/img/failure_callback_context_to_log.png
// Reader gets: notify_failure pulls task_instance and exception out of the context dict and turns them into one line in failure.log.
// the context dict
text('context',60,150,52,'start');
const rows=[['task_instance','TaskInstance'],['exception','RuntimeError'],['dag_run','DagRun'],['dag','DAG']], ry=190, rh=110;
highlight(70,ry+8,700,2*rh-16);
rows.forEach(([k,v],i)=>{const y=ry+i*rh;rect(60,y,420,rh,{strokeWidth:2.4});rect(480,y,300,rh,{strokeWidth:2.4});
  text(k,90,y+68,44,'start',i<2?INK:GREY);text(v,500,y+68,38,'start',GREY);});
// the callback code
const ct=frame(900,150,1040,340,'editor','notify_failure');
lines(['def notify_failure(context):','  task_id = context["task_instance"].task_id','  exception = context["exception"]'],930,ct+75,36,70);
arrow([[790,ry+55],[850,ry+100],[925,ct+138]],{strokeWidth:2.4});
arrow([[790,ry+rh+55],[850,ry+rh+70],[925,ct+208]],{strokeWidth:2.4});
// the output
arrow([[1420,500],[1400,570],[1420,640]],{stroke:BLUE,strokeWidth:3});
text('writes',1460,585,40,'start',GREY);
const lt=frame(900,650,1040,200,'editor','$AIRFLOW_HOME/failure.log');
text('Task fail_task failed: Simulated failure',940,lt+80,40,'start');
signature();
