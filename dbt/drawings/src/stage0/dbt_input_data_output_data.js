// size: 2000x820
// out: images/stage0/what_is_dbt/dbt_input_data_output_data.png
// Reader gets: a dbt model is SQL that turns input data into output data; the data never leaves the warehouse.
// a dbt model: a stack of pages with select ... from, the tool name in a rough box
function model(x,y,s=1){
  const w=360*s,h=480*s;
  [[-36,30],[-18,15]].forEach(([dx,dy])=>rect(x+dx*s,y+dy*s,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});
  text('select',x+w/2,y+95*s,56*s); text('...',x+w/2,y+150*s,56*s); text('from',x+w/2,y+225*s,56*s);
  rect(x+w/2-75*s,y+265*s,150*s,80*s,{strokeWidth:2.8}); text('dbt',x+w/2,y+322*s,56*s);
  text('model',x+w/2,y+415*s,52*s);
}
lines(['input','data'],260,230,64,76,'middle');
arrow([[120,520],[260,512],[400,520]],{strokeWidth:5});
highlight(755,120,450,565);                      // the model is just SQL
model(820,150);
lines(['output','data'],1740,230,64,76,'middle');
arrow([[1600,520],[1740,512],[1880,520]],{strokeWidth:5});
signature();
