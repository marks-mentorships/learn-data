// size: 2000x1050
person(170,990,{pose:'think',mood:'happy',look:1,s:0.7});
const steps=[['cut -d, -f3 orders.csv | tail -n +2',['Canada','Canada','Vietnam']],['... | sort',['Brazil','Brazil','Brazil']],['... | uniq -c',['31 Brazil','38 Canada','15 Germany']]];
steps.forEach((s,i)=>{const y=190+i*300;
  text(String(i+1),380,y+50,70);
  text('$ '+s[0],470,y+40,40,'start');
  rect(1380,y-40,480,210);
  s[1].forEach((l,j)=>text(l,1410,y+25+j*55,42,'start'));
  if(i<2)arrow([[470,y+200],[440,y+245],[470,y+275]],{strokeWidth:2.6});
});
text('run it, look, add the next piece',1000,90,56);
highlight(1360,740,520,230);
signature();
