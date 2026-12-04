// size: 2000x1000
text('PATH',100,170,56,'start');
[['~/.local/bin',300],['/usr/local/bin',830],['/usr/bin',1360]].forEach(([d,x],i)=>{ if(i===0)highlight(x-10,110,500,110); rect(x,120,480,90,{strokeWidth:2.4}); text(d,x+240,182,46);});
arrow([[300,250],[1000,290],[1600,250]],{strokeWidth:2}); text('searched left to right',1000,350,42);
rect(120,480,520,200,{strokeWidth:2.6}); text('~/.local/bin',380,540,46); text('uv',380,640,64);
text('the program uv',380,740,44);
rect(740,480,520,200,{strokeWidth:2.6}); text('~/.local/share/uv/python',1000,540,40); text('Python',1000,640,64);
text("uv's own Python",1000,740,44);
rect(1360,480,520,200,{strokeWidth:2.6}); text('/usr/bin',1620,540,46); text('system python',1620,630,54);
line(1370,490,1870,670,{strokeWidth:4}); line(1870,490,1370,670,{strokeWidth:4});
text('not touched',1620,740,44);
signature();
