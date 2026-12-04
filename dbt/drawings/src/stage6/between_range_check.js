// size: 2000x1050
// out: images/stage6/dbt_expectations_install/between_range_check.png
// Reader gets: expect_column_values_to_be_between returns any amount outside [0, 100]; zero rows back means the test passes.
lines(['- dbt_expectations.expect_column_values_to_be_between:','    min_value: 0','    max_value: 100'],80,100,40,58);
const X=v=>300+v*12, ly=480;
highlight(X(0)-10,ly-45,X(100)-X(0)+20,90);        // the allowed range
line(130,ly,1880,ly+3,{strokeWidth:3});
[0,100].forEach(v=>{line(X(v),ly-40,X(v)+2,ly+40,{strokeWidth:3.4});text(String(v),X(v),ly+100,46);});
text('allowed: 0 to 100',X(50),ly+100,42);
// rows from fct_orders
[[10,'10.00'],[20,'20.00']].forEach(([v,s])=>{ell(X(v),ly,26,26,{fill:INK,fillStyle:'solid',strokeWidth:1.4});text(s,X(v),ly-60,40);});
text('pass',X(15),ly-130,40,'middle',GREY);
// what a bad row would look like
[[-10,'-10'],[125,'125']].forEach(([v,s])=>{const x=X(v);line(x-16,ly-16,x+16,ly+16,{strokeWidth:3.6});line(x+16,ly-16,x-16,ly+16,{strokeWidth:3.6});text(s,x,ly-60,40);});
[-10,125].forEach(v=>text('returned',X(v),ly+70,36,'middle',BLUE));
text('any row returned = fail',X(125)+60,ly+160,40,'end',BLUE);
// compiled check
lines(['select *','from "main"."fct_orders"','where amount < 0 or amount > 100'],80,780,40,58);
text('0 rows back = pass',1200,840,48,'start');
signature();
