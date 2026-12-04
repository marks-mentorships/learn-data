// size: 2000x1200
// out: images/stage6/target_directory_tour/target_directory.png
// Reader gets: target/ holds compiled/ and run/ folders plus the json artifacts, with manifest.json and run_results.json the ones you read most.
const items=[
  ['dir','compiled/insurify'],['dir','run/insurify'],
  ['json','graph_summary.json'],['file','graph.gpickle'],['json','manifest.json'],['file','partial_parse.msgpack'],
  ['json','perf_info.json'],['json','run_results.json'],['json','semantic_manifest.json'],
];
const x0=500,y0=110,lh=108,ix=x0+120;
const folder=(x,y)=>{rect(x,y-30,64,46,{strokeWidth:2.4});line(x,y-30,x+22,y-42,{strokeWidth:2.2});line(x+22,y-42,x+34,y-30,{strokeWidth:2.2});};
const page=(x,y)=>{rect(x+8,y-42,44,56,{strokeWidth:2.4});line(x+16,y-24,x+44,y-24,{strokeWidth:1.6});line(x+16,y-10,x+44,y-10,{strokeWidth:1.6});};
highlight(ix-30,y0+5*lh-55,520,80);    // manifest.json: the project's full graph
highlight(ix-30,y0+8*lh-55,520,80);    // run_results.json: what happened on the last run
text('⌄',x0-50,y0-8,50); folder(x0,y0); text('target',x0+90,y0,52,'start');
line(x0+30,y0+30,x0+32,y0+9*lh-20,{strokeWidth:1.8,stroke:GREY});
items.forEach(([k,n],i)=>{const y=y0+(i+1)*lh;
  if(k==='dir'){text('›',ix-50,y,52,'middle',GREY);folder(ix,y);}
  else if(k==='json')text('{ }',ix+30,y,46);
  else page(ix,y);
  text(n,ix+90,y,50,'start');
});
signature();
