// size: 2000x1000
text('ubuntu terminal',420,110,54); text('windows file explorer',1400,110,54);
rect(80,150,700,380); line(80,210,780,210,{strokeWidth:2});
ell(120,180,22,22,{strokeWidth:2});ell(160,180,22,22,{strokeWidth:2});
text('~/projects $',120,320,46,'start');
highlight(105,365,470,100);
text('explorer.exe .',120,440,56,'start');
arrow([[800,400],[900,350],[1000,380]],{stroke:BLUE});
rect(1020,150,900,640); line(1020,210,1920,210,{strokeWidth:2});
rect(1050,240,840,80,{strokeWidth:2.2}); text('\\\\wsl$\\Ubuntu\\home\\sam\\projects',1070,297,40,'start');
['shop','notes','report.txt'].forEach((n,i)=>text(n,1090,420+i*90,50,'start'));
text('windows window, ubuntu files',1470,880,48);
text('the .exe is on purpose',430,640,46);
text('(a windows program)',430,705,44);
text('"." = this folder',430,780,46);
signature();
