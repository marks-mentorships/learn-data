// size: 2000x850
text('~/.oh-my-zsh/custom/plugins',70,120,52,'start');
line(110,160,110,520,{strokeWidth:2.6});
['example','zsh-autosuggestions','zsh-syntax-highlighting'].forEach((n,i)=>{const y=230+i*130;
  line(110,y-12,170,y-12,{strokeWidth:2.6}); rect(190,y-60,600,90,{strokeWidth:2.4}); text(n,490,y+5,46);});
text('git clone puts them here',440,680,46);
// plugin list
highlight(1000,235,860,100);
text('plugins=(git zsh-autosuggestions',1000,300,40,'start');
text('zsh-syntax-highlighting)',1000,355,40,'start');
arrow([[800,360],[900,330],[990,310]],{stroke:BLUE});
text('names must match',1400,170,48);
text('plugins=(git, zsh-autosuggestions)',1000,590,42,'start');
line(990,570,1790,560,{strokeWidth:3,roughness:2});
text('no commas',1400,660,46);
text('spaces only',1400,730,46);
signature();
