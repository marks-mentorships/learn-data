// size: 2000x800
// ssh-keygen command, part by part
highlight(520,170,520,130);
text('ssh-keygen',100,260,68,'start');
text('-t ed25519',560,260,68,'start');
text('-C "you@example.com"',1090,260,68,'start');
arrow([[270,330],[275,380],[280,420]],{strokeWidth:3});
text('makes a key pair',280,480,50);
arrow([[780,330],[780,380],[780,420]],{strokeWidth:3});
text('key type:',780,480,50);
text('modern, short, strong',780,535,46);
arrow([[1440,330],[1440,380],[1440,420]],{strokeWidth:3});
text('comment: a label',1440,480,50);
text('(use your email)',1440,535,46);
rect(420,620,1160,110,{});
text('result: id_ed25519 + id_ed25519.pub',1000,695,56);
arrow([[1000,560],[1000,590],[1000,612]],{stroke:BLUE,strokeWidth:3});
text('ssh = secure shell',330,100,46);
signature();
