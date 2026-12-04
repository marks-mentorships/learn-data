// size: 2000x900
const L=['08:00:00 INFO health check ok, no error found','08:07:13 ERROR database connection refused','08:21:39 INFO user bob logged in'];
text('grep ERROR',500,100,62); text('grep -i error',1500,100,62);
line(1000,130,1000,880,{strokeWidth:2,roughness:2.5});
const draw=(x0,hit)=>L.forEach((l,i)=>{const y=260+i*190;rect(x0,y-60,840,100,{strokeWidth:hit[i]?4:2,roughness:1.2});text(l,x0+20,y,32,'start');
  text(hit[i]?'match':'no',x0+420,y+95,44,'middle',hit[i]?INK:'#999');});
draw(70,[0,1,0]);
highlight(1050,200,860,100);
draw(1070,[1,1,0]);
text('"no error found" matches too',1360,830,44,'middle',BLUE);
signature();
