// size: 2000x1100
// out: images/stage4/materialization_overview/materialization_overview.png
// Reader gets: each materialization is a modeling choice: ephemeral, view, table, incremental, each with its own intent.
text('materializations in dbt',1000,130,90);
text('as semantic modeling primitives',1000,215,54,'middle',GREY);
const cards=[
  ["'ephemeral'",['logic','without','memory']],
  ["'view'",['flexible,','reactive','intent']],
  ["'table'",['frozen,','reusable','truth']],
  ["'incremental'",['data that','evolves','with time']],
];
const cw=420,ch=440,g=50,x0=(2000-4*cw-3*g)/2,y0=370;
highlight(x0+3*(cw+g)-20,y0-20,cw+40,ch+40);   // incremental: the one this stage builds up to
cards.forEach(([h,b],i)=>{const x=x0+i*(cw+g);
  rect(x,y0,cw,ch);
  text(h,x+cw/2,y0+95,58);
  line(x+40,y0+135,x+cw-40,y0+137,{strokeWidth:2});
  lines(b,x+cw/2,y0+225,52,70,'middle');
});
arrow([[x0+3*(cw+g)+cw/2-140,y0+ch+150],[x0+3*(cw+g)+cw/2-60,y0+ch+120],[x0+3*(cw+g)+cw/2-30,y0+ch+40]],{stroke:BLUE,strokeWidth:3});
text('only new rows each run',x0+3*(cw+g)+cw/2-160,y0+ch+180,44,'end');
signature();
