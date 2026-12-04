// size: 2000x1300
// out: images/stage3/analyses_intro/analysis_folder.png
// Reader gets: the analysis folder sits at the top level of a dbt project, next to models, seeds and snapshots.
const y0=frame(500,40,1000,1160,'editor');
const rows=[[0,'dbt_reporting',1],[1,'analysis'],[1,'dbt_packages',2],[1,'logs',2],[1,'macros'],[1,'models'],[1,'seeds'],[1,'snapshots'],[1,'target',2],[1,'tests']];
const lh=100, rx=580;
highlight(rx+60,y0+lh+40,390,80);
rows.forEach(([lvl,name,k],i)=>{const x=rx+lvl*60,y=y0+90+i*lh;
  rect(x,y-40,56,40,{strokeWidth:2.2,fill:k===2?undefined:INK,fillStyle:'hachure',hachureGap:k===1?6:9,strokeLineDash:k===2?[8,6]:undefined});
  text(name,x+80,y,52,'start',k===2?GREY:INK);});
signature();
