// size: 2000x1250
// out: images/stage0/etl_vs_elt/elt_vs_etl.png
// Reader gets: ETL transforms before loading; ELT loads raw data first and dbt transforms it inside the warehouse.
const bw=330,bh=120;
const box=(x,y,label,o,w=bw)=>{rect(x,y,w,bh,o);text(label,x+w/2,y+bh/2+16,44);};
// ---- top: ETL ----
text('ETL',90,130,80,'start');
const ty=200;
box(90,ty,'data sources');
text('extract',590,ty+40,42);
arrow([[450,ty+70],[590,ty+62],[710,ty+70]],{strokeWidth:2.6});
box(730,ty,'transform',{strokeLineDash:[14,12],strokeWidth:2.6});
text('load',1230,ty+40,42);
arrow([[1090,ty+70],[1230,ty+62],[1350,ty+70]],{strokeWidth:2.6});
box(1370,ty,'data warehouse',{},400);
line(60,430,1940,425,{strokeWidth:1.8,stroke:GREY});
// ---- bottom: ELT with dbt ----
text('ELT with dbt',90,540,80,'start');
const by=740;
box(60,by,'data sources');
arrow([[400,by+60],[430,by+55],[470,by+60]],{strokeWidth:2.4});
box(480,by,'data ingestion',{},350);
text('extract & load',490,by+bh+80,44,'middle',GREY);
arrow([[840,by+60],[870,by+55],[915,by+60]],{strokeWidth:2.4});
// warehouse group
rect(930,640,980,290,{strokeLineDash:[14,12],strokeWidth:2.4});
text('data warehouse',1410,700,44);
text('transform',1410,610,44,'middle',GREY);
box(970,by,'raw data',{},300);
box(1450,by,'transformed data',{},420);
// dbt underneath
highlight(1290,1010,240,100);
rect(1300,1010,220,90,{strokeWidth:3});
text('dbt',1410,1072,56);
arrow([[1120,by+bh+10],[1170,1020],[1290,1055]],{strokeWidth:2.4});
arrow([[1530,1055],[1650,1020],[1680,by+bh+10]],{strokeWidth:2.4});
signature();
