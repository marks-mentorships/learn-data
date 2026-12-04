// size: 2000x1050
// three ways to get the .pub line onto the clipboard
function row(y,label,cmd,hl){
  text(label,60,y+70,56,'start');
  rect(330,y,420,110,{});text('id_ed25519.pub',540,y+72,42);
  
  rect(1520,y,360,110,{});text('clipboard',1700,y+72,52);
  text(cmd,1130,y+10,46);
  arrow([[780,y+75],[1130,y+105],[1490,y+60]],{strokeWidth:3});
}
row(130,'mac','pbcopy < ~/.ssh/id_ed25519.pub',true);
row(430,'wsl','clip.exe < ~/.ssh/id_ed25519.pub',false);
// wsl alt: print then select
text('or wsl:',60,780,56,'start');
rect(330,710,600,110,{});text('$ cat ~/.ssh/id_ed25519.pub',630,782,40);
arrow([[960,765],[1040,800],[1100,765]],{strokeWidth:3});
highlight(1130,700,770,140);
rect(1140,700,740,140,{});
text('ssh-ed25519 AAAAC3NzaC1l...',1510,770,44);
text('select the whole line, then copy',1510,915,50);
text('(no spaces or line breaks)',1400,975,44);
signature();
