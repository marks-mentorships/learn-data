// size: 2000x900
// out: images/stage0/cloud_data_warehouses/data_warehouse_concept.png
// Reader gets: data lands in the warehouse, gets analyzed there, then is shared out to other analytics and ML tools.
const y=330;
// 1. land data: a house with a cylinder inside and data dots flying in
highlight(150,140,420,400);
line(180,520,180,300);line(180,300,370,170);line(370,170,540,300);line(540,300,540,520);line(170,520,550,520);
cyl(220,330,120,170);
[[380,300],[420,330],[460,300],[400,380],[450,400],[490,350],[420,440],[480,460]].forEach(([x,yy])=>rect(x,yy,22,22,{strokeWidth:2}));
lines(['land data in','the warehouse'],360,620,46,58,'middle');
// arrow 1
arrow([[600,y],[760,y-15],[880,y]],{strokeWidth:2.6});
// 2. analyze there: magnifying glass over data
ell(1000,y,200,200);ell(1000,y,140,140,{strokeWidth:2});
line(1070,y+70,1150,y+150,{strokeWidth:6});
[[1080,y-120],[1120,y-90],[1150,y-130],[1110,y-50]].forEach(([x,yy])=>rect(x,yy,22,22,{strokeWidth:2}));
line(960,y-10,1040,y-10,{strokeWidth:2});line(960,y+15,1020,y+15,{strokeWidth:2});
text('analyze there',1000,620,46);
// arrow 2
arrow([[1190,y],[1330,y-15],[1450,y]],{strokeWidth:2.6});
// 3. share and save: a database with waves flowing out
cyl(1500,y-140,180,280);
[0,1,2].forEach(i=>curve([[1700,y-60+i*55],[1740,y-80+i*55],[1780,y-50+i*55],[1820,y-80+i*55],[1860,y-60+i*55]],{strokeWidth:2.6}));
lines(['share and save data','for other analytics','and ML services'],1640,620,46,58,'middle');
signature();
