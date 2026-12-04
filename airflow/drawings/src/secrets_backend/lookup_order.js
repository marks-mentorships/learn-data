// size: 2000x1100
// out: ../learn_airflow/lessons/img/secrets_backend_lookup_order.png
// Reader gets: Airflow looks for my_conn in env vars, then the secrets backend, then the metadata DB, and stops at the first match.
// the task asking
text('your task asks',80,330,44,'start',GREY);
lines(['BaseHook','.get_connection(','  "my_conn")'],80,410,46);
// three places, checked top to bottom
const bx=760,bw=820,bh=170,ys=[120,420,720];
highlight(bx-14,ys[1]-12,bw+28,bh+24);
const box=(i,n,label,detail,o={})=>{const y=ys[i];
  rect(bx,y,bw,bh,o);
  ell(bx+70,y+bh/2,80,80,o); text(n,bx+70,y+bh/2+16,48,'middle',o.stroke||INK);
  text(label,bx+140,y+70,48,'start',o.stroke||INK); text(detail,bx+140,y+135,40,'start',GREY);};
box(0,'1','env vars','AIRFLOW_CONN_MY_CONN');
box(1,'2','secrets backend','vault, aws, gcp ...');
box(2,'3','metadata DB','the default store',{stroke:GREY,strokeDasharray:'12 10'});
// results on the right
text('not set',bx+bw+50,ys[0]+bh/2+16,48,'start',GREY);
text('found, stop',bx+bw+50,ys[1]+bh/2+16,48,'start');
text('never asked',bx+bw+50,ys[2]+bh/2+16,48,'start',GREY);
// flow
arrow([[470,370],[600,260],[bx-12,ys[0]+bh/2]],{strokeWidth:3});
arrow([[bx+bw/2,ys[0]+bh+8],[bx+bw/2+20,ys[0]+bh+65],[bx+bw/2,ys[1]-10]],{strokeWidth:3});
text('miss',bx+bw/2+50,ys[0]+bh+75,42,'start',GREY);
arrow([[bx-12,ys[1]+bh/2+30],[620,580],[420,560]],{stroke:BLUE,strokeWidth:3.4});
text('conn returned',430,650,44,'start',INK);
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
