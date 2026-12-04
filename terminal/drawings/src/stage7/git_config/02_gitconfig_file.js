// size: 2000x900
// commands write into ~/.gitconfig
text('$ git config --global user.name "Sam Lee"',60,170,46,'start');
text('$ git config --global user.email "sam@example.com"',60,300,46,'start');
text('$ git config --global init.defaultBranch main',60,430,46,'start');
highlight(1310,255,580,150);
rect(1260,100,680,500,{});
text('~/.gitconfig',1600,175,58);
line(1280,205,1920,203,{strokeWidth:2});
text('[user]',1310,290,48,'start');
text('name = Sam Lee',1350,355,48,'start');
text('email = sam@example.com',1350,420,48,'start');
text('[init]',1310,495,48,'start');
text('defaultBranch = main',1350,560,48,'start');
arrow([[1010,170],[1130,170],[1240,245]],{strokeWidth:3});
arrow([[1160,300],[1200,330],[1240,370]],{strokeWidth:3});
arrow([[1100,445],[1170,520],[1240,540]],{strokeWidth:3});
arrow([[1600,690],[1600,660],[1600,625]],{stroke:BLUE,strokeWidth:3});
text('--global: one file',1600,730,46);
text('in your home folder',1600,785,46);
text('read it back:',380,640,50);
text('$ git config --global --list',380,710,50);
signature();
