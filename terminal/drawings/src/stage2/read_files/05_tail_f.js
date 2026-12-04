// size: 2000x900
text('$ tail -f server.log',560,100,58);
rect(100,150,920,560);

text('2025-01-01 10:00:58 INFO heartbeat number 118',130,260,36,'start');
text('2025-01-01 10:00:59 INFO heartbeat number 119',130,340,36,'start');
text('2025-01-01 10:01:00 INFO heartbeat number 120',130,420,36,'start');
highlight(120,455,880,90);
text('2025-01-01 10:01:01 INFO heartbeat number 121',130,520,36,'start');
text('2025-01-01 10:01:02 INFO heartbeat number 122',130,600,36,'start');
text('new lines appear by themselves',1450,330,52);
arrow([[1180,370],[1100,470],[1040,520]],{stroke:BLUE,strokeWidth:3.4});
rect(1260,520,520,150);
text('ctrl + c',1520,620,66);
text('stops it',1520,740,50);
signature();
