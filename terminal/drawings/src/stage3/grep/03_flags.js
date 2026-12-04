// size: 2000x1040
text('first 4 lines of server.log',430,180,48);
rect(70,230,720,500);
['08:00:00 INFO health check ok','08:07:13 ERROR database ...','08:14:26 ERROR payment ...','08:21:39 INFO user bob ...'].forEach((l,i)=>text(l,100,340+i*105,34,'start'));
const blocks=[['grep -n ERROR',['2:08:07:13 ERROR database ...','3:08:14:26 ERROR payment ...']],['grep -c ERROR',['2']],['grep -v ERROR',['08:00:00 INFO health check ok','08:21:39 INFO user bob ...']]];
blocks.forEach((b,i)=>{const y=60+i*310;
  text('$ '+b[0],1060,y+50,50,'start');
  rect(1060,y+75,860,185);
  b[1].forEach((l,j)=>text(l,1090,(b[1].length==1?y+205:y+150+j*70),b[1].length==1?90:36,'start'));
  arrow([[830,490],[900,y+130],[1020,y+170]],{strokeWidth:3,stroke:i==2?BLUE:INK});
});
highlight(1085,170,55,140);
signature();
