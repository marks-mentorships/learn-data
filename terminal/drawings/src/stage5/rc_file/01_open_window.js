// size: 2000x900
const xs=[60,560,1060,1560], t=['new window','shell starts','reads rc file','prompt $'];
highlight(xs[2]-15,235,410,190);
t.forEach((s,i)=>{rect(xs[i],250,380,160);text(s,xs[i]+190,345,50);});
for(let i=0;i<3;i++){arrow([[xs[i]+395,330],[xs[i]+440,310],[xs[i]+495,330]],{strokeWidth:3});}
arrow([[1250,430],[1280,470],[1250,510]],{stroke:BLUE,strokeWidth:3.2});
rect(1010,520,480,200);
text('# my settings',1040,590,44,'start'); text('# hello from me',1040,650,44,'start'); text('...',1040,705,44,'start');
text('~/.zshrc  (Mac)    ~/.bashrc  (WSL)',1250,800,48);
text('runs every line',1520,640,48,'start');
signature();
