// size: 2000x1000
text('curl -LsSf https://astral.sh/uv/install.sh | sh',1000,110,64);
function box(x,y,w,s){rect(x,y,w,150,{strokeWidth:2.6}); text(s,x+w/2,y+95,52);}
box(60,330,300,'astral.sh'); box(520,330,260,'curl'); box(940,330,300,'script');
highlight(1290,300,130,210);
text('|',1355,470,150);
box(1500,330,260,'sh');
arrow([[370,410],[440,380],[510,410]]); arrow([[790,410],[860,380],[930,410]]); arrow([[1250,410],[1380,350],[1490,410]],{strokeWidth:2});
text('downloads',650,300,42); text('text, not run yet',1090,300,40);
text('the pipe feeds it',1355,580,44);
arrow([[1630,500],[1640,560],[1630,620]]);
rect(1480,640,300,110,{strokeWidth:2.4}); text('runs it',1630,715,52);
arrow([[210,500],[240,600],[300,680]],{stroke:BLUE}); text('official site only',320,740,50,'start');
text('never from a random post or chat',320,810,44,'start');
signature();
