// size: 2000x1350
// out: images/stage1/dbt_install/tables_and_views.png
// Reader gets: dbt builds both tables and views, and they sit side by side under one schema.
rect(80,50,1150,1240,{strokeWidth:2.6});
const sz=46,lh=88,x0=140;let y=140;
// schema icon: little cluster of dots
[[0,-10],[22,-22],[22,2],[44,-10],[10,10]].forEach(([dx,dy])=>ell(x0+dx,y-14+dy,12,12,{fill:INK,fillStyle:'solid',strokeWidth:1}));
text('DBT_WINNIE',x0+80,y,52,'start');
const tableIcon=(x,yy)=>{rect(x,yy-36,46,36,{strokeWidth:2});line(x,yy-24,x+46,yy-24,{strokeWidth:1.6});line(x+16,yy-36,x+16,yy,{strokeWidth:1.6});};
const viewIcon=(x,yy)=>{tableIcon(x,yy);ell(x+46,yy-4,20,20,{fill:'#fff',fillStyle:'solid',strokeWidth:1.8});line(x+53,yy+3,x+61,yy+11,{strokeWidth:2});};
const group=(name,items,icon,label)=>{
  y+=lh; highlight(x0+30,y-48,name.length*30+80,66);
  text('▾',x0+50,y-4,34);text(name,x0+80,y,50,'start');
  const y1=y+lh-50;
  items.forEach(n=>{y+=lh;icon(x0+100,y-4);text(n,x0+190,y,sz,'start');});
  const y2=y+10;
  const ym=(y1+y2)/2,o={strokeWidth:2.6};
  line(1270,y1,1295,y1+14,o);line(1295,y1+14,1295,ym-14,o);line(1295,ym-14,1322,ym,o);
  line(1322,ym,1295,ym+14,o);line(1295,ym+14,1295,y2-14,o);line(1295,y2-14,1270,y2,o);
  text(label,1350,(y1+y2)/2+14,42,'start',GREY);
};
group('Tables',['CUSTOMER_STATUS_HISTORIES','DBT_METRICS_DEFAULT_CALENDAR'],tableIcon,'materialized: table');
group('Views',['CUSTOMERS','ORDERS','STG_CUSTOMERS','STG_LOCATIONS','STG_ORDERS','STG_ORDER_ITEMS','STG_PRODUCTS','STG_SUPPLIES'],viewIcon,'materialized: view');
text('one schema, both kinds',1610,140,50);
arrow([[1330,125],[960,95],[540,115]],{stroke:BLUE,strokeWidth:3});
signature();
