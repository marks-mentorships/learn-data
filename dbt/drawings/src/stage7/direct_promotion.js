// size: 2000x900
// out: images/stage7/deployment_patterns/direct_promotion.png
// Reader gets: in direct promotion every feature branch opens a PR straight into main, next to separate dev and prod databases.
const PR=(x,y)=>{ell(x,y,76,76,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text('PR',x,y+12,34);};
const ok=(x,y)=>{ell(x,y,52,52,{strokeWidth:2});curve([[x-12,y],[x-3,y+10],[x+13,y-10]],{strokeWidth:2.6});};
const branch=pts=>curve(pts,{strokeWidth:4});
const ym=480;
highlight(110,ym-24,1200,48);                  // main is the only long-lived branch
line(120,ym,1300,ym+2,{strokeWidth:5});
branch([[520,ym],[535,365],[560,362],[700,365],[712,380],[722,ym-38]]);
branch([[575,ym],[590,300],[615,297],[770,300],[785,330],[795,ym]]);
branch([[848,ym-30],[852,365],[870,362],[915,365],[925,380],[931,ym-38]]);
PR(722,ym); PR(846,ym); PR(931,ym);
ok(722,ym+75); ok(793,ym+75); ok(931,ym+75);
text('feature_a',380,345,56); text('feature_b',690,240,56); text('feature_c',1060,320,56);
text('main/master/prod',710,650,58);
cyl(1560,180,320,190); text('dev',1720,310,54);
cyl(1560,530,320,190); text('prod',1720,660,54);
signature();
