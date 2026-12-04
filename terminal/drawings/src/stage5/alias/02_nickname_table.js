// size: 2000x800
text('nickname',500,110,56); text('full command',1250,110,56);
line(300,160,1700,155,{strokeWidth:2.6});
highlight(330,210,1370,110);
[['tl','ls -la'],['ll','ls -la'],['gs','git status'],['..','cd ..']].forEach(([a,b],i)=>{const y=290+i*125;
  text(a,500,y,76); arrow([[640,y-25],[720,y-45],[800,y-25]],{strokeWidth:2.6}); text(b,880,y,70,'start');});
line(300,740,1700,736,{strokeWidth:2});
signature();
