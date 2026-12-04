// size: 2000x1000
// the new ssh key form
rect(80,60,1000,860,{});
text('Add new SSH key',580,150,62);
line(100,180,1060,178,{strokeWidth:2});
text('Title',120,260,46,'start');
rect(120,280,920,90,{strokeWidth:2.6});
text('MacBook',150,345,50,'start');
text('Key type',120,450,46,'start');
rect(120,470,920,90,{strokeWidth:2.6});
text('Authentication Key',150,535,50,'start');
text('Key',120,640,46,'start');
highlight(120,660,930,150);
rect(120,660,920,150,{strokeWidth:2.6});
text('ssh-ed25519 AAAAC3NzaC1l...',150,725,46,'start');
text('you@example.com',150,785,46,'start');
rect(120,840,340,70,{strokeWidth:2.8});
text('Add SSH key',290,892,46);
// notes
text('a label for this computer',1560,320,50);
text('MacBook or Windows WSL',1560,375,46);
arrow([[1480,420],[1300,400],[1090,330]],{strokeWidth:3});
text('paste the whole .pub line',1560,640,50);
text('Cmd + V (Mac)',1560,695,46);
text('Ctrl + V (Windows)',1560,745,46);
arrow([[1270,700],[1190,725],[1095,720]],{strokeWidth:3});
arrow([[1370,870],[900,900],[490,880]],{stroke:BLUE,strokeWidth:3.4});
text('last step',1500,880,50);
signature();
