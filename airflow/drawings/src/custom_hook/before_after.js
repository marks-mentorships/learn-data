// size: 2000x1000
// out: ../learn_airflow/lessons/img/custom_hook_before_after.png
// Reader gets: without a hook every DAG copies the connection code; with MyApiHook it lives in one place and every DAG reuses it.
highlight(1180,150,640,210);
text('without a hook',480,90,54);text('with MyApiHook',1500,90,54);
line(1000,40,1002,900,{strokeWidth:1.8,stroke:GREY});
// before: three copies
[0,1,2].forEach(i=>{const y=160+i*230;rect(80,y,800,170,{strokeWidth:2.6});
  text(`dag ${i+1}`,120,y+65,46,'start');text('auth + url + session code',120,y+130,40,'start',GREY);});
text('same code, 3 times',480,880,42,'middle',GREY);
// after: one hook, three callers
rect(1200,170,600,170,{fill:'#fff',fillStyle:'solid'});text('MyApiHook',1500,245,58);text('get_conn() · get_data()',1500,305,38,'middle',GREY);
[0,1,2].forEach(i=>{const x=1060+i*300;rect(x,620,270,150,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});
  text(`dag ${i+1}`,x+135,680,44);text('get_data()',x+135,735,36,'middle',GREY);
  arrow([[x+135,610],[x+135+(1500-x-135)*0.4,480],[1500+(i-1)*120,350]],{strokeWidth:2.4});});
text('written once',1500,880,42,'middle',GREY);
signature();
