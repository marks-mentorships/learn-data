// size: 2000x1540
// out: images/stage0/modern_data_team/analytics_engineer.png
// Reader gets: without an analytics engineer a CEO question bounces through six hand-offs; with one it takes three.
const dots=(x1,x2,y)=>line(x1,y,x2,y,{strokeWidth:2.4,strokeLineDash:[6,10],roughness:0.8});
function timeline(y,ppl,xEnd){
  arrow([[110,y],[(110+xEnd)/2,y-4],[xEnd,y]],{strokeWidth:2.6});
  text('time',(110+xEnd)/2,y-20,38);
  const gy=y+430;
  ppl.forEach((p,i)=>{
    const x=170+i*330;
    lines(p.q,x,y+80,36,43,'middle');
    person(x,gy,{s:0.3,mood:p.mood||'neutral'});
    lines(p.role,x,gy+50,38,42,'middle',GREY);
    if(i)dots(x-330+70,x-70,gy-110);
  });
}
text('without analytics engineers',60,90,64,'start');
text('redundant communication, lack of ownership, & delayed timelines',60,150,40,'start',GREY);
timeline(230,[
  {q:['asks','question'],role:['CEO']},
  {q:['indecisive on','definitions and','location of data'],role:['analyst'],mood:'unsure'},
  {q:['is this what',"you're looking",'for?'],role:['engineer']},
  {q:['hmm...looks','good to me'],role:['analyst']},
  {q:['wait, I need','more data'],role:['analyst'],mood:'unsure'},
  {q:["oh, we don't",'have that data'],role:['engineer'],mood:'unsure'},
],1880);
text('with analytics engineers',60,810,64,'start');
text('ownership of data model enables action',60,870,40,'start',GREY);
highlight(375,1385,250,100);                    // the new role that shortens the loop
timeline(950,[
  {q:['asks','question'],role:['CEO']},
  {q:['we can answer',"that. here's the",'data'],role:['analytics','engineer'],mood:'happy'},
  {q:['answers question','with insightful','dashboard'],role:['analyst'],mood:'happy'},
],1000);
['faster communication','improved documentation','enhanced collaboration'].forEach((t,i)=>{
  const y=1080+i*90;
  curve([[1170,y-18],[1185,y],[1215,y-40]],{strokeWidth:3.4,stroke:i===0?INK:INK});
  text(t,1250,y,48,'start');
});
signature();
