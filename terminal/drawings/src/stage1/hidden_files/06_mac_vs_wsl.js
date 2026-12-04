// size: 2000x900
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
text('mac',480,100,76); text('windows (wsl)',1520,100,76);
const L=['.DS_Store','Cmd + Shift + .','open .'], R=['(none)','Explorer shows dotfiles','explorer.exe .'];
const lab=['extra file','show hidden','open folder'];
highlight(140,525,1720,120);
[170,350,530].forEach((y,i)=>{box(160,y,640,110,L[i],54);box(1200,y,640,110,R[i],i==1?46:54);text(lab[i],1000,y+68,42,'middle','#666');});
signature();
