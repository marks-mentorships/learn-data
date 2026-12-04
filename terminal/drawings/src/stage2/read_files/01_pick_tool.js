// size: 2000x900
const doc=(cx,top,h,n,from,to,big)=>{rect(cx-130,top,260,h);const gap=(h-40)/n;
  for(let i=0;i<n;i++){const on=i>=from&&i<=to;line(cx-95,top+30+i*gap,cx+(on?95:70),top+30+i*gap,{strokeWidth:on?6:1.6,roughness:1});}};
text('which tool?',1000,100,64);
const xs=[260,720,1180,1640];
doc(xs[0],240,170,3,0,2);
highlight(xs[1]-110,330,225,150);
doc(xs[1],240,400,10,3,6);
doc(xs[2],240,400,10,0,2);
doc(xs[3],240,400,10,7,9);
['cat poem.txt','less server.log','head server.log','tail server.log'].forEach((c,i)=>text(c,xs[i],740,46));
['short file','a screen at a time','the start','the end'].forEach((c,i)=>text(c,xs[i],810,44));
text('whole file',xs[0],455,44);
signature();
