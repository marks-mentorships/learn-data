// size: 2000x900
highlight(230,280,1100,520);
rect(80,90,1400,760,{strokeWidth:3.4}); text('Users',115,150,54,'start');
rect(160,190,1240,620,{strokeWidth:3.4}); text('sam',195,250,54,'start');
rect(240,290,1080,500,{strokeWidth:3.8}); text('projects',275,352,58,'start');
const kids=[['photos',280,200],['documents',510,270],['music',820,190],['notes.txt',1040,260]];
kids.forEach(([s,x,w])=>{rect(x,440,w,110,{strokeWidth:2.8});text(s,x+w/2,508,46);});
curve([[280,600],[700,640],[1300,600]],{strokeWidth:2.6});
text('ls shows these',800,710,54);
text('pwd',1560,230,86,'start'); text('where am I?',1560,300,50,'start','#555');
text('ls',1560,470,86,'start'); text('what is here?',1560,540,50,'start','#555');
text('cd',1560,710,86,'start'); text('go there',1560,780,50,'start','#555');
arrow([[520,225],[410,215],[355,320]],{strokeWidth:3,stroke:BLUE});
text('you are here',640,240,50,'start');
signature();
