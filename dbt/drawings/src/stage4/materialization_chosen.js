// size: 2000x1150
// out: images/stage4/materialization_overview/materialization_chosen.png
// Reader gets: each use case maps to one materialization, and the reason column says why.
const cols=[50,790,1210,1960];
const rows=[
  [['use case'],['recommended','materialization'],['reason']],
  [['simple staging transformations'],['View'],['lightweight, always fresh data']],
  [['complex aggregations'],['Table'],['fast query performance']],
  [['large event data'],['Incremental'],['efficient processing of new data']],
  [['reusable logic'],['Ephemeral'],['clean database, code reusability']],
  [['frequently accessed','aggregations'],['Materialized View'],['balance of performance','and freshness']],
  [['historical tracking'],['Snapshot'],['automatic SCD Type 2','implementation']],
];
const hs=rows.map(r=>Math.max(...r.map(c=>c.length))===2?165:115);
let y=70; const ys=[y]; hs.forEach(h=>{y+=h;ys.push(y);});
highlight(cols[0]-10,ys[3]+8,cols[3]-cols[0]+20,hs[3]-16);  // incremental row: the next lessons
rect(cols[0],ys[0],cols[3]-cols[0],ys[ys.length-1]-ys[0]);
ys.slice(1,-1).forEach((yy,i)=>line(cols[0],yy,cols[3],yy+2,{strokeWidth:i===0?3.2:2}));
cols.slice(1,-1).forEach(x=>line(x,ys[0],x+2,ys[ys.length-1],{strokeWidth:2}));
rows.forEach((r,ri)=>r.forEach((c,ci)=>{
  const n=c.length, top=ys[ri]+hs[ri]/2-(n-1)*25+15;
  lines(c,cols[ci]+28,top,ri===0?46:42,50);
}));
signature();
