// size: 2000x1200
// out: images/stage0/what_is_dbt/transformation_pipelines_overhead.png
// Reader gets: one data engineer is buried under more than fifty transformation pipelines.
let r=3; const rnd=()=>{r=(r*9301+49297)%233280;return r/233280;};
person(480,1100,{pose:'think',mood:'unsure',look:1});
text("DE",480,300,64);
// a messy pile of source box -> target box pipelines
for(let row=0;row<9;row++){
  const y=60+row*102;
  for(const side of [0,1]){
    const x=side?1500:950;
    for(let k=0;k<2;k++){
      const dx=(rnd()-0.5)*90+k*45, dy=k*30-15;
      rect(x+dx,y+dy,170,100,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});
    }
  }
  arrow([[1190,y+40],[1300,y+36+rnd()*10],[1420,y+42]],{strokeWidth:2.4});
}
highlight(908,1085,118,75);                     // the scale that breaks a tiny team
text('>50 transformation pipelines',920,1140,52,'start');
signature();
