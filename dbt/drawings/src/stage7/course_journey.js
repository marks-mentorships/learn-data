// size: 2000x1100
// out: images/stage7/course_complete/course_journey.png
// Reader gets: the course walked eight stages, from ETL vs ELT in stage 0 to production patterns in stage 7, and you are now at the end.
const stops=[[250,230,'foundations','ETL vs ELT'],[750,230,'first dbt','project'],[1250,230,'sources, refs','& structure'],[1750,230,'tests, seeds','& analyses'],
  [1750,700,'materializations','& snapshots'],[1300,700,'jinja, macros','state, exposures'],[850,700,'advanced tests','& the CLI'],[400,700,'production','patterns']];
curve([[110,230],[250,230],[750,232],[1250,228],[1750,230],[1890,300],[1900,560],[1750,700],[1300,702],[850,698],[400,700]],{stroke:GREY,strokeWidth:2.6,strokeLineDash:[14,12]});
highlight(250,630,330,240);                         // stage 7: where the reader is now
stops.forEach(([x,y,a,b],i)=>{ell(x,y,110,110,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text(String(i),x,y+20,56);
  text(a,x,y+110,40); text(b,x,y+158,38,'middle',GREY);});
ell(400,700,150,150,{stroke:BLUE,strokeWidth:3});
person(130,1030,{pose:'wave',mood:'happy',look:1,s:0.5});
signature();
