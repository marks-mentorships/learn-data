// size: 2000x1100
const cx=[500,1000,1500], dig=['7','5','5'], lt=['rwx','r-x','r-x'], sm=['4+2+1','4+1','4+1'], who=['owner','group','others'];
highlight(340,100,320,500);
cx.forEach((x,i)=>{
  text(who[i],x,100,54); text(dig[i],x,260,150);
  arrow([[x,300],[x+25,340],[x,380]],{strokeWidth:2.6});
  text(lt[i],x,470,100); text(sm[i],x,580,64);
});
line(300,650,1700,645,{strokeWidth:2});
[['6','rw-'],['4','r--'],['4','r--']].forEach(([d,l],i)=>{text(d,cx[i]-130,780,100);text(l,cx[i]+60,780,90);});
text('644 = a normal text file',1000,900,56);
text('r = 4     w = 2     x = 1',1000,1000,56);
signature();
