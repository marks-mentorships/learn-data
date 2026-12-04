// size: 2000x1000
rect(120,140,460,220,{strokeWidth:2.6}); text('ubuntu servers',350,230,52); text('(the internet)',350,300,40);
rect(740,140,460,300,{strokeWidth:2.6}); text('package list',970,210,52);
['tree 2.1','jq 1.7','git 2.43'].forEach((s,i)=>text(s,970,290+i*50,38,'middle','#666'));
rect(1400,140,460,300,{strokeWidth:2.6}); text('your tools',1630,210,52);
['tree','jq'].forEach((s,i)=>text(s,1630,300+i*60,48));
rect(1400,700,460,180,{strokeWidth:2.6,roughness:2}); text('gone',1630,810,60);
// arrows with commands
highlight(590,500,520,80);
arrow([[590,230],[650,200],[730,230]]); text('apt update',660,110,44);
arrow([[1210,230],[1300,200],[1390,230]]); text('apt install',1300,110,44);
arrow([[1210,380],[1300,410],[1390,380]]); text('apt upgrade',1300,495,44);
arrow([[1630,460],[1600,580],[1630,690]]); text('apt remove',1580,600,44,'end');
text('update only refreshes the list',900,550,48);
text('install and upgrade change your tools',1000,960,46);
signature();
