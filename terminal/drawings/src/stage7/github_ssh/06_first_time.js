// size: 2000x900
// first connection: check the fingerprint, then type yes
rect(60,60,1880,420,{});
text("The authenticity of host 'github.com' can't be established.",100,140,46,'start');
text('ED25519 key fingerprint is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU.',100,230,40,'start');
text('Are you sure you want to continue connecting',100,340,46,'start');
text('(yes/no/[fingerprint])?',100,410,46,'start');
arrow([[560,560],[620,520],[780,500]],{strokeWidth:3});
text('compare with the fingerprint',560,610,50);
text('in github\'s docs',560,665,50);
arrow([[1290,610],[1180,520],[1120,440]],{strokeWidth:3});
highlight(1300,540,480,140);
rect(1320,550,440,120,{});
text('yes  + Enter',1540,630,60);
arrow([[1540,700],[1500,740],[1440,785]],{stroke:BLUE,strokeWidth:3});
text('asked only the first time',1330,840,48);
signature();
