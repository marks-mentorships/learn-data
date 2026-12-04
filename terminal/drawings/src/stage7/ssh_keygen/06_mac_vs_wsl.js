// size: 2000x1000
// load the key into the agent: mac vs wsl
text('mac',500,90,76);
text('wsl / ubuntu',1500,90,76);
line(1000,110,1000,900,{strokeWidth:2.4});
rect(60,140,880,230,{});
text('$ ssh-add --apple-use-keychain',100,230,44,'start');
text('       ~/.ssh/id_ed25519',100,300,44,'start');
text('keychain remembers the passphrase',500,430,48);
rect(60,500,880,330,{});
text('~/.ssh/config',100,570,44,'start');
['Host github.com','  AddKeysToAgent yes','  UseKeychain yes','  IdentityFile ~/.ssh/id_ed25519'].forEach((t,i)=>text(t,110,640+i*55,42,'start'));
text('loads it for you each time',500,900,48);
highlight(1060,160,870,90);
rect(1060,140,880,230,{});
text('$ eval "$(ssh-agent -s)"',1100,230,50,'start');
text('$ ssh-add ~/.ssh/id_ed25519',1100,330,50,'start');
text('1. start the agent',1500,450,50);
text('2. hand it the key',1500,515,50);
arrow([[1500,540],[1500,600],[1500,650]],{stroke:BLUE,strokeWidth:3.4});
text('type the passphrase once',1500,720,50);
signature();
