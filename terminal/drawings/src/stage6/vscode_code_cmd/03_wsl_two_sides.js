// size: 2000x1000
rect(80,100,780,720,{strokeWidth:2.6}); text('windows',470,175,58);
rect(1140,100,780,720,{strokeWidth:2.6}); text('ubuntu (WSL)',1530,175,58);
highlight(220,300,500,200);
rect(240,310,460,180); text('VS Code',470,420,64);
text('installed here',470,580,48);
rect(1260,300,540,190); text('~/projects/shop',1530,380,46); text('app.py  data.csv',1530,445,40);
text('your files live here',1530,580,48);
rect(1260,640,540,110,{strokeWidth:2}); text('VS Code',1530,715,48);
line(1250,630,1810,760,{strokeWidth:5}); line(1810,630,1250,760,{strokeWidth:5});
text('do not install here',1530,800,44);
// bridge
arrow([[880,360],[1000,300],[1120,360]],{stroke:BLUE}); arrow([[1120,430],[1000,490],[880,430]]);
text('WSL extension',1000,260,38);
text('edit, save, run',1000,560,36);
text('code .',1000,930,60);
text('(typed in the ubuntu terminal)',1000,980,40);
signature();
