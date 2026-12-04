// size: 2000x1000
rect(80,110,1180,640); line(80,180,1260,180,{strokeWidth:2}); text('~/.zshrc',670,160,46);
text('ZSH_THEME="robbyrussell"',120,270,48,'start');
highlight(110,345,1100,100);
text('plugins=(git zsh-autosuggestions',120,400,40,'start');
text('zsh-syntax-highlighting)',120,455,40,'start');
text('source $ZSH/oh-my-zsh.sh',120,570,48,'start');
text('# your aliases go here',120,690,48,'start','#666');
// labels
arrow([[1290,250],[1380,230],[1450,260]]); text('prompt theme',1500,285,48,'start');
arrow([[1290,400],[1380,380],[1450,400]]); text('features, spaces only',1470,415,46,'start');
arrow([[1290,690],[1380,670],[1450,690]]); text('your stuff: bottom',1470,705,46,'start');
// source
text('$ source ~/.zshrc',1000,880,60);
arrow([[820,820],[700,780],[640,760]],{stroke:BLUE});
text('apply the change',1000,950,44);
signature();
