// size: 2000x1100
// out: images/stage3/singular_test/singular_zero_rows_pass.png
// Reader gets: a singular test is a select that hunts for bad rows; over int_order_payments it finds none, so 0 rows means PASS.
text('a singular test passes on 0 rows',1000,100,80);
const fy=frame(300,160,1400,300,'editor','tests/assert_no_negative_payment_totals.sql');
lines(['select order_id, total_amount',"from {{ ref('int_order_payments') }}",'where total_amount < 0'],360,fy+70,42,58);
// the model the test reads
const tx=110,ty=640,c1=200,c2=280,rh=64;
text('int_order_payments',tx+(c1+c2)/2,ty-30,46);
const data=[['1','10.0'],['2','20.0'],['3','1.0'],['65','0.0']];
rect(tx,ty,c1+c2,rh*5); line(tx,ty+rh,tx+c1+c2,ty+rh,{strokeWidth:2.4}); line(tx+c1,ty,tx+c1,ty+rh*5,{strokeWidth:1.8});
text('order_id',tx+c1/2,ty+45,38); text('total_amount',tx+c1+c2/2,ty+45,38);
data.forEach(([a,b],i)=>{text(a,tx+c1/2,ty+rh*(i+1)+45,38);text(b,tx+c1+c2/2,ty+rh*(i+1)+45,38);});
text('... 99 rows',tx+(c1+c2)/2,ty+rh*5+60,38,'middle',GREY);
ell(tx+c1+c2/2,ty+rh*4+32,190,74,{stroke:BLUE,strokeWidth:3});
lines(['0 is allowed:','strict  <'],tx+c1+c2+40,ty+rh*4+20,38,48,'start',BLUE);
// the query runs, keeps only violations
arrow([[tx+c1+c2+30,ty+90],[800,ty+60],[1060,ty+90]],{strokeWidth:2.8});
text('keep rows where',790,ty-20,40); text('total_amount < 0',790,ty+30,40);
// the empty result
const rx=1100,rw=480;
highlight(1640,ty+90,280,140);                       // the verdict
rect(rx,ty,rw,rh*4); line(rx,ty+rh,rx+rw,ty+rh,{strokeWidth:2.4}); line(rx+200,ty,rx+200,ty+rh,{strokeWidth:1.8});
text('order_id',rx+100,ty+45,38); text('total_amount',rx+340,ty+45,38);
text('(no rows)',rx+rw/2,ty+rh*2+55,44,'middle',GREY);
text('0 rows',rx+rw/2,ty+rh*4+60,52);
text('PASS',1780,ty+185,80);
text('any row = FAIL',1780,ty+300,38,'middle',GREY);
signature();
