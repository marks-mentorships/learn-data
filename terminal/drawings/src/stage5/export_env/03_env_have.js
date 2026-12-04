// size: 2000x900
text('Mac',1250,110,66); text('WSL',1700,110,66);
highlight(90,230,1860,100);
[['echo $HOME','/Users/sam','/home/sam'],['echo $USER','sam','sam'],['echo $SHELL','/bin/zsh','/bin/bash']].forEach(([c,a,b],i)=>{const y=300+i*140;
  text('$ '+c,120,y,60,'start');text(a,1250,y,60);text(b,1700,y,60);});
line(100,175,1900,172,{strokeWidth:2});
text('$ env',120,740,60,'start'); arrow([[360,725],[430,710],[500,725]],{strokeWidth:2.6}); text('prints every one',540,740,56,'start');
signature();
