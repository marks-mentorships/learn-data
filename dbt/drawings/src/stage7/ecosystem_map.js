// size: 2000x1200
// out: images/stage7/tooling_landscape/ecosystem_map.png
// Reader gets: around the dbt-core CLI sit dbt Labs products, community packages, pre-commit/CI tools and dbt Mesh, and you already used two of the packages.
const group=(x,y,w,h,title,items,lh=62)=>{rect(x,y,w,h);text(title,x+w/2,y+70,46);line(x+30,y+95,x+w-30,y+97,{strokeWidth:2});
  items.forEach((s,i)=>text(s,x+50,y+165+i*lh,38,'start'));};
group(40,40,700,420,'dbt Labs',['dbt Cloud','dbt Fusion + VS Code extension','Semantic Layer / MetricFlow','dbt MCP Server'],68);
highlight(1335,168,350,118);                          // the two packages this course used
group(1300,40,660,530,'community packages',['dbt_utils','dbt_expectations','audit_helper','dbt_project_evaluator','dbt_artifacts','elementary']);
text('used in',1930,220,36,'end',BLUE); text('this course',1930,270,36,'end',BLUE);
group(40,700,700,420,'pre-commit / CI',['pre-commit-dbt','dbt-coverage','dbt-checkpoint','SQLFluff'],68);
group(1300,670,660,400,'dbt Mesh',['many projects','access: public','contract: enforced: true'],68);
// the core in the middle
rect(790,500,420,150,{strokeWidth:4}); text('dbt-core CLI',1000,595,58);
[[740,330,800,500],[1300,330,1200,500],[740,830,800,650],[1300,830,1200,650]].forEach(([a,b,c,d])=>line(a,b,c,d,{strokeWidth:2.4}));
signature();
