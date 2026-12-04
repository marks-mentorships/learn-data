// size: 2000x1100
function file(x,y,w,h,title){rect(x,y,w,h);line(x,y+70,x+w,y+70,{strokeWidth:2});text(title,x+w/2,y+52,46);}
// my file
file(80,100,560,260,'~/.zshrc');
text("alias ll='ls -la'",110,215,40,'start'); text('export EDITOR=nano',110,285,40,'start');
// backup
file(840,100,560,260,'~/.zshrc.bak');
text("alias ll='ls -la'",870,215,40,'start'); text('export EDITOR=nano',870,285,40,'start');
arrow([[650,190],[740,160],[830,190]],{stroke:BLUE}); text('cp',740,130,52);
text('1. back up first',740,420,46);
// installer overwrites
arrow([[360,380],[330,520],[420,640]]);
text('2. installer',250,500,44,'end'); text('replaces it',250,550,44,'end');
// new file
highlight(960,895,600,120);
file(480,600,1100,440,'new ~/.zshrc');
text('ZSH_THEME="robbyrussell"',520,740,40,'start');
text('plugins=(git)',520,800,40,'start');
text('source $ZSH/oh-my-zsh.sh',520,860,40,'start');
text("alias ll='ls -la'",980,945,40,'start'); text('export EDITOR=nano',980,1000,40,'start');
arrow([[1300,375],[1750,520],[1760,800],[1610,935]]);
text('3. copy your lines',1330,480,46);
text('to the bottom',1330,530,46);
signature();
