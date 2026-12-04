// size: 2000x1100
// out: images/stage6/custom_generic_test/non_negative_fan_out.png
// Reader gets: one non_negative test file, called by name on two columns, becomes two separate test nodes.
const def=["{% test non_negative(model, column_name) %}","","select *","from {{ model }}","where {{ column_name }} < 0","","{% endtest %}"];
const yml=["- name: total_amount","  tests:","    - non_negative","- name: payment_count","  tests:","    - non_negative"];
const lh=54;
let ct=frame(40,40,880,def.length*lh+110,'editor','tests/generic/non_negative.sql')+60;
lines(def,80,ct,36,lh);
ct=frame(1100,40,860,yml.length*lh+110,'editor','_models.yml')+60;
lines(yml,1140,ct,38,lh);
// one blue arrow: the definition is reused by name
arrow([[925,260],[1000,230],[1080,ct+2*lh-12]],{stroke:BLUE,strokeWidth:3});
text('reused',1010,180,38,'middle',BLUE);
// two test nodes
highlight(330,690,1340,290);
rect(350,700,1300,110); text('non_negative_int_order_payments_total_amount',1000,770,40);
rect(350,860,1300,110); text('non_negative_int_order_payments_payment_count',1000,930,40);
arrow([[1480,ct+2*lh-12],[1690,300],[1730,560],[1665,750]],{strokeWidth:2.6});
arrow([[1480,ct+5*lh-12],[1800,480],[1850,760],[1680,905]],{strokeWidth:2.6});
text('2 test nodes',60,850,40,'start',GREY);
signature();
