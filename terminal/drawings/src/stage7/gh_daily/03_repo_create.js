// size: 2000x900
// gh repo create: local folder -> github
rect(60,160,620,430,{});
text('my-notes/',370,235,56);
text('on your computer',370,640,44);
[['1',230],['2',510]].forEach(([c,x])=>{ell(x,400,150,150,{});text(c,x,418,52);});
line(305,400,435,400,{strokeWidth:3});
text('2 commits',370,540,46);
highlight(740,260,520,240);
text('gh repo create',1000,330,58);
text('--private',1000,400,50);
text('--source=. --push',1000,470,50);
arrow([[760,560],[1000,610],[1290,540]],{stroke:BLUE,strokeWidth:3.4});
rect(1330,160,610,430,{});
text('your-name/my-notes',1635,235,52);
text('on github.com',1635,640,44);
[['1',1500],['2',1770]].forEach(([c,x])=>{ell(x,400,150,150,{});text(c,x,418,52);});
line(1575,400,1695,400,{strokeWidth:3});
text('private',1635,540,46);
signature();
