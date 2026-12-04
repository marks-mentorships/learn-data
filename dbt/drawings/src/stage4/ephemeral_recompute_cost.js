// size: 2000x1100
// out: images/stage4/ephemeral_model/ephemeral_recompute_cost.png
// Reader gets: with three downstream models, an ephemeral's 5-second query runs three times (15s per build); a table runs it once (5s).
text('ephemeral repeats the work in every consumer',1000,100,72);
const side=(x0,head,dashed,sub,cells,total)=>{
  text(head,x0+430,220,64);
  rect(x0+150,270,560,110,dashed?{strokeLineDash:[14,12],strokeWidth:2.4}:{}); text('int_order_payments',x0+430,340,44);
  text(sub,x0+430,440,40,'middle',GREY);
  [0,1,2].forEach(i=>{const bx=x0+i*290;
    arrow([[x0+430,470],[bx+125+(x0+430-bx-125)*0.3,520],[bx+125,580]],{strokeWidth:2.4,strokeLineDash:dashed?[10,10]:undefined});
    rect(bx,590,250,170); text('model '+(i+1),bx+125,650,42); text(cells,bx+125,720,40,'middle',GREY);});
  text(total,x0+430,880,60);
};
highlight(130,820,740,90);                           // the repeated cost
side(60,'ephemeral',true,'no object: inlined 3 times','runs it: 5s','5s + 5s + 5s = 15s');
side(1060,'table',false,'built once: 5s','reads rows','5s per dbt build');
line(1000,190,1002,940,{strokeWidth:2,stroke:GREY,strokeLineDash:[12,14]});
text('3 downstream models, a 5-second aggregation',1000,1010,40,'middle',GREY);
signature();
