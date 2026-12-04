// size: 2000x900
// pick an email: the one on github, or the no-reply one
person(300,840,{pose:'think',mood:'unsure',look:1,s:0.78});
text('which email?',300,100,54);
// github settings emails
rect(700,150,1000,430,{});
text('github.com/settings/emails',1200,225,50);
line(720,250,1680,248,{strokeWidth:2});
highlight(740,290,920,90);
rect(740,290,920,90,{strokeWidth:2.4});
text('sam@example.com',1200,355,56);
rect(740,430,920,90,{strokeWidth:2.4});
text('12345+yourname@users.noreply.github.com',1200,493,44);
text('the one on your account',1180,640,50);
text('or the private no-reply address',1260,730,50);
arrow([[1760,360],[1840,420],[1840,520]],{stroke:BLUE,strokeWidth:3});
text('user.email',1840,580,48);
signature();
