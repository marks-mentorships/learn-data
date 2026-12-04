// size: 2000x1150
// out: ../learn_airflow/lessons/img/top_level_code_parse_zones.png
// Reader gets: the three calls outside the task run every time the scheduler parses the file; only the body of process() waits for the task to run.
const fx=80,fy=120,fw=1240,fh=990;
const ctop=frame(fx,fy,fw,fh,'editor','my_dag.py');
const lh=64,lx=fx+40,ly=ctop+70;
const code=['from airflow.sdk import dag, task','from airflow.models import Variable','',
  'env = Variable.get("environment")','conn = get_db_connection("postgres_prod")','data = requests.get("https://api/config")','',
  '@dag(schedule="@daily")','def my_dag():','    @task','    def process():','        # runs only when the task executes','        ...'];
highlight(lx-16,ly+3*lh-50,1080,3*lh+8);
lines(code,lx,ly,38,lh);
// right side: what each top-level call costs
const rx=1400,rows=[3,4,5],what=['metadata DB call','opens a DB connection','http request'];
text('each parse runs:',rx,ly+2*lh,46,'start');
rows.forEach((r,i)=>{const y=ly+r*lh-12;arrow([[rx-50,y],[rx-30,y-4],[rx-6,y]],{strokeWidth:2.4});text(what[i],rx+10,y+14,40,'start');});
text('scheduler parses every X seconds',rx-40,ly+2*lh-90,38,'start',GREY);
// scheduler loop accent
// task body bracket
const by1=ly+11*lh-50,by2=ly+12*lh+14;
curve([[fx+fw+20,by1],[fx+fw+45,(by1+by2)/2],[fx+fw+20,by2]],{strokeWidth:2.6});
text('only when',rx,(by1+by2)/2-6,44,'start');
text('the task runs',rx,(by1+by2)/2+50,44,'start');
[...svg.querySelectorAll('text')].forEach(t=>{if(!t.textContent.trim())return;const b=t.getBBox();if(b.x<10||b.x+b.width>W-10||b.y<10||b.y+b.height>H-10)throw Error('clip: '+t.textContent)});
signature();
