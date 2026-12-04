// size: 2000x1000
// out: ../learn_airflow/lessons/img/dag_unit_test_no_live_airflow.png
// Reader gets: dag unit tests run with plain pytest on the host, with no scheduler or database; anything that needs them gets mocked.
// left: what a unit test needs
const ct=frame(60,90,900,600,'terminal','host python');
text('pytest exercises/dag_unit_test.py -v',100,ct+80,38,'start');
text('imports the dag',100,ct+190,44,'start',GREY);
const cx=[260,510,760], cy=ct+330;
cx.forEach((x,i)=>{ell(x,cy,140,100);text(['e','t','l'][i],x,cy+16,50);});
arrow([[335,cy],[385,cy-10],[435,cy]],{strokeWidth:2.4});
arrow([[585,cy],[635,cy-10],[685,cy]],{strokeWidth:2.4});
text('checks its shape',100,ct+470,44,'start',GREY);
// right: what it does not need
rect(1100,90,840,400,{strokeWidth:2.2,strokeLineDash:[14,12]});
text('live airflow',1140,150,44,'start',GREY);
rect(1160,220,330,130);text('scheduler',1325,300,48);
cyl(1600,200,260,190);text('metadata',1730,320,40);text('db',1730,365,40);
highlight(1280,560,460,90);
text('not needed',1510,625,60);
arrow([[1300,600],[1240,560],[1250,500]],{strokeWidth:2.4});
// mock the leftovers
text('Variable.get()',1150,840,46,'start');
text('a hook',1150,910,46,'start');
arrow([[1500,860],[1560,830],[1620,860]],{stroke:BLUE,strokeWidth:3});
text('mock it',1640,880,52,'start');
signature();
