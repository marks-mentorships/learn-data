// size: 2000x1250
// out: images/stage2/dbt_build/dbt_build.png
// Reader gets: dbt build runs each test as soon as the models it depends on are built, interleaved in DAG order.
text('dbt build',1000,110,90);
const mx=[200,820,1440], my=220, mw=360, mh=280;
['Model_a','Model_b','Model_c'].forEach((m,i)=>{rect(mx[i],my,mw,mh,{strokeWidth:3.4});text(m,mx[i]+mw/2,my+mh/2+22,64);});
arrow([[mx[0]+mw+10,my+mh/2],[mx[0]+mw+120,my+mh/2-6],[mx[1]-12,my+mh/2]],{strokeWidth:3.4});
arrow([[mx[1]+mw+10,my+mh/2],[mx[1]+mw+120,my+mh/2+6],[mx[2]-12,my+mh/2]],{strokeWidth:3.4});
const ty=1000, tx=[630,1000,1370], tr=250;
highlight(430,ty-150,1140,300);
[['Test','_ab'],['Test_b'],['Test','_bc']].forEach((t,i)=>{ell(tx[i],ty,tr+40,tr+40,{strokeWidth:3.2});
  t.length>1?lines(t,tx[i],ty-16,58,66,'middle'):text(t[0],tx[i],ty+20,58);});
const bot=x=>[x,my+mh+10], tt=x=>[x,ty-tr/2-30];
const c=(x1,x2,o={})=>arrow([bot(x1),[x1+(x2-x1)*0.15,my+mh+230],[x2-(x2-x1)*0.1,my+mh+300],tt(x2)],Object.assign({strokeWidth:3},o));
c(mx[0]+mw/2,tx[0]); c(mx[1]+mw/2-30,tx[0]);
c(mx[1]+mw/2,tx[1],{stroke:BLUE,strokeWidth:3.4});
c(mx[1]+mw/2+30,tx[2]); c(mx[2]+mw/2,tx[2]);
signature();
