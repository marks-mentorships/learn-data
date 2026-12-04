// size: 2000x1000
function key(x,y,s,w=130){rect(x,y,w,100,{strokeWidth:2.6}); text(s,x+w/2,y+68,46);}
function keys(x,y,arr){let cx=x;arr.forEach(s=>{const w=Math.max(110,s.length*30+50);key(cx,y,s,w);cx+=w+30;});}
text('Mac (iTerm2)',640,100,60); text('Windows Terminal (Ubuntu)',1450,100,52);
line(1000,130,1000,900,{strokeWidth:2,roughness:2});
const rows=[['another terminal',['Cmd','D'],['Ctrl','Shift','D']],['copy',['Cmd','C'],['Ctrl','Shift','C']],['paste',['Cmd','V'],['Ctrl','Shift','V']]];
rows.forEach((r,i)=>{const y=200+i*230;
  text(r[0],60,y+68,44,'start');
  keys(480,y,r[1]); if(i===1)highlight(1010,y-15,880,130);
  keys(1060,y,r[2]);});
text('plain Ctrl + C still stops a program',1450,880,44);
signature();
