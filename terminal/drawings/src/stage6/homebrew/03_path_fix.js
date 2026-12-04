// size: 2000x1000
function row(y,dirs,hl){
  dirs.forEach((d,i)=>{const x=300+i*400; if(hl===i)highlight(x-10,y-10,390,110);
    rect(x,y,370,90,{strokeWidth:2.6}); text(d,x+185,y+60,38);});
}
text('before',40,240,52,'start'); text('after',40,670,52,'start');
row(170,['/usr/local/bin','/usr/bin','/bin','/usr/sbin']);
arrow([[300,300],[1000,335],[1700,300]],{strokeWidth:2});
text('searching for brew...',640,400,44);
text('zsh: command not found: brew',1400,400,44);
row(600,['/opt/homebrew/bin','/usr/local/bin','/usr/bin','/bin'],0);
arrow([[300,730],[560,765],[820,730]],{strokeWidth:2,stroke:BLUE});
text('found it first',560,830,46);
text('$ brew --version',1060,790,50,'start');
text('Homebrew 4.x.x',1060,860,44,'start','#666');
text('PATH = folders searched left to right',1000,960,42);
signature();
