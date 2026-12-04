// size: 2000x1000
// out: ../learn_airflow/lessons/img/dynamic_task_mapping_hardcoded_vs_mapped.png
// Reader gets: hardcoded tasks miss an item that shows up at runtime; expand() makes one instance per item, whatever the count.
line(1000,60,1000,880,{strokeWidth:2,stroke:GREY});
text('hardcoded tasks',500,110,56);
text('process_item.expand(...)',1500,110,52);
const items=['item_a','item_b','item_c','item_d'];
const col=(x0,i)=>x0+i*200+100;
// lists
[100,1100].forEach(x0=>{text("today's list",x0,185,38,'start',GREY);items.forEach((s,i)=>{rect(x0+i*200,210,190,100);text(s,col(x0,i)-5,275,40);});});
// left: three tasks someone wrote by hand
['task_a','task_b','task_c'].forEach((s,i)=>{const x=col(100,i);arrow([[x-5,320],[x+5,385],[x-5,450]],{strokeWidth:2.4});rect(x-95,460,180,110);text(s,x-5,528,42);});
const xd=col(100,3);
arrow([[xd-5,320],[xd+5,385],[xd-5,450]],{strokeWidth:2.4});
ell(xd-5,515,205,140,{stroke:BLUE,strokeWidth:3});
text('no task',xd-5,528,36);
text('new item = edit the dag',500,760,46);
// right: one instance per item
highlight(col(1100,3)-110,450,210,130);
items.forEach((s,i)=>{const x=col(1100,i);arrow([[x-5,320],[x+5,385],[x-5,450]],{strokeWidth:2.4});rect(x-95,460,180,110);text('['+i+']',x-5,528,48);});
text('one instance per item,',1500,730,46);
text('decided at runtime',1500,790,46);
signature();
