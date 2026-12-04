// size: 2000x1000
// out: images/stage7/multi_target_profile/indirect_promotion.png
// Reader gets: in indirect promotion features merge into qa first, and only a gated PR from qa reaches main, with dev, qa and prod databases.
const PR=(x,y)=>{ell(x,y,76,76,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text('PR',x,y+12,34);};
const ok=(x,y)=>{ell(x,y,52,52,{strokeWidth:2});curve([[x-12,y],[x-3,y+10],[x+13,y-10]],{strokeWidth:2.6});};
const branch=pts=>curve(pts,{strokeWidth:4});
const ym=700, yq=460;
highlight(1145,ym-55,100,190);                 // the one gated PR from qa into main
line(140,ym,1300,ym+2,{strokeWidth:5});
curve([[270,ym],[320,ym-40],[350,yq+40],[390,yq],[1080,yq],[1120,yq+20],[1160,ym-80],[1195,ym-38]],{stroke:BLUE,strokeWidth:5});
branch([[530,yq],[540,350],[560,345],[700,347],[712,360],[728,yq-38]]);
branch([[585,yq],[600,280],[620,275],[775,278],[790,320],[800,yq-38]]);
branch([[858,yq],[862,350],[880,345],[925,348],[935,360],[940,yq-38]]);
PR(732,yq); PR(805,yq); PR(942,yq); PR(1195,ym);
ok(732,yq+75); ok(805,yq+75); ok(942,yq+75);
rect(1176,ym+75,40,34,{strokeWidth:2.6}); curve([[1182,ym+75],[1184,ym+52],[1196,ym+48],[1208,ym+52],[1210,ym+75]],{strokeWidth:2.6});
text('feature_a',390,335,56); text('feature_b',705,250,56); text('feature_c',1080,320,56);
text('qa',1200,yq+20,58,'start',BLUE);
text('main/master/prod',700,ym+90,58);
cyl(1620,80,300,190); text('dev',1770,210,54);
cyl(1620,380,300,190); text('qa',1770,510,54);
cyl(1620,680,300,190); text('prod',1770,810,54);
signature();
