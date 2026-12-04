// size: 2000x1160
// out: images/stage0/what_is_dbt/dbt_give_da_power.png
// Reader gets: RJMetrics built dbt to hand transformation power to data analysts.
person(330,1050,{pose:'point',mood:'happy',look:1,s:0.85,to:[960,700]});
text('RJMetrics',330,330,56);
// speech bubble
highlight(615,165,345,150);                     // the pitch: power moves to analysts
ell(785,235,560,250);
curve([[620,330],[560,400],[470,440]],{strokeWidth:3});
curve([[680,345],[580,410],[470,440]],{strokeWidth:3});
lines(['I give you','the power'],785,220,58,64,'middle');
// five data analysts, back row first so the front row sits on top
[[1270,890],[1590,890],[1110,1050],[1430,1050],[1750,1050]].forEach(([x,g])=>{
  person(x,g,{s:0.5,mood:'happy',look:-1});
  text('DA',x,g-420,50);
});
signature();
