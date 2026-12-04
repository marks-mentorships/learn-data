// size: 2000x830
// out: images/stage0/what_is_dbt/dbt_ref_source.png
// Reader gets: source() reads raw warehouse tables; ref() chains one dbt model onto another.
function model(x,y,s=1){
  const w=360*s,h=480*s;
  [[-36,30],[-18,15]].forEach(([dx,dy])=>rect(x+dx*s,y+dy*s,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4}));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});
  text('select',x+w/2,y+95*s,64*s); text('...',x+w/2,y+150*s,64*s); text('from',x+w/2,y+225*s,64*s);
  rect(x+w/2-80*s,y+262*s,160*s,88*s,{strokeWidth:2.6}); text('dbt',x+w/2,y+325*s,64*s);
  text('model',x+w/2,y+420*s,60*s);
}
// a raw warehouse table: box with a dark header row and a grid
function table(x,y){
  rect(x,y,300,230,{strokeWidth:3});
  const gx=x+30,gy=y+35,gw=240,gh=150;
  rect(gx,gy,gw,32,{fill:INK,fillStyle:'hachure',hachureGap:6,strokeWidth:2});
  for(let i=1;i<=4;i++)line(gx,gy+32+i*30,gx+gw,gy+32+i*30-2,{strokeWidth:2});
  for(let j=0;j<=4;j++)line(gx+j*60,gy,gx+j*60+2,gy+gh+32,{strokeWidth:1.8});
}
table(40,90); table(420,500);
lines(['data assets','from your','warehouse'],190,420,44,52,'middle');
model(750,90,0.6); model(1190,330,0.6); model(1690,120,0.6);
highlight(440,65,180,65);                        // source(): raw tables dbt didn't create
highlight(1020,50,120,65);                       // ref(): another dbt model
text('source()',530,110,46); text('ref()',1080,100,46);
text('source()',920,640,46); text('ref()',1530,360,46);
arrow([[370,250],[520,150],[690,190]],{strokeWidth:3.4});
arrow([[740,650],[950,700],[1130,560]],{strokeWidth:3.4});
arrow([[990,170],[1110,170],[1180,320]],{strokeWidth:3.4});
arrow([[1430,520],[1560,480],[1640,330]],{strokeWidth:3.4});
signature();
