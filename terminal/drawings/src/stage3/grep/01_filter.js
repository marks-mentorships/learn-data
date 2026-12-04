// size: 2000x900
text('$ grep ERROR server.log',1000,90,60);
rect(70,150,880,640);
const L=['2024-03-14 08:00:00 INFO health check ok, no error found','2024-03-14 08:07:13 ERROR database connection refused','2024-03-14 08:14:26 ERROR payment failed for user alice','2024-03-14 08:21:39 INFO user bob logged in','2024-03-14 08:28:52 INFO user erin logged in','2024-03-14 08:35:05 INFO job nightly-backup finished','2024-03-14 08:42:18 INFO page /cart served in 246ms'];
highlight(90,265,840,160);
L.forEach((l,i)=>text(l,95,235+i*90,27,'start'));
arrow([[975,380],[1010,330],[1050,350]],{stroke:BLUE,strokeWidth:3.6});
rect(1080,250,850,230);
text(L[1],1105,340,27,'start');
text(L[2],1105,430,27,'start');
text('only the matching lines',1515,590,56);
text('server.log',510,845,46);
signature();
