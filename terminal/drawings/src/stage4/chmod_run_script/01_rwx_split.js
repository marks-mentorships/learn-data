// size: 2000x900
const x0=250,cw=150,y=250,ch=['-','r','w','-','r','-','-','r','-','-'];
text('r = read    w = write    x = run',1000,110,56);
highlight(x0+cw-15,y-15,3*cw-5,150);
ch.forEach((c,i)=>{rect(x0+i*cw,y,120,120);text(c,x0+i*cw+60,y+88,80);});
text('ignore',x0+60,y-45,46);
[[1,'owner (you)','read + write'],[4,'group','read only'],[7,'others','read only']].forEach(([s,a,b])=>{
  const lx=x0+s*cw, rx=lx+2*cw+120;
  curve([[lx,y+160],[(lx+rx)/2,y+180],[rx,y+160]],{strokeWidth:2.6});
  text(a,(lx+rx)/2,y+250,56); text(b,(lx+rx)/2,y+320,46);
});
ell(x0+3*cw+60,y+60,150,150,{stroke:BLUE,strokeWidth:3});
text('no x!',x0+3*cw+60,y-45,56,'middle',BLUE);
text('ls -l  shows  -rw-r--r--',1000,760,50);
signature();
