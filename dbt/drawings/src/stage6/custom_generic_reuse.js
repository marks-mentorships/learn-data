// size: 2000x1150
// out: images/stage6/advanced_testing_overview/custom_generic_reuse.png
// Reader gets: a custom generic test is written once with {{ model }} and {{ column_name }} placeholders, then attached by name to any column in YAML.
text('write the rule once, attach it anywhere',1000,100,76);
highlight(90,300,830,70);                            // the test's name: what the YAML refers to
let y=frame(60,180,900,440,'editor','tests/generic/positive.sql');
lines(['{% test positive(model, column_name) %}','select * from {{ model }}','where {{ column_name }} <= 0','{% endtest %}'],100,y+95,40,62);
const rx=1100;
y=frame(rx,180,840,640,'editor','int_order_payments yml');
const ys=y+80, lh=62;
lines(['columns:','  - name: total_amount','    tests:','      - positive','  - name: payment_count','    tests:','      - positive'],rx+40,ys,40,lh);
arrow([[965,ys+3*lh-14],[1080,ys+3*lh-20],[rx+105,ys+3*lh-14]],{strokeWidth:2.6});
arrow([[880,625],[1000,ys+6*lh-20],[rx+105,ys+6*lh-14]],{strokeWidth:2.6});
// dbt fills the placeholders per column
text('dbt fills in, per column:',100,720,40,'start',GREY);
lines(['{{ model }}','{{ column_name }}'],100,800,40,64);
lines(['int_order_payments','total_amount, payment_count'],600,800,40,64);
arrow([[330,790],[440,780],[570,788]],{strokeWidth:2.2}); arrow([[470,854],[520,846],[570,852]],{strokeWidth:2.2});
text('as a singular test, that is one .sql file per column',100,1040,38,'start',GREY);
signature();
