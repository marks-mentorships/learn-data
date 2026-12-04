// size: 2000x900
text('$ cut -d, -f3 orders.csv | head -3',1000,90,58);
text('orders.csv',410,215,50); text('cut -d, -f3',1075,215,50); text('head -3',1605,215,50);
highlight(1380,270,460,330);
rect(60,250,700,330); rect(860,250,430,330); rect(1390,250,430,330);
['order_id,customer,country,product,amount','1001,cust_11,Canada,webcam,70','1002,cust_07,Canada,monitor,138','1003,cust_12,Vietnam,webcam,48'].forEach((l,i)=>text(l,85,340+i*70,31,'start'));
['country','Canada','Canada','Vietnam'].forEach((l,i)=>text(l,890,340+i*70,40,'start'));
['country','Canada','Canada'].forEach((l,i)=>text(l,1420,340+i*70,40,'start'));
text('|',810,450,150); text('|',1340,450,150);
arrow([[800,700],[1000,770],[1320,700]],{stroke:BLUE,strokeWidth:3.4});
text('output becomes input',1060,840,50,'middle',BLUE);
signature();
