// size: 2000x900
highlight(1435,150,130,150);
const parts=[['sam',190,'you'],['@',350,''],['MacBook-Pro',780,'your computer'],['~',1200,'your folder'],['%',1500,'ready']];
parts.forEach(([s,x,l])=>{text(s,x,260,100); if(l){arrow([[x,300],[x+10,350],[x,400]],{strokeWidth:2.6,stroke:(s==='%'?BLUE:INK)});text(l,x,470,50);}});
text('mac (zsh)',1780,250,52,'middle','#666');
line(150,580,1850,575,{strokeWidth:2,roughness:2.4});
text('sam@DESKTOP-4F2K:~$',700,720,84);
text('windows (bash) ends with $',700,810,48,'middle','#666');
signature();
