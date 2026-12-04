// size: 2000x1000
const E=[['Unable to locate package','sudo apt update'],['Permission denied','add sudo'],['Could not get lock','wait a minute, retry']];
E.forEach((e,i)=>{const y=130+i*270;
  if(i===0)highlight(1160,y+20,660,110);
  rect(90,y,820,150,{strokeWidth:2.6}); text(e[0],500,y+97,52);
  arrow([[930,y+75],[1010,y+40],[1100,y+75]],{stroke:i===0?BLUE:INK});
  text(e[1],1490,y+97,52);
});
text('error',500,100,46); text('fix',1490,100,46);
signature();
