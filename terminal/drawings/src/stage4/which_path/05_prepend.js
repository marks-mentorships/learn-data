// size: 2000x1100
const xs=i=>115+i*360;
text('export PATH="/home/sam/tools:$PATH"',1000,100,58);
text('before',xs(0)+165,320,56);
['/usr/local/bin','/usr/bin','/bin','...'].forEach((s,i)=>{rect(xs(i+1),260,330,90);text(s,xs(i+1)+165,320,40);});
arrow([[1000,380],[1040,430],[1000,490]],{strokeWidth:2.6});
highlight(xs(0)-15,495,360,120);
['/home/sam/tools','/usr/local/bin','/usr/bin','/bin','...'].forEach((s,i)=>{rect(xs(i),510,330,90,i==0?{stroke:BLUE,strokeWidth:3.6}:{});text(s,xs(i)+165,570,i==0?36:40);});
text('searched first',xs(0)+165,665,46);
line(100,740,1900,735,{strokeWidth:2});
text('forgot :$PATH',1000,810,54);
text('export PATH="/home/sam/tools"',500,910,50);
rect(xs(0),960,330,90);text('/home/sam/tools',xs(0)+165,1020,36);
arrow([[xs(0)+350,1005],[xs(0)+420,990],[xs(0)+520,1005]],{strokeWidth:2.6});
text('$ ls',xs(0)+620,1020,56,'start'); text('command not found: ls',xs(0)+800,1020,56,'start');
signature();
