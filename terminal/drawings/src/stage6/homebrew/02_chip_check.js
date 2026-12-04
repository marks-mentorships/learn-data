// size: 2000x900
text('$ uname -m',1000,120,64);
// two branches
arrow([[900,160],[700,210],[480,290]],{stroke:BLUE});
arrow([[1100,160],[1300,210],[1520,290]]);
// left
highlight(220,310,520,110);
rect(240,320,480,90); text('arm64',480,390,64);
text('apple chip (M1, M2, M3...)',480,490,46);
arrow([[480,520],[470,580],[480,640]]);
rect(190,650,580,100,{strokeWidth:2.6}); text('/opt/homebrew',480,725,60);
text('not on PATH yet',480,820,48);
// right
rect(1260,320,480,90); text('x86_64',1500,390,64);
text('intel chip',1500,490,46);
arrow([[1500,520],[1510,580],[1500,640]]);
rect(1210,650,580,100,{strokeWidth:2.6}); text('/usr/local',1500,725,60);
text('already works',1500,820,48);
signature();
