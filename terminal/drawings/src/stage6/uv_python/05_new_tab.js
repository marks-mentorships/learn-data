// size: 2000x1000
function win(x,y,w,h,t){rect(x,y,w,h); line(x,y+60,x+w,y+60,{strokeWidth:2});ell(x+40,y+30,20,20,{strokeWidth:2});ell(x+80,y+30,20,20,{strokeWidth:2});text(t,x+w-30,y+44,38,'end','#666');}
text('1. open tab',450,100,50); text('2. install uv',1000,100,50); text('3. open another tab',1550,100,50);
win(80,150,740,380,'old tab');
text('$ uv --version',120,330,48,'start');
text('zsh: command not found: uv',120,420,40,'start');
highlight(1150,350,580,100);
win(1180,150,740,380,'new tab');
text('$ uv --version',1220,330,48,'start');
text('uv 0.x.y',1220,420,48,'start');
rect(850,250,300,100,{strokeWidth:2.4,roughness:2}); 
text('$ curl ... | sh',1000,315,36);
arrow([[1000,370],[1010,420],[1100,450]],{stroke:BLUE});
text('this tab started before the install',450,640,44);
text('or run: source ~/.zshrc (Mac)',1000,780,48);
text('source ~/.bashrc (WSL)',1000,850,48);
signature();
