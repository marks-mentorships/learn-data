// size: 2000x1429
// top doodle: terminal window
rect(480,90,1040,360);
line(480,170,1520,170,{strokeWidth:2.6});
[560,630,700].forEach(x=>ell(x,130,26,26,{strokeWidth:2.4}));
text('terminal',1000,141,44,'middle','#666');
text('~ $ cd projects',560,245,60,'start');
text('~/projects $ ls',560,325,60,'start');
text('learn_dbt  learn_spark',560,405,60,'start','#666');
// middle: title + swipe
highlight(380,575,1240,145);
text('learn-terminal',1000,690,150);
text('from cd to ssh, on mac and wsl',1000,830,70);
// bottom: 8 stages
const st=['setup','navigate','files','search|& pipes','permissions','shell|config','tools','git & ssh'];
const cx=i=>135+i*247, cy=1060;
st.forEach((s,i)=>{
  ell(cx(i),cy,130,130,i===7?{stroke:BLUE,strokeWidth:4}:{});
  text(String(i),cx(i),cy+22,64);
  s.split('|').forEach((l,j)=>text(l,cx(i),cy+130+j*56,44));
  if(i<7)arrow([[cx(i)+80,cy-6],[cx(i)+125,cy-26],[cx(i)+165,cy-4]],{strokeWidth:2.8});
});
signature();
