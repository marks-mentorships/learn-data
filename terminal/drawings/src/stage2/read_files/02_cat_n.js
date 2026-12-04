// size: 2000x800
const L=['Roses are red,','Terminals are black,','Type a few commands,','And never look back.'];
text('poem.txt',400,110,56); rect(100,150,620,440);
L.forEach((l,i)=>text(l,140,280+i*95,52,'start'));
text('$ cat -n poem.txt',1000,110,52);
arrow([[760,370],[860,330],[960,370]],{strokeWidth:3.2});
rect(1000,150,860,440);
highlight(1030,200,90,370);
L.forEach((l,i)=>{text(String(i+1),1110,280+i*95,52,'end');text(l,1150,280+i*95,52,'start');});
text('line numbers',1075,660,50,'middle',BLUE);
arrow([[1075,620],[1070,600],[1075,585]],{stroke:BLUE,strokeWidth:3});
signature();
