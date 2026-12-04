// size: 2000x1100
// out: ../learn_airflow/lessons/img/dag_params_trigger_form.png
// Reader gets: each Param in the dag becomes a typed field, pre-filled with its default, in the trigger form.
rect(40,40,1920,300,{strokeWidth:2.6});
text('params={',80,110,40,'start',GREY);
lines(['"env": Param("staging", type="string", description="Target environment"),','"full_refresh": Param(False, type="boolean"),','"batch_size": Param(1000, type="integer", minimum=1, maximum=10000),'],130,170,38,58);
highlight(870,500,460,430);
const ct=frame(300,400,1400,640,'browser','trigger dag · dag_params');
const rows=[['env','staging','Target environment'],['full_refresh','false','boolean'],['batch_size','1000','1 – 10000']];
rows.forEach(([k,v,h],i)=>{const y=ct+110+i*130;text(k,360,y,46,'start');
  rect(900,y-52,400,76,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});text(v,930,y,44,'start');text(h,1330,y,36,'start',GREY);});
rect(1440,ct+420,200,80,{strokeWidth:2.6});text('Trigger',1540,ct+475,42);
arrow([[105,150],[80,330],[200,520],[340,555]],{stroke:BLUE,strokeWidth:3.2});
text('one field',150,660,40,'middle',BLUE);text('each',150,710,40,'middle',BLUE);
signature();
