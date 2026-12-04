// size: 2000x1100
// out: ../learn_airflow/lessons/img/dynamic_task_mapping_expand_fanout.png
// Reader gets: expand() turns each element of the list get_items returns into its own process_item instance, and item= must match the parameter name.
text('process_item.expand(item=get_items())',1000,120,56);
// get_items
rect(60,480,340,120);text('get_items',230,555,52);
arrow([[405,540],[450,530],[500,540]]);
// the mapped value
const items=['item_a','item_b','item_c'], cy=[360,540,720];
text('mapped value',640,270,38,'middle',GREY);
cy.forEach((y,i)=>{rect(520,y-60,240,120);text('"'+items[i]+'"',640,y+14,42);});
// instances
highlight(1130,280,700,520);
text('3 instances, run in parallel',1480,250,40,'middle',GREY);
cy.forEach((y,i)=>{rect(1180,y-75,600,150);text('process_item['+i+']',1480,y-5,50);text('item="'+items[i]+'"',1480,y+50,38,'middle',GREY);
  arrow([[770,y],[970,y-14],[1170,y]],{strokeWidth:2.6});});
// names must match
text('expand(item=...)',200,970,46,'start');
text('def process_item(item):',1125,970,46,'start');
arrow([[600,950],[850,880],[1095,950]],{stroke:BLUE,strokeWidth:3});
text('same name',850,860,42);
signature();
