// size: 2000x1150
text('Mac (zsh)',550,90,70); text('WSL (bash)',1450,90,70);
const mac=['/opt/homebrew/bin','/usr/local/bin','/usr/bin','/bin','...'];
const wsl=['/usr/local/sbin','/usr/local/bin','/usr/sbin','/usr/bin','/sbin','/bin','...','/mnt/c/...'];
highlight(1100,150+7*85-10,700,80);
mac.forEach((s,i)=>{rect(200,150+i*85,700,70);text(s,550,203+i*85,46);});
wsl.forEach((s,i)=>{rect(1100,150+i*85,700,70);text(s,1450,203+i*85,46);});
text('Homebrew folder appears once installed',550,640,40);
text('Windows folders',1450,880,46); 
text('$ which hello-tl',550,990,56); text('hello-tl not found',550,1070,56);
text('$ which hello-tl',1450,990,56); text('(nothing printed)',1450,1070,56);
signature();
