// size: 2000x1000
// a pushed branch becomes pull request #12
const fo={fill:'#fff',fillStyle:'solid'};
text('main',110,630,56,'start');
line(280,610,1000,606,{strokeWidth:3.2});
curve([[570,550],[640,420],[760,330],[900,320]],{strokeWidth:3.2});
line(900,320,1150,318,{strokeWidth:3.2});
[['init',330],['notes',570],['todo',810]].forEach(([c,x])=>{ell(x,608,130,120,fo);text(c,x,624,40);});
[['add list',950],['fix typo',1230]].forEach(([c,x])=>{ell(x,320,190,120,fo);text(c,x,336,40);});
text('add-list',1090,200,56);
text('(your branch)',980,440,42);
highlight(1560,160,390,300);
rect(1560,160,390,300,{});
text('pull request',1755,250,54);
text('#12',1755,330,72);
text('add-list into main',1755,410,40);
arrow([[1350,320],[1440,300],[1540,310]],{stroke:BLUE,strokeWidth:3.4});
text('gh pr create',1340,450,56);
text('git push first, then run it',1100,860,48);
signature();
