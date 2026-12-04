// size: 2000x950
const row=(x,y,u,p,c)=>{text(u,x+30,y,40,'start');text(p,x+300,y,40,'end');text('...',x+340,y,40,'start');text(c,x+430,y,40,'start');};
text('ps aux',390,150,60); text('only lines with sleep',1610,200,50);
rect(40,190,700,350);
highlight(1275,300,670,70);
rect(1260,270,700,180);
row(40,250,'root','1','launchd');row(40,330,'sam','4210','-zsh');row(40,410,'sam','5120','sleep 300');row(40,490,'sam','5133','grep sleep');
row(1260,330,'sam','5120','sleep 300');row(1260,410,'sam','5133','grep sleep');
ell(1000,360,300,150); text('grep sleep',1000,375,46);
arrow([[750,360],[800,345],[845,360]],{strokeWidth:2.6}); arrow([[1155,360],[1200,345],[1250,360]],{strokeWidth:2.6});
ell(1520,318,115,64,{stroke:BLUE,strokeWidth:3.2});
text('grep finds itself: ignore',1610,540,46); arrow([[1700,500],[1730,470],[1715,455]],{strokeWidth:2.4});
text('$ pgrep sleep',700,800,60); arrow([[960,790],[1020,775],[1080,790]],{strokeWidth:2.6}); text('5120',1220,800,64);
signature();
