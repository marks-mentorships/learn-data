// size: 2000x900
// github keeps the public half, your computer proves it holds the private half
function lock(x,y,s=1){ rect(x,y+30*s,80*s,60*s,{strokeWidth:2.6}); curve([[x+14*s,y+30*s],[x+14*s,y],[x+66*s,y],[x+66*s,y+30*s]],{strokeWidth:2.6}); }
text('your computer',380,100,54);
rect(80,140,600,520,{});
rect(150,300,460,200,{});
text('id_ed25519',380,395,58);
text('private half',380,460,44);
lock(340,190);
text('github',1560,100,80);
rect(1100,140,800,520,{});
text('SSH keys on this account',1500,215,48);
line(1120,240,1880,238,{strokeWidth:2});
highlight(1140,270,720,150);
rect(1140,280,720,130,{strokeWidth:2.6});
text('MacBook',1180,340,48,'start');
text('ssh-ed25519 AAAAC3NzaC1l...',1180,395,42,'start');
rect(1140,450,720,130,{strokeWidth:2.6});
text('Windows WSL',1180,510,48,'start');
text('ssh-ed25519 AAAAC3NzaC1l...',1180,565,42,'start');
arrow([[700,340],[880,270],[1080,330]],{strokeWidth:3.2});
text('"it is me"',890,225,50);
arrow([[1080,520],[890,590],[700,520]],{stroke:BLUE,strokeWidth:3.4});
text('it matches',890,650,50);
text('no password prompt',1000,790,56);
signature();
