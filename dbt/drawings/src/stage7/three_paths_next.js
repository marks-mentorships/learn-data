// size: 2000x1050
// out: images/stage7/course_complete/three_paths_next.png
// Reader gets: after the course there are three next steps, in increasing depth: run it on a real warehouse, read the dbt docs, contribute to a package.
const box=(y,title,sub)=>{rect(900,y,1000,200);text(title,940,y+85,46,'start');text(sub,940,y+150,38,'start',GREY);};
highlight(890,90,1020,220);                         // the fastest way to lock it in
box(100,'1. use it on a real project','swap type: duckdb for type: snowflake');
box(410,'2. read the dbt docs end to end','docs.getdbt.com');
box(720,'3. contribute to a dbt package','pick a good first issue, open a PR');
person(220,1000,{pose:'think',mood:'happy',look:1,s:0.6});
arrow([[420,600],[600,420],[885,200]],{strokeWidth:3});
arrow([[420,640],[650,560],[885,510]],{strokeWidth:3});
arrow([[420,680],[650,760],[885,820]],{strokeWidth:3});
arrow([[1950,95],[1965,480],[1950,860]],{stroke:BLUE,strokeWidth:3});
text('deeper',1975,62,38,'end',BLUE);
signature();
