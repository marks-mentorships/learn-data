// size: 2000x1050
// out: images/stage3/singular_test/singular_polarity_flip.png
// Reader gets: the where clause must find the violations; flipping < 0 to > 0 returns the 98 good rows and the test fails.
text('write the query that finds the bad rows',1000,100,78);
const col=(cx,where,what,rows,verdict,ok)=>{
  rect(cx-380,190,760,120); text(where,cx,268,52);
  text(what,cx,390,46,'middle',GREY);
  arrow([[cx,420],[cx+15,480],[cx,540]],{strokeWidth:2.6});
  text(rows,cx,630,70);
  text(verdict,cx-30,770,84);
  if(ok){curve([[cx+150,735],[cx+180,770],[cx+250,690]],{strokeWidth:5});}
  else {line(cx+95,700,cx+170,770,{strokeWidth:5});line(cx+95,770,cx+170,700,{strokeWidth:5});}
};
highlight(130,180,780,140);                          // the right predicate
col(520,'where total_amount < 0','finds the violations','0 rows','PASS',true);
col(1480,'where total_amount > 0','finds the good rows','98 of 99 rows','FAIL',false);
line(1000,200,1002,860,{strokeWidth:2,stroke:GREY,strokeLineDash:[12,14]});
text('Done. PASS=1 WARN=0 ERROR=0 SKIP=0 TOTAL=1',520,880,36,'middle',GREY);
arrow([[1180,960],[1260,930],[1330,800]],{stroke:BLUE,strokeWidth:3});
text('step 5: flip it to see the fail path',1150,980,40,'end',BLUE);
signature();
