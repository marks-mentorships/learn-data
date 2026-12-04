// size: 2000x1200
// out: images/stage3/tests_intro/test_intro.png
// Reader gets: dbt has data tests (generic or custom) that check the data, and unit tests that check the logic.
text('types of dbt tests',1000,110,90);
const box=(x,y,w,h,head,body)=>{rect(x,y,w,h,{strokeWidth:3.2});text(head,x+w/2,y+90,58);lines(body,x+w/2,y+175,42,54,'middle');};
box(560,200,600,360,'data tests',['validate the accuracy,','consistency, and','completeness of your data']);
box(1370,200,580,360,'unit tests',['validate the logic in your','dbt models or macros']);
highlight(40,690,640,400);
box(60,710,600,360,'generic tests',['unique, not_null,','accepted_values,','relationships']);
box(970,710,600,360,'custom tests',['singular, user-defined','tests created for','specific use cases']);
arrow([[790,575],[640,620],[480,695]],{stroke:BLUE,strokeWidth:3.4});
arrow([[930,575],[1060,620],[1180,695]],{strokeWidth:3.4});
signature();
