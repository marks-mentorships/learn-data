// size: 2000x1000
text('terminal',460,110,56); text('VS Code',1440,110,56);
rect(80,150,760,500); line(80,210,840,210,{strokeWidth:2});
ell(120,180,22,22,{strokeWidth:2});ell(160,180,22,22,{strokeWidth:2});
text('$ cd ~/projects/shop',120,310,48,'start');
highlight(105,365,300,100);
text('$ code .',120,440,60,'start');
text('"." = this folder',460,760,50);
arrow([[870,420],[960,380],[1040,420]],{stroke:BLUE});
// vs code window
rect(1060,150,860,700); line(1060,210,1920,210,{strokeWidth:2});
ell(1100,180,22,22,{strokeWidth:2});ell(1140,180,22,22,{strokeWidth:2});
line(1390,210,1390,850,{strokeWidth:2});
text('shop',1225,275,46);
['README.md','app.py','data.csv'].forEach((n,i)=>text(n,1090,360+i*80,44,'start'));
text('your files',1655,520,48);
signature();
