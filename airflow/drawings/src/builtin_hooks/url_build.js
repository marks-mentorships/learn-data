// size: 2000x1000
// out: ../learn_airflow/lessons/img/builtin_hooks_url_build.png
// Reader gets: http_conn_id must match the Connection Id exactly, and the hook glues schema + host + your path into the real URL.
const ct=frame(40,40,900,560,'browser','admin › connections');
const rows=[['connection id','http_example'],['connection type','HTTP'],['host','httpbin.org'],['schema','https']];
rows.forEach(([k,v],i)=>{const y=ct+90+i*110;text(k,80,y,40,'start',GREY);rect(470,y-50,430,72,{strokeWidth:2});text(v,495,y,44,'start');});
// code side
text('HttpHook(http_conn_id="http_example")',1020,190,42,'start');
text('hook.run("/get")',1020,300,42,'start');
// must match exactly
arrow([[1500,215],[1250,260],[910,170]],{stroke:BLUE,strokeWidth:3.2});
text('must match exactly',1500,110,42,'middle',BLUE);
text('Http_Example → not found, task fails',1020,420,38,'start',GREY);
// the url the hook builds
highlight(330,760,1240,120);
const y=840, parts=[['GET',420,''],['https',640,'schema'],['://',800,''],['httpbin.org',1060,'host'],['/get',1360,'run() path']];
parts.forEach(([s,x,l])=>{text(s,x,y,64);if(l)text(l,x,y+90,38,'middle',GREY);});
signature();
