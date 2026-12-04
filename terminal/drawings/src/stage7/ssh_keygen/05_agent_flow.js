// size: 2000x900
// ssh-agent remembers the unlocked key
person(230,830,{pose:'point',mood:'happy',look:1,s:0.62,to:[500,420]});
text('passphrase',330,230,54);
text('typed once',330,290,46);
highlight(640,260,520,380);
rect(660,270,500,360,{});
text('ssh-agent',910,350,62);
line(680,380,1140,378,{strokeWidth:2});
rect(740,430,340,130,{});
text('id_ed25519',910,510,48);
text('unlocked',910,600,42);
arrow([[520,300],[580,300],[640,330]],{strokeWidth:3});
text('github',1700,290,76);
rect(1500,330,400,250,{});
text('git push',1700,430,56);
text('git pull',1700,510,56);
arrow([[1170,450],[1330,380],[1480,440]],{stroke:BLUE,strokeWidth:3.4});
text('no retyping',1320,330,50);
text('it matters only if you set a passphrase',1000,780,52);
signature();
