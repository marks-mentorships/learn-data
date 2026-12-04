// size: 2000x1000
// out: images/stage5/jinja_basics/example_of_jinja.png
// Reader gets: {% %} runs logic (set, for), {{ }} prints a value into the SQL.
const code=[
  "{% set categories = ['smartphone', 'laptop'] %}",
  "",
  "SELECT",
  "  order_id",
  "  {% for category in categories %}",
  "  , SUM(CASE",
  "      WHEN order_category = '{{ category }}'",
  "      THEN order_amount END",
  "  ) AS revenue_{{ category }}s",
  "  {% endfor %}",
  "FROM {{ ref('users') }}",
];
const x=80,y=50,w=1840,lh=66,ct=frame(x,y,w,code.length*lh+110,'editor')+75;
highlight(x+60,ct+4*lh-50,770,lh);       // the loop that writes one column per category
highlight(x+60,ct+9*lh-50,330,lh);
code.forEach((s,i)=>text(s,x+70,ct+i*lh,46,'start'));
signature();
