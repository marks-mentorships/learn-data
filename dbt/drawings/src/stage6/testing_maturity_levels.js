// size: 2000x1150
// out: images/stage6/advanced_testing_overview/testing_maturity_levels.png
// Reader gets: testing maturity climbs from L1 (no tests) to L5; Stage 3 left you at L3 and Stage 6 is the step up to L4.
text('5 levels of testing maturity',1000,100,80);
const lv=[
  ['L1','infancy',['no tests']],
  ['L2','toddlerhood',['PK tests:','unique + not_null']],
  ['L3','childhood',['~5 tests per model,','FKs + enums']],
  ['L4','adolescence',['package tests,','custom generic']],
  ['L5','adulthood',['severity tuning,','store_failures,','freshness']],
];
const bw=350,g=22,x0=(2000-5*bw-4*g)/2,yb=1040;
const topY=i=>880-i*140;
highlight(x0+3*(bw+g)-15,topY(3)-15,bw+30,190);      // L4: where Stage 6 takes you
lv.forEach(([l,n,d],i)=>{const x=x0+i*(bw+g),y=topY(i);
  rect(x,y,bw,yb-y);
  text(l,x+bw/2,y+68,56); text(n,x+bw/2,y+125,40);
  lines(d,x+bw/2,y-30-(d.length-1)*44,36,44,'middle',GREY);
});
const x3=x0+2*(bw+g);
text('you are here',x3+bw/2,topY(2)+300,42);
text('after stage 3',x3+bw/2,topY(2)+350,36,'middle',GREY);
arrow([[x3+bw/2+60,topY(2)+250],[x3+bw+40,topY(2)+200],[x0+3*(bw+g)+bw/2,topY(3)+160]],{stroke:BLUE,strokeWidth:3.4});
text('stage 6',x0+3*(bw+g)+bw/2,topY(3)+420,46,'middle',BLUE);
signature();
