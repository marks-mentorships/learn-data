// size: 2000x900
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
highlight(140,355,1720,120);
text('mac',480,100,76); text('windows (wsl)',1520,100,76);
const rows=[170,350,530];
const L=['Terminal','zsh','sam@MacBook-Pro ~ %'], R=['Windows Terminal','bash (Ubuntu)','sam@DESKTOP-4F2K:~$'];
const lab=['app','shell','prompt'];
rows.forEach((y,i)=>{box(160,y,640,110,L[i],i==2?44:56);box(1200,y,640,110,R[i],i==2?44:56);text(lab[i],1000,y+75,46,'middle','#666');});
arrow([[480,740],[1000,810],[1520,740]],{strokeWidth:3,stroke:BLUE});
text('same commands',1000,860,56);
signature();
