// size: 2000x1000
text('Mac',480,100,64); text('Windows + WSL',1440,100,64);
rect(80,130,820,110,{strokeWidth:2}); text('zsh: command not found: code',490,205,46);
rect(1040,130,820,110,{strokeWidth:2}); text('bash: code: command not found',1450,205,46);
function step(x,y,w,s,hl){ if(hl)highlight(x-10,y-10,w+20,110); rect(x,y,w,90,{strokeWidth:2.2}); text(s,x+w/2,y+62,38);}
step(100,330,780,'install the code command in PATH (palette)',true);
arrow([[490,430],[470,460],[490,490]],{strokeWidth:2});
step(100,500,780,'open a NEW terminal tab');
step(1060,330,780,'VS Code on Windows, Add to PATH ticked');
arrow([[1450,430],[1430,460],[1450,490]],{strokeWidth:2});
step(1060,500,780,'PowerShell: wsl --shutdown');
arrow([[1450,600],[1430,630],[1450,660]],{strokeWidth:2});
step(1060,670,780,'reopen Ubuntu, try again');
text('VS Code lives on Windows, not inside Ubuntu',1450,880,44);
signature();
