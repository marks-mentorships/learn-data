// size: 2000x1050
// out: images/stage5/first_macro/macro_example.png
// Reader gets: a macro is Jinja wrapped in {% macro %} ... {% endmacro %}.
const code=[
  "{% macro  daily_exec() %}",
  "{% if execute %}",
  "",
  "{%- set model_names = ['model1', 'model2'] -%}",
  "",
  "{% for i in model_names%}",
  "    {# dbt run -s {{i}}.sql #}",
  "    {{print(i)}}",
  "    dbt run -s i.sql",
  "{%endfor%}",
  "{%endif%}",
  "{%endmacro%}",
];
const x=80,y=40,w=1840,lh=66,ct=frame(x,y,w,code.length*lh+100,'editor')+70;
highlight(x+60,ct-50,560,lh);              // the macro wrapper: open ...
highlight(x+60,ct+11*lh-50,330,lh);         // ... and close
code.forEach((s,i)=>text(s,x+70,ct+i*lh,46,'start',i===6?GREY:INK));
[6,7,8].forEach(i=>line(x+90,ct+i*lh-44,x+90,ct+i*lh+14,{strokeWidth:1.6,stroke:GREY}));
signature();
