// size: 2000x800
// gh pr list rows
rect(80,100,1270,480,{});
text('$ gh pr list',130,190,56,'start');
text('ID',130,290,46,'start');text('TITLE',320,290,46,'start');text('BRANCH',800,290,46,'start');text('CREATED AT',1040,290,46,'start');
line(120,310,1310,308,{strokeWidth:2});
highlight(110,345,1220,90);
text('#12',130,415,50,'start');text('Add shopping list',320,415,50,'start');text('add-list',800,415,50,'start');text('1 hour ago',1040,415,50,'start');
text('#9',130,520,50,'start');text('Fix typo in readme',320,520,50,'start');text('fix-typo',800,520,50,'start');text('3 days ago',1040,520,50,'start');
ell(180,395,150,100,{stroke:BLUE,strokeWidth:3.4});
arrow([[1340,370],[1390,300],[1430,270]],{strokeWidth:3});
arrow([[1340,420],[1390,500],[1430,540]],{strokeWidth:3});
text('gh pr view 12',1460,270,56,'start');
text('read it here',1460,335,44,'start');
text('gh pr checkout 12',1460,560,56,'start');
text('test it locally',1460,625,44,'start');
signature();
