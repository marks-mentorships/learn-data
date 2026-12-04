// size: 2000x1150
// out: images/stage2/intermediate_model/model_layers_in_dbt.png
// out: images/stage2/fact_model/model_layers_in_dbt.png
// out: images/stage2/naming_conventions/model_layers_in_dbt.png
// Reader gets: raw tables flow through staging -> intermediate -> mart, and the layers narrow as they go.
text('model layers in dbt',1000,110,90);
text('a convention for structuring your dbt project',1000,190,46,'middle',GREY);
const cols=[
  {x:120, n:5, head:'raw data tables', sub:[], dash:true},
  {x:590, n:5, head:'staging', sub:['prepare building','blocks for the','whole project']},
  {x:1060,n:4, head:'intermediate', sub:['build the biggest','blocks with','business logic']},
  {x:1530,n:3, head:'mart', sub:['final models used','by analysts and','business users']},
];
const bw=340,bh=82,y0=560,gap=112;
highlight(1505,y0-25,bw+50,2*gap+bh+50);          // marts: what people actually query
cols.forEach((c,ci)=>{
  text(c.head,c.x+bw/2,300,58);
  lines(c.sub,c.x+bw/2,370,38,46,'middle',GREY);
  for(let i=0;i<c.n;i++){
    rect(c.x,y0+i*gap,bw,bh,c.dash?{strokeLineDash:[14,12],strokeWidth:2.4}:{});
    if(ci>0&&i<c.n)line(c.x-130,y0+i*gap+bh/2,c.x,y0+i*gap+bh/2+2,{strokeWidth:2.4});
  }
});
arrow([[1600,990],[1640,950],[1650,y0+2*gap+bh+45]],{stroke:BLUE,strokeWidth:3});
text('what analysts query',1700,1020,44);
signature();
