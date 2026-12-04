// size: 2000x1000
person(280,900,{pose:'point',look:1,mood:'happy',s:0.95,to:[760,430]});
highlight(740,350,690,100);
rect(720,170,1160,520); line(720,230,1880,230,{strokeWidth:2});
ell(760,200,22,22,{strokeWidth:2});ell(800,200,22,22,{strokeWidth:2});
text('$ sudo apt install tree',760,330,50,'start');
text('[sudo] password for sam:',760,430,50,'start');
// hidden typing
text('_',1380,430,50,'start');
text('nothing shows while you type',1300,560,50);
arrow([[1430,500],[1400,470],[1385,450]],{stroke:BLUE});
text('that is normal',1300,630,44);
text('run one command as admin',1300,800,50);
signature();
