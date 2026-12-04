// size: 2000x1200
// out: images/stage2/more_staging/payments_cents_to_dollars.png
// Reader gets: stg__payments keeps every raw_payments row, only renaming id to payment_id and turning cents (1000) into dollars (10.0).
text('stg__payments: rename + cents to dollars',1000,100,74);
const cw=[250,240,400,260], x0=440, rh=70;
const table=(y,head,data)=>{const W=cw.reduce((a,b)=>a+b);
  rect(x0,y,W,rh*(data.length+1)); line(x0,y+rh,x0+W,y+rh,{strokeWidth:2.4});
  let x=x0; cw.forEach((w,i)=>{if(i)line(x,y,x,y+rh*(data.length+1),{strokeWidth:1.8});
    text(head[i],x+w/2,y+48,40);
    data.forEach((r,j)=>text(r[i],x+w/2,y+rh*(j+1)+48,40));
    x+=w;});};
const yt=220, yb=760, amtX=x0+cw[0]+cw[1]+cw[2];
highlight(amtX-10,yb-10,cw[3]+20,rh*5+20);          // the dollars column: the one real change
table(yt,['id','order_id','payment_method','amount'],
  [['1','1','credit_card','1000'],['2','2','credit_card','2000'],['3','3','coupon','100'],['4','4','coupon','2500']]);
table(yb,['payment_id','order_id','payment_method','amount'],
  [['1','1','credit_card','10.0'],['2','2','credit_card','20.0'],['3','3','coupon','1.0'],['4','4','coupon','25.0']]);
text('raw_payments',x0-30,yt+190,48,'end'); text('stripe source',x0-30,yt+250,38,'end',GREY);
text('stg__payments',x0-30,yb+190,48,'end'); text('staging view',x0-30,yb+250,38,'end',GREY);
text('cents',amtX+cw[3]+40,yt+190,46,'start'); text('dollars',amtX+cw[3]+40,yb+190,46,'start');
// renames and the cast, in the gap between the tables
arrow([[x0+100,yt+rh*5+15],[x0+80,(yt+rh*5+yb)/2],[x0+100,yb-12]],{strokeWidth:2.6});
text('id as payment_id',x0+150,(yt+rh*5+yb)/2+15,42,'start');
arrow([[amtX+cw[3]/2,yt+rh*5+15],[amtX+cw[3]/2+25,(yt+rh*5+yb)/2],[amtX+cw[3]/2,yb-12]],{stroke:BLUE,strokeWidth:3});
text('amount / 100.0',amtX+cw[3]/2-40,(yt+rh*5+yb)/2+15,42,'end',BLUE);
signature();
