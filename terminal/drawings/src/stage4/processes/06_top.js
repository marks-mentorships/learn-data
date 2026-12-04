// size: 2000x900
rect(40,100,840,680); text('$ top',80,190,56,'start');
const rows=[['PID','%CPU','COMMAND'],['6010','12.4','python3'],['5301','0.7','top'],['4210','0.0','bash'],['5120','0.0','sleep']];
rows.forEach((r,i)=>{const y=300+i*85;text(r[0],230,y,50,'end');text(r[1],450,y,50,'end');text(r[2],520,y,50,'start');});
line(80,330,840,328,{strokeWidth:2});
text('press',280,745,50); rect(380,690,90,100,{stroke:BLUE,strokeWidth:3.4}); text('q',425,765,64,'middle',BLUE); text('to quit',510,745,50,'start');
text('Mac',1560,190,64); text('WSL',1830,190,64);
highlight(915,395,1040,95);
[['quit','q','q'],['sort by CPU','top -o cpu','press P'],['sort by memory','top -o mem','press M']].forEach(([l,a,b],i)=>{const y=330+i*130;text(l,940,y,48,'start');text(a,1560,y,48);text(b,1830,y,48);});
signature();
