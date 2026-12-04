// size: 2000x1000
rect(200,100,1600,760); line(200,160,1800,160,{strokeWidth:2});
ell(240,130,22,22,{strokeWidth:2});ell(280,130,22,22,{strokeWidth:2});
line(560,160,560,800,{strokeWidth:2});
text('shop',380,225,46); ['README.md','app.py','data.csv'].forEach((n,i)=>text(n,230,300+i*75,42,'start'));
text('app.py',900,225,46);
line(560,560,1800,560,{strokeWidth:2});
text('TERMINAL',640,610,40,'start','#666');
text('sam@pc:~/projects/shop$ _',600,700,48,'start');
// status bar
line(200,800,1800,800,{strokeWidth:2});
highlight(205,805,360,50);
rect(210,808,340,44,{strokeWidth:2.4}); text('WSL: Ubuntu',380,843,38);
arrow([[360,960],[320,920],[330,880]],{stroke:BLUE});
text('bottom-left: the green box',700,950,50);
text('terminal is Ubuntu too',1500,730,46);
signature();
