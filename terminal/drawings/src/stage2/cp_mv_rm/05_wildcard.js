// size: 2000x850
text('ends in .tmp ?',1000,100,56);
const names=['junk1.tmp','junk2.tmp','report.txt','teh_notes.txt','todo.txt'];
highlight(250,180,480,190);
names.forEach((n,i)=>{text(n,280,250+i*110,56,'start');});
[2,3,4].forEach(i=>text('no',760,250+i*110,46,'start'));
ell(1050,310,300,150,{strokeWidth:3,stroke:BLUE});
text('*.tmp',1050,330,66,'middle',BLUE);
arrow([[740,250],[880,270],[890,290]],{strokeWidth:3});
arrow([[740,360],[860,350],[890,330]],{strokeWidth:3});
arrow([[1210,310],[1290,300],[1360,310]],{strokeWidth:3});
rect(1380,200,500,260);
text('$ ls *.tmp',1420,290,50,'start');
text('junk1.tmp  junk2.tmp',1420,390,46,'start');
text('check first, then rm',1630,620,56);
signature();
