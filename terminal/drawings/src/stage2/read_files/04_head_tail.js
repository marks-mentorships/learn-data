// size: 2000x1000
const rows=['1','2','3','4','...','119','120'];
text('server.log',380,100,58); text('120 lines',380,165,44);
rect(200,200,360,720);
highlight(215,225,330,290);
rows.forEach((n,i)=>{const y=290+i*100;text(n,260,y,52,'middle');if(n!=='...')line(320,y-15,500,y-15+((i%2)?8:-6),{strokeWidth:3});});
text('$ head -n 3 server.log',720,230,54,'start');
arrow([[590,330],[700,320],[860,340]],{strokeWidth:3});
rect(880,270,360,310);
['1','2','3'].forEach((n,i)=>{const y=350+i*90;text(n,940,y,48);line(1000,y-14,1190,y-14+((i%2)?6:-5),{strokeWidth:3});});
text('$ tail -n 1 server.log',720,700,54,'start');
arrow([[590,890],[700,830],[860,820]],{stroke:BLUE,strokeWidth:3.4});
rect(880,750,360,130);
text('120',940,830,48);line(1000,816,1190,822,{strokeWidth:3});
signature();
