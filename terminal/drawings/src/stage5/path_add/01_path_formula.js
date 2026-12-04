// size: 2000x1000
text('export PATH="',60,200,56,'start');
highlight(445,130,570,100); rect(460,140,540,90); text('$HOME/tl-bin',730,205,56);
rect(1020,140,120,90); text(':',1080,205,60);
rect(1160,140,360,90); text('$PATH',1340,205,56);
text('"',1545,200,56,'start');
text('my folder',730,330,50); text('colon',1080,400,50); text('old list',1340,330,50);
arrow([[730,290],[730,265],[730,245]],{strokeWidth:2.4}); arrow([[1080,360],[1080,310],[1080,245]],{strokeWidth:2.4}); arrow([[1340,290],[1340,265],[1340,245]],{strokeWidth:2.4});
arrow([[730,375],[690,500],[420,590]],{stroke:BLUE,strokeWidth:3.4});
const n=['$HOME/tl-bin','/usr/local/bin','/usr/bin','/bin'];
n.forEach((s,i)=>{rect(100+i*450,600,400,110,i==0?{strokeWidth:3.6}:{});text(s,300+i*450,670,48);});
text('searched first',300,790,50);
text('new PATH',1000,520,54);
signature();
