// size: 2000x900
const n=['/usr/local/bin','/usr/bin','/bin','/usr/sbin','/sbin'], st=['no ls','no ls','ls','not checked','not checked'];
const x0=120,bw=320,g=40,y=330;
text('$ ls',200,130,80);
arrow([[270,170],[320,250],[x0+bw/2,y-20]],{strokeWidth:3});
highlight(x0+2*(bw+g)-15,y-15,bw+30,200);
n.forEach((s,i)=>{const x=x0+i*(bw+g);rect(x,y,bw,170);text(s,x+bw/2,y+70,40);text(st[i],x+bw/2,y+135,i<3?46:38);});
ell(x0+2*(bw+g)+bw/2,y+122,120,70,{stroke:BLUE,strokeWidth:3.2});
for(let i=0;i<2;i++){const a=x0+i*(bw+g)+bw/2,b=x0+(i+1)*(bw+g)+bw/2;arrow([[a+60,y-15],[(a+b)/2,y-75],[b-60,y-15]],{strokeWidth:2.6});}
text('left to right',x0+1.5*(bw+g)+bw/2+30,y-110,46);
text('first one found wins. search stops.',1000,670,60);
text('$ which ls',700,800,56); text('/bin/ls',1150,800,56);
arrow([[880,790],[950,775],[1010,790]],{strokeWidth:2.4});
signature();
