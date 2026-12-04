// size: 2000x1150
// out: images/stage4/view_to_table/materialization_precedence.png
// Reader gets: dbt checks four places for a model's materialization and the most specific one wins; config() in int_order_payments.sql beats the built-in view default.
text('where materialized comes from: latest wins',1000,100,74);
const steps=[
  ['1. dbt built-in default','view'],
  ['2. dbt_project.yml','intermediate: (no entry)'],
  ['3. schema .yml','config: materialized: ...'],
  ['4. int_order_payments.sql',"{{ config(materialized='table') }}"],
];
const bw=820,bh=150;
const pos=i=>[80+i*340,900-i*200];
highlight(pos(3)[0]-20,pos(3)[1]-20,bw+40,bh+40);   // the inline config: the one that wins here
steps.forEach(([a,b],i)=>{const [x,y]=pos(i);
  rect(x,y,bw,bh); text(a,x+40,y+62,44,'start'); text(b,x+40,y+120,40,'start',i===3?INK:GREY);});
arrow([[250,760],[330,520],[560,340],[1000,300]],{stroke:BLUE,strokeWidth:3.4});
lines(['more specific,','wins'],425,480,46,58,'start',BLUE);
signature();
