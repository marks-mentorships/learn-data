// size: 2000x960
// out: images/stage6/dbt_expectations_install/expectations_three_steps.png
// Reader gets: add calogica/dbt_expectations to packages.yml, run dbt deps, then call its tests with the dbt_expectations. prefix.
const num=(x,y,n)=>{ell(x,y,70,70,{strokeWidth:2.6});text(n,x,y+16,44);};
const folder=(x,y)=>{rect(x,y-30,64,46,{strokeWidth:2.4});line(x,y-30,x+22,y-42,{strokeWidth:2.2});line(x+22,y-42,x+34,y-30,{strokeWidth:2.2});};
const code=['packages:','  - package: dbt-labs/dbt_utils','    version: [">=1.1.0", "<2.0.0"]','  - package: calogica/dbt_expectations','    version: [">=0.10.0", "<0.11.0"]'];
const lh=72, fx=120, ct=frame(fx,60,1040,code.length*lh+110,'editor','packages.yml')+70;
highlight(fx+20,ct+3*lh-55,1000,2*lh+10);          // the new package
lines(code,fx+40,ct,42,lh);
num(60,100,'1');
ell(fx+40+15*20.5,ct+3*lh-14,215,72,{stroke:BLUE,strokeWidth:3});
text('the org is calogica, not dbt-labs',fx+40,ct+5*lh+60,40,'start',BLUE);
// step 2: dbt deps
num(1270,100,'2');
text('$ dbt deps',1330,116,48,'start');
arrow([[1380,160],[1360,220],[1385,270]],{strokeWidth:2.6});
folder(1330,340); text('dbt_packages/',1420,340,46,'start');
line(1360,365,1362,560,{strokeWidth:1.8,stroke:GREY});
folder(1430,450); text('dbt_utils/',1520,450,44,'start');
folder(1430,560); text('dbt_expectations/',1520,560,44,'start');
// step 3: call with the prefix
num(60,770,'3');
text('dbt_expectations.expect_column_values_to_be_between',120,786,46,'start');
line(120,810,505,813,{strokeWidth:3});
text('prefix required',120,870,38,'start',GREY);
signature();
