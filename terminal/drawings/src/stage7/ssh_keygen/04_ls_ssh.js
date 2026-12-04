// size: 2000x950
// look at ~/.ssh: show the .pub, never the private file
rect(60,90,1060,720,{});
text('$ ls ~/.ssh',100,185,54,'start');
text('id_ed25519   id_ed25519.pub',140,260,50,'start');
text('$ cat ~/.ssh/id_ed25519.pub',100,400,54,'start');
highlight(100,455,980,170);
text('ssh-ed25519 AAAAC3NzaC1l...',140,540,50,'start');
text('you@example.com',140,605,50,'start');
text('one long line: safe to show',590,765,52);
arrow([[590,710],[590,675],[590,645]],{stroke:BLUE,strokeWidth:3});
// private
function lock(x,y,s=1){ rect(x,y+30*s,80*s,60*s,{strokeWidth:2.6}); curve([[x+14*s,y+30*s],[x+14*s,y],[x+66*s,y],[x+66*s,y+30*s]],{strokeWidth:2.6}); }
rect(1250,180,660,330,{});
lock(1520,95);
text('id_ed25519',1580,270,62);
text('-----BEGIN OPENSSH',1580,360,42);
text('PRIVATE KEY----- ...',1580,420,42);
line(1270,200,1890,490,{strokeWidth:4});
line(1890,200,1270,490,{strokeWidth:4});
text('never cat this one',1580,620,56);
text('not in chat, email,',1580,700,46);
text('or screenshots',1580,755,46);
signature();
