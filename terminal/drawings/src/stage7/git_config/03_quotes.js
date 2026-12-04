// size: 2000x800
// quotes keep a name with a space in one piece
text('no quotes',500,110,62);
text('quotes',1500,110,62);
text('git config --global user.name Sam Lee',500,200,46);
text('git config --global user.name "Sam Lee"',1500,200,46);
rect(160,290,270,120,{});text('user.name',295,365,44);
rect(480,290,150,120,{});text('Sam',555,365,52);
rect(660,290,150,120,{});text('Lee',735,365,52);
ell(645,350,420,190,{strokeWidth:2.4});
highlight(1180,285,640,130);
rect(1200,290,270,120,{});text('user.name',1335,365,44);
rect(1510,290,290,120,{});text('"Sam Lee"',1655,365,54);
text('git sees',645,540,50);
text('two words after the key',645,615,50);
text('git sees',1500,540,50);
text('one name',1500,600,50);
arrow([[1500,640],[1500,670],[1500,690]],{stroke:BLUE,strokeWidth:2.4});
text('a space splits words: wrap the name in quotes',1000,750,50);
signature();
