// size: 2000x1000
// out: ../learn_airflow/lessons/img/control_flow_dynamic_mapping.png
// Reader gets: get_items returns a 3-item list at runtime, and expand() turns process_item into 3 parallel instances, one per item.
const items=['"item_a"','"item_b"','"item_c"'], ys=[300,460,620], rh=130;
highlight(1180,280,560,490);
// producer
rect(60,410,380,150,{fill:'#fff',fillStyle:'solid'});text('get_items',250,500,52);
arrow([[450,485],[520,470],[590,485]],{strokeWidth:2.8});
// the list it returns
text('returned at runtime',730,250,40,'middle',GREY);
rect(600,ys[0],260,3*rh+10,{strokeWidth:2.8});
items.forEach((s,i)=>{const y=ys[i]+20+i*-30;text(s,730,ys[0]+75+i*rh,44);if(i)line(615,ys[0]+10+i*rh,845,ys[0]+12+i*rh,{strokeWidth:1.8});});
// one mapped instance per item
text('.expand(item=get_items())',1460,250,40,'middle');
items.forEach((s,i)=>{const yy=ys[0]+i*rh+20+i*30, cy=ys[0]+60+i*rh;
  arrow([[870,cy],[1030,cy+(yy+50-cy)/2-8],[1190,yy+50]],{strokeWidth:2.4});
  rect(1200,yy,520,105,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(`process_item [${i}]`,1460,yy+68,46);});
text('3 instances',1860,560,44,'middle',BLUE);
arrow([[1860,500],[1830,440],[1740,400]],{stroke:BLUE,strokeWidth:3});
text('empty list → 0 instances, task skipped',1000,900,40,'middle',GREY);
signature();
