// size: 2000x1100
// out: ../learn_airflow/lessons/img/custom_hook_call_chain.png
// Reader gets: the task calls get_data(), which calls get_conn(), which pulls host and password from the my_api_conn Connection to build an authed session.
const box=(y,h,a,subs)=>{rect(80,y,920,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(a,120,y+62,48,'start');subs.forEach((s,i)=>text(s,120,y+118+i*52,38,'start',GREY));};
const down=(y1,y2,label)=>{arrow([[540,y1],[555,(y1+y2)/2],[540,y2]],{strokeWidth:2.6});text(label,590,(y1+y2)/2+14,40,'start');};
highlight(1180,440,760,340);
box(40,150,'@task fetch()',['MyApiHook(my_api_conn_id="my_api_conn")']);
down(195,285,'get_data("/v1/records")');
box(290,150,'get_data()',['session.get("/v1/records") → json']);
down(445,535,'get_conn()');
box(540,150,'get_conn()',['get_connection("my_api_conn")']);
down(695,785,'returns');
box(790,200,'session',['Authorization: Bearer <conn.password>','base_url = https://<conn.host>']);
// the connection store
rect(1210,470,700,280,{strokeWidth:3});
text('connection',1560,530,40,'middle',GREY);text('my_api_conn',1560,600,54);
line(1240,630,1880,628,{strokeWidth:2});
text('host',1260,690,44,'start');text('password',1560,690,44,'start');
arrow([[1010,615],[1100,580],[1200,600]],{stroke:BLUE,strokeWidth:3.4});
text('connection store',1560,830,38,'middle',GREY);
signature();
