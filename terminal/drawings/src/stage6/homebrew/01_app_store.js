// size: 2000x900
// phone
rect(140,150,280,560);
line(140,230,420,230,{strokeWidth:2}); text('app store',280,205,42);
for(let i=0;i<3;i++){const y=270+i*130; rect(180,y,200,90,{strokeWidth:2}); text('get',280,y+62,46);}
text('your phone',280,790,50);
arrow([[430,500],[500,540],[580,500]]); text('tap',505,590,44);
rect(600,420,200,150,{strokeWidth:2.6}); text('app',700,515,54);
// divider
curve([[900,120],[915,400],[895,800]],{strokeWidth:2,roughness:2});
text('same idea',900,95,48);
// terminal
highlight(1030,265,640,100);
rect(1000,150,800,360); line(1000,210,1800,210,{strokeWidth:2});
ell(1040,180,22,22,{strokeWidth:2});ell(1080,180,22,22,{strokeWidth:2});
text('$ brew install tree',1040,335,58,'start');
text('==> Installing tree',1040,440,44,'start','#666');
text('the terminal',1400,640,50);
arrow([[1500,530],[1560,570],[1590,640]]);
rect(1580,670,200,110,{strokeWidth:2.6}); text('tree',1680,745,54);
text('one command',1280,780,44);
signature();
