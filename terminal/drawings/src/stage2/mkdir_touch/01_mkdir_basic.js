// size: 2000x800
const folder=(x,y,w,h)=>{rect(x,y,w*0.38,46);rect(x,y+34,w,h-34);};
text('your terminal',480,110,56);
rect(130,150,700,470);
text('$ mkdir projects',170,260,58,'start');
text('$ ls',170,370,58,'start');
text('projects',170,480,58,'start');
text('the folder you are in',1480,110,56);
rect(1130,150,700,470,{roughness:1.2});
highlight(1230,260,260,230);
folder(1250,280,230,170);
text('projects',1365,540,54);
arrow([[880,330],[1000,280],[1110,330]],{stroke:BLUE,strokeWidth:3.4});
text('new',995,250,50,'middle',BLUE);
signature();
