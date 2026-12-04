// size: 2000x900
// git clone vs gh repo clone
text('git clone',500,110,64);
text('gh repo clone',1500,110,64);
line(1000,60,1000,820,{strokeWidth:2,roughness:2.4});
rect(80,170,840,300,{});
text('$ git clone',130,260,52,'start');
text('git@github.com:',130,350,52,'start');
text('your-name/my-notes.git',130,435,52,'start');
highlight(1080,170,840,300);
rect(1080,170,840,300,{});
text('$ gh repo clone',1130,260,52,'start');
text('your-name/my-notes',1130,370,52,'start');
text('long address to remember',500,560,46);
text('just owner/repo',1500,560,46);
arrow([[500,590],[490,640],[500,680]],{strokeWidth:3});
arrow([[1500,590],[1510,640],[1500,680]],{strokeWidth:3});
rect(330,700,340,110,{});text('my-notes/',500,775,56);
rect(1330,700,340,110,{});text('my-notes/',1500,775,56);
text('uses your',1800,610,44);text('ssh setting',1800,665,44);
arrow([[1800,700],[1760,760],[1690,765]],{stroke:BLUE,strokeWidth:3.4});
signature();
