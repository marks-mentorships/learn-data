// size: 2000x1000
text('the window = terminal app',1000,100,56);
[['Terminal.app',100],['iTerm2',740],['Warp',1380]].forEach(([n,x])=>{
  rect(x,160,520,340); line(x,225,x+520,225,{strokeWidth:2});
  ell(x+40,192,22,22,{strokeWidth:2});ell(x+80,192,22,22,{strokeWidth:2});
  text(n,x+300,205,40);
  text('sam@mac ~ %',x+40,370,46,'start');
  arrow([[1000,760],[x<600?600:x>1000?1500:1000,640],[x+260,520]],{strokeWidth:2.4});
});
highlight(840,770,320,130);
rect(850,780,300,110,{strokeWidth:2.6}); text('zsh',1000,860,70);
text('the same shell runs inside',1000,960,48);
signature();
