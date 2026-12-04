// size: 2000x1050
// out: images/stage1/ingestion/ingestion_tool.png
// Reader gets: plenty of off-the-shelf tools exist whose only job is landing raw data in the warehouse.
text('ingestion tools',1000,100,72);
text('they land raw data in the warehouse',1000,165,42,'middle',GREY);
const tools=[
  {n:['Informatica'],x:400,y:340},
  {n:['adverity'],x:1560,y:340},
  {n:['HEVO'],x:930,y:500},
  {n:['talend'],x:380,y:690},
  {n:['Cloud','DataFlow'],x:1580,y:700},
  {n:['Airbyte'],x:1000,y:860},
];
const sz=66;
highlight(1000-185,860-75,370,140);              // the open-source one most teams try first
tools.forEach(t=>{
  const w=Math.max(...t.n.map(s=>s.length))*sz*0.55+90, h=t.n.length*sz*1.15+50;
  rect(t.x-w/2,t.y-h/2,w,h);
  lines(t.n,t.x,t.y-h/2+25+sz*0.95,sz,sz*1.15,'middle');
});
signature();
