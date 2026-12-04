// size: 2000x1000
line(1000,60,1000,900,{strokeWidth:2.4});
text('$ script.sh',500,130,70); highlight(1280,70,440,85); text('$ ./script.sh',1500,130,70);
arrow([[500,170],[470,230],[500,290]],{strokeWidth:2.6});
['/usr/bin','/bin','/usr/sbin'].forEach((n,i)=>{const x=70+i*300;rect(x,330,260,90);text(n,x+130,395,46);text('no script.sh',x+130,480,38);});
text('searches PATH only',500,590,50);
text('zsh: command not found: script.sh',500,720,44);
arrow([[1500,170],[1530,230],[1500,290]],{stroke:BLUE,strokeWidth:3});
rect(1200,330,600,300);text('this folder',1500,390,52);
rect(1330,450,340,110,{strokeWidth:2.6});text('script.sh',1500,520,52);
text('Script is running...',1500,720,50);
signature();
