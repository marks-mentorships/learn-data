// size: 2000x1000
text('window 1',460,70,52); text('window 2',1540,70,52);
rect(60,100,800,460); text('$ sleep 300',100,200,54,'start');
highlight(95,265,380,80); text('Terminated',100,325,56,'start'); text('$',100,430,54,'start');
rect(1140,100,800,460); text('$ pgrep sleep',1180,200,54,'start'); text('5120',1180,290,54,'start'); text('$ kill 5120',1180,400,54,'start');
arrow([[1130,380],[1000,300],[880,320]],{stroke:BLUE,strokeWidth:3.4});
text('please stop',1000,250,44);
text('kill 5120',780,740,60,'end'); arrow([[810,730],[860,715],[910,730]],{strokeWidth:2.6}); text('asks nicely',940,740,56,'start');
text('kill -9 5120',780,860,60,'end'); arrow([[810,850],[860,835],[910,850]],{strokeWidth:2.6}); text('forces it. last resort',940,860,56,'start');
signature();
