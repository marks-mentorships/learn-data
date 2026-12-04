// size: 2000x1000
text('Mac (zsh)',500,100,70); text('WSL (bash)',1500,100,70);
highlight(780,150,440,85); text('forgot chmod',1000,210,56);
rect(50,260,880,120);text('zsh: permission denied: ./script.sh',490,335,42);
rect(1070,260,880,120);text('bash: ./script.sh: Permission denied',1510,335,41);
text('forgot ./',1000,520,56);
rect(50,570,880,120);text('zsh: command not found: script.sh',490,645,42);
rect(1070,570,880,120);text('script.sh: command not found',1510,645,42);
text('fix:  chmod +x script.sh',500,820,54); text('fix:  ./script.sh',1500,820,54);
signature();
