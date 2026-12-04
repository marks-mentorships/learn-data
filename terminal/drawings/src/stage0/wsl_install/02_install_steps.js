// size: 2000x900
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
const xs=[50,510,970,1430];
text('1',xs[0]+20,150,64);text('2',xs[1]+20,150,64);text('3',xs[2]+20,150,64);text('4',xs[3]+20,150,64);
// 1 powershell as admin
rect(xs[0],190,380,250,{strokeWidth:3.4});
text('PowerShell',xs[0]+190,250,44); text('(administrator)',xs[0]+190,300,38,'middle','#666');
text('PS C:\\>',xs[0]+30,390,44,'start');
// 2 wsl --install
highlight(xs[1]-10,180,400,270);
rect(xs[1],190,380,250,{strokeWidth:3.4});
text('wsl --install',xs[1]+190,290,54);
text('wait...',xs[1]+190,380,44,'middle','#666');
// 3 restart
rect(xs[2],190,380,250,{strokeWidth:3.4});
text('restart',xs[2]+190,310,64);
text('the computer',xs[2]+190,380,44,'middle','#666');
// 4 ubuntu asks
rect(xs[3],190,380,250,{strokeWidth:3.4});
text('Ubuntu asks:',xs[3]+25,260,40,'start'); text('username',xs[3]+25,330,40,'start'); text('password',xs[3]+25,390,40,'start');
[0,1,2].forEach(i=>arrow([[xs[i]+390,315],[xs[i]+425,300],[xs[i]+460,315]],{strokeWidth:3}));
arrow([[1620,480],[1610,540],[1620,600]],{strokeWidth:3,stroke:BLUE});
text('sam@DESKTOP-4F2K:~$',1620,700,56);
text('you are in bash',1620,780,46,'middle','#666');
text('only once',560,560,56); text('to install',560,620,50,'middle','#666');
arrow([[640,500],[640,470],[640,455]],{strokeWidth:2.6});
signature();
