// size: 2000x1050
// out: images/stage6/custom_generic_test/generic_vs_singular_folder.png
// Reader gets: singular tests sit in tests/, but a {% test %} block must sit in tests/generic/ or dbt reads it as a broken singular test.
const folder=(x,y)=>{rect(x,y-30,64,46,{strokeWidth:2.4});line(x,y-30,x+22,y-42,{strokeWidth:2.2});line(x+22,y-42,x+34,y-30,{strokeWidth:2.2});};
const page=(x,y)=>{rect(x+8,y-42,44,56,{strokeWidth:2.4});line(x+16,y-24,x+44,y-24,{strokeWidth:1.6});line(x+16,y-10,x+44,y-10,{strokeWidth:1.6});};
const lh=125, y0=120;
highlight(200,y0+2*lh-60,760,2*lh+20);     // tests/generic/ holds the {% test %} file
folder(100,y0); text('tests/',190,y0,50,'start');
line(130,y0+25,132,y0+3*lh-20,{strokeWidth:1.8,stroke:GREY});
page(220,y0+lh); text('assert_no_negative_payment_totals.sql',300,y0+lh,42,'start');
folder(220,y0+2*lh); text('generic/',310,y0+2*lh,50,'start');
line(250,y0+2*lh+25,252,y0+3*lh-20,{strokeWidth:1.8,stroke:GREY});
page(340,y0+3*lh); text('non_negative.sql',420,y0+3*lh,46,'start');
// what each one is
text('singular: a plain select',1160,y0+lh,42,'start');
text('one model, one check',1160,y0+lh+55,36,'start',GREY);
text('custom generic:',1160,y0+3*lh-40,42,'start');
text('{% test non_negative(...) %}',1160,y0+3*lh+15,40,'start');
text('called from yaml by name',1160,y0+3*lh+68,36,'start',GREY);
// the common mistake
const by=860;
ell(130,by-15,70,70,{strokeWidth:3}); line(112,by-33,148,by+3,{strokeWidth:3.4}); line(148,by-33,112,by+3,{strokeWidth:3.4});
text('tests/non_negative.sql',200,by,46,'start');
text("read as a singular test, so it errors",200,by+70,40,'start',GREY);
arrow([[730,by-20],[820,by-180],[700,y0+3*lh+40]],{stroke:BLUE,strokeWidth:3});
text('move it',860,by-120,40,'start',BLUE);
signature();
