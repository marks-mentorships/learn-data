// size: 2000x1100
// out: ../learn_airflow/lessons/img/secrets_backend_aws_path.png
// Reader gets: with AWS Secrets Manager, my_conn must be saved as airflow/connections/my_conn; a name that is off by one letter silently falls through to the DB.
// the dag code, unchanged
text('dag code',120,110,42,'start',GREY);
text('BaseHook.get_connection("my_conn")',120,185,52,'start');
// what aws is asked for
highlight(340,290,690,84);
text('looks for',120,350,46,'start',GREY);
text('airflow/connections/my_conn',360,350,48,'start');
text('prefix + conn_id',1090,350,40,'start',GREY);
arrow([[560,210],[540,260],[520,300]],{strokeWidth:2.6});
// two secrets as stored in aws
const card=(x,name,res)=>{rect(x,500,820,170,{strokeWidth:2.8});
  text('saved in aws as',x+40,560,40,'start',GREY); text(name,x+40,635,46,'start'); text(res,x+410,740,46,'middle');};
card(100,'airflow/connections/my_conn','match, used');
card(1080,'airflow/connection/my_conn','no match');
// the missing letter
ell(1527,620,46,86,{stroke:BLUE,strokeWidth:3});
text('missing s',1527,470,40,'middle',INK);
// silent fall through
arrow([[1490,770],[1520,820],[1580,850]],{strokeWidth:2.6});
cyl(1520,850,180,130,{strokeWidth:2.6});
text('falls to metadata DB',1480,915,44,'end');
text('silently, no error',1480,975,40,'end',GREY);
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
