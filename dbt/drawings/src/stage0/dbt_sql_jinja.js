// size: 2000x900
// out: images/stage0/what_is_dbt/dbt_sql_jinja.png
// Reader gets: a dbt model is SQL plus Jinja.
function model(x,y,s=1){
  const w=360*s,h=480*s;
  [[-36,30],[-18,15]].forEach(([dx,dy])=>rect(x+dx*s,y+dy*s,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});
  text('select',x+w/2,y+95*s,56*s); text('...',x+w/2,y+150*s,56*s); text('from',x+w/2,y+225*s,56*s);
  rect(x+w/2-75*s,y+265*s,150*s,80*s,{strokeWidth:2.8}); text('dbt',x+w/2,y+322*s,56*s);
  text('model',x+w/2,y+415*s,52*s);
}
model(400,180,1.2);
highlight(1180,590,420,150);                     // jinja is the part plain SQL lacks
text('SQL',1390,330,150);
text('+',1390,520,130);
text('Jinja',1390,700,150);
signature();
