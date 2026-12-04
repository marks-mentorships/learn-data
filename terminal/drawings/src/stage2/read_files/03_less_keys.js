// size: 2000x900
text('$ less server.log',560,100,58);
rect(100,150,920,560);
const rows=[41,42,43,44,45,46];
rows.forEach((n,i)=>text('2025-01-01 10:00:'+n+' INFO heartbeat number '+n,130,235+i*75,36,'start'));
text(':',130,680,50,'start');
text('you are inside less',560,780,50,'middle',BLUE);
arrow([[430,745],[290,700],[170,690]],{stroke:BLUE,strokeWidth:3.2});
const keys=[['space','next page'],['b','back a page'],['/word','search'],['q','quit']];
highlight(1110,530,740,105);
keys.forEach((k,i)=>{const y=250+i*115;
  rect(1130,y-65,210,90,{strokeWidth:2.8}); text(k[0],1235,y,50);
  arrow([[1360,y-20],[1400,y-35],[1440,y-20]],{strokeWidth:2.6}); text(k[1],1470,y,52,'start');});
// q row is last: y=595
signature();
