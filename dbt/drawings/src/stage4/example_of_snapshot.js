// size: 2000x1150
// out: images/stage4/snapshot_scd2/example_of_snapshot.png
// Reader gets: a snapshot is a {% snapshot %} block around a config() and a select.
const code=[
  "{% snapshot first_model_snapshot %}",
  "    {{",
  "        config(",
  "          target_database='analytics',",
  "          target_schema='snapshots',",
  "          unique_key='id',",
  "",
  "          strategy='timestamp',",
  "          updated_at='updated_at',",
  "        )",
  "    }}",
  "",
  "    -- Pro-Tip: Use sources in snapshots!",
  "    select * from {{ source('hightouch', 'my_first_dbt_model') }}",
  "",
  "{% endsnapshot %}",
];
const x=60,y=40,w=1880,lh=56,ct=frame(x,y,w,code.length*lh+90,'editor')+60;
highlight(x+130,ct+7*lh-44,700,2*lh+4);   // how dbt detects a change
code.forEach((s,i)=>{text(String(i+1),x+80,ct+i*lh,36,'end',GREY);text(s,x+120,ct+i*lh,40,'start',i===12?GREY:INK);});
signature();
