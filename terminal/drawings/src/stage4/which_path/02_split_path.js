// size: 2000x1000
text('$ echo $PATH',1000,100,60);
text('/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin',1000,220,58);
highlight(1070,265,420,80);
arrow([[1000,260],[960,310],[1000,380]],{stroke:BLUE,strokeWidth:3.2});
text("| tr ':' '\\n'",1280,320,54);
['/usr/local/bin','/usr/bin','/bin','/usr/sbin','/sbin'].forEach((s,i)=>text(s,740,490+i*90,58,'start'));
text('one folder',1350,580,46,'start'); text('per line',1350,640,46,'start');
curve([[1300,520],[1330,590],[1300,660]],{strokeWidth:2.4});
signature();
