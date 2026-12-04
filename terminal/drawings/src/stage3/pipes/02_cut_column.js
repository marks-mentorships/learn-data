// size: 2000x900
const cw=[190,200,200,200,160], hd=['order_id','customer','country','product','amount'];
const rows=[['1001','cust_11','Canada','webcam','70'],['1002','cust_07','Canada','monitor','138'],['1003','cust_12','Vietnam','webcam','48'],['1004','cust_12','Japan','monitor','33'],['1005','cust_09','Vietnam','monitor','85']];
text('orders.csv',470,90,54);
const x0=70,y0=150,rh=90;
highlight(x0+cw[0]+cw[1],y0-5,cw[2],rh*6+10);
rect(x0,y0,950,rh*6);
let x=x0; cw.forEach((w,i)=>{ if(i>0)line(x,y0,x,y0+rh*6,{strokeWidth:1.8,roughness:1}); x+=w;});
line(x0,y0+rh,x0+950,y0+rh,{strokeWidth:2.4,roughness:1});
[hd,...rows].forEach((r,j)=>{let xx=x0;r.forEach((c,i)=>{text(c,xx+cw[i]/2,y0+rh*j+60,34);xx+=cw[i];});});
text('$ cut -d, -f3 orders.csv',1560,150,56);
arrow([[1040,430],[1130,380],[1230,430]],{stroke:BLUE,strokeWidth:3.4});
rect(1250,200,600,520);
['country','Canada','Canada','Vietnam','Japan','Vietnam'].forEach((l,i)=>text(l,1290,290+i*80,50,'start'));
text('column 3 only',1550,790,52);
signature();
