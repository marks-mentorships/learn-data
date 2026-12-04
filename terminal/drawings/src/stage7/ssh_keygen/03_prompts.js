// size: 2000x1000
// the three things ssh-keygen does
const cards=[[60,'1','Enter file in which','to save the key'],[720,'2','Enter passphrase','(or leave it empty)'],[1380,'3','Key saved','randomart printed']];
cards.forEach(([x,n,a,b])=>{ rect(x,100,560,300,{}); text(n,x+50,170,70); text(a,x+310,230,46); text(b,x+310,300,44); });
// answers
highlight(120,520,440,120);
rect(140,530,400,100,{});
text('press Enter',340,600,56);
text('accept the default',340,710,46);
text('~/.ssh/id_ed25519',340,770,46);
rect(790,530,420,100,{});
text('type a phrase',1000,600,52);
text('= a password on the key',1000,710,46);
text('Enter twice = none',1000,770,46);
// randomart
rect(1520,470,300,330,{});
['  . o + .','. + o = *','o = . S B','+ . o * o','  . . E .'].forEach((t,i)=>text(t,1670,545+i*60,44));
text('randomart',1670,870,46);
arrow([[340,420],[340,460],[340,515]],{strokeWidth:3});
arrow([[1000,420],[1000,460],[1000,515]],{strokeWidth:3});
arrow([[1660,420],[1660,440],[1660,462]],{stroke:BLUE,strokeWidth:3});
signature();
