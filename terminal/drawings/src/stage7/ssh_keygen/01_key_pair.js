// size: 2000x950
// key pair: private stays home, public copy goes to github
function lock(x,y,s=1){ rect(x,y+30*s,80*s,60*s,{strokeWidth:2.6}); curve([[x+14*s,y+30*s],[x+14*s,y],[x+66*s,y],[x+66*s,y+30*s]],{strokeWidth:2.6}); }
text('your computer',490,115,54);
rect(80,150,720,720,{});
highlight(150,205,580,250);
rect(160,215,560,230,{});
text('id_ed25519',440,320,64);
text('private key',440,400,48);
lock(630,170);
rect(160,580,560,230,{});
text('id_ed25519.pub',440,685,56);
text('public key',440,765,48);
// github side
text('github',1600,215,86);
rect(1300,260,600,500,{});
rect(1380,420,440,200,{});
text('id_ed25519.pub',1600,505,50);
text('your copy',1600,575,44);
lock(1560,300);
// public goes up
arrow([[760,700],[1050,800],[1290,600]],{stroke:BLUE,strokeWidth:3.4});
text('copy goes to github',1100,905,50);
// private never leaves
curve([[760,300],[920,260],[1030,310]],{strokeWidth:3});
line(1050,280,1110,340,{strokeWidth:5}); line(1110,280,1050,340,{strokeWidth:5});
text('never',930,215,54);
signature();
