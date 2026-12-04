// size: 2000x1000
// permission denied (publickey)
person(260,930,{pose:'think',mood:'unsure',look:1,s:0.72});
rect(700,120,1200,200,{});
text('Permission denied (publickey).',1300,235,64);
text('what to check',1300,420,56);
line(1000,440,1600,438,{strokeWidth:2.4});
highlight(760,490,1100,100);
text('1. did you paste the .pub line (step 2)?',780,560,50,'start');
text('2. did you run ssh -T git@github.com?',780,680,50,'start');
text('3. passphrase key: ssh-add ~/.ssh/id_ed25519',780,800,50,'start');
text('4. port 22 blocked? ask your admin',780,920,50,'start');
arrow([[470,420],[600,300],[690,270]],{stroke:BLUE,strokeWidth:3});
signature();
