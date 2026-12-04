// size: 2000x900
// gh auth status: logged in
person(260,850,{pose:'wave',mood:'happy',look:1,s:0.78});
rect(620,130,1260,420,{});
text('$ gh auth status',660,215,56,'start');
text('github.com',660,320,50,'start');
highlight(700,355,1150,100);
// check mark
line(680,415,715,450,{strokeWidth:5});line(715,450,780,365,{strokeWidth:5});
text('Logged in to github.com account your-name',800,430,48,'start');
text('Git operations protocol: ssh',800,510,44,'start');
arrow([[1250,640],[1250,610],[1250,565]],{stroke:BLUE,strokeWidth:3.4});
text('this is what you want to see',1250,710,56);
signature();
