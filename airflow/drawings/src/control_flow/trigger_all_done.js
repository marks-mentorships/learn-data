// size: 2000x1000
// out: ../learn_airflow/lessons/img/control_flow_trigger_all_done.png
// Reader gets: with the default all_success a failed upstream leaves cleanup as upstream_failed; with trigger_rule="all_done" cleanup runs anyway.
const box=(x,y,w,a,b)=>{rect(x,y,w,110,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(a,x+w/2,b?y+52:y+70,46);if(b)text(b,x+w/2,y+94,36,'middle',GREY);};
const row=(y0,title,state,blue)=>{
  text(title,60,y0,50,'start');
  box(100,y0+50,320,'task_a','success');box(100,y0+210,320,'task_b','failed');
  arrow([[430,y0+105],[650,y0+150],[880,y0+180]],{strokeWidth:2.6});
  arrow([[430,y0+265],[650,y0+230],[880,y0+200]],blue?{stroke:BLUE,strokeWidth:3.4}:{strokeWidth:2.6});
  box(890,y0+135,320,'cleanup','');text(state,1260,y0+205,52,'start');};
highlight(1235,705,180,80);
row(90,'default: all_success','upstream_failed',false);
line(60,470,1940,468,{strokeWidth:1.6,stroke:GREY});
row(560,'@task(trigger_rule="all_done")','runs',true);
text('done = any finished state',1260,810,38,'start',GREY);
signature();
