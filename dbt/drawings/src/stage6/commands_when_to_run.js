// size: 2000x1150
// out: images/stage6/commands_tour/commands_when_to_run.png
// Reader gets: a cheat sheet of which dbt command to reach for in each situation, with dbt build as the everyday default.
text('which dbt command, when',1000,100,84);
const rows=[
  ['first-time setup','dbt init, dbt deps, dbt debug'],
  ['daily dev cycle','dbt build'],
  ['iterating on one model','dbt run --select <model>, dbt show'],
  ['fast syntax check','dbt parse'],
  ['after a failed build','dbt retry'],
  ['full reset','dbt clean && dbt deps && dbt build'],
  ['custom DDL / grants','dbt run-operation <macro>'],
];
const y0=220,lh=118,mx=720;
highlight(mx+70,y0+lh-10,330,90);                    // dbt build: the everyday default
rows.forEach(([a,b],i)=>{const y=y0+i*lh;
  text(a,mx-40,y+58,44,'end',GREY);
  arrow([[mx-20,y+44],[mx+20,y+40],[mx+60,y+44]],{strokeWidth:2.2});
  text(b,mx+90,y+58,44,'start');
});
arrow([[1310,y0+lh+44],[1220,y0+lh+30],[1135,y0+lh+42]],{stroke:BLUE,strokeWidth:3});
text('90% of the time',1330,y0+lh+58,44,'start',BLUE);
signature();
