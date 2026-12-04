// size: 2000x1300
// out: images/stage0/dbt_flavors/dbt_fusion_authoring.png
// Reader gets: dbt Fusion keeps dbt's familiar authoring layer and swaps the engine underneath for SDF's Rust-based one.
const F=36;
const name=(s,x,y,w)=>{rect(x,y,w,64,{strokeWidth:2.6});text(s,x+w/2,y+46,44);};
// outer frame + header
rect(60,40,1880,1170,{strokeWidth:3});
line(60,140,1940,140,{strokeWidth:2.4});
name('dbt',90,58,110);
text('familiar authoring layer, powerful new engine',1900,108,50,'end');
// left panel: today's dbt (top) and SDF (bottom)
rect(130,170,1000,1010,{strokeWidth:2.6});
line(130,680,1130,680,{strokeWidth:2,strokeLineDash:[10,10]});
name('dbt',160,200,110);
ell(440,450,440,440);ell(440,450,180,180);
text('authoring layer',440,345,F);text('engine',440,462,F);
text('dbt authoring layer',700,420,42,'start');
lines(['the battle tested','standard for modern','data development'],700,475,F,46,'start',GREY);
name('SDF',160,695,120);
ell(440,930,440,440);ell(440,930,180,180);
text('authoring layer',440,825,F);text('engine',440,935,F);
text('SDF engine',690,840,42,'start');
lines(['modern, Rust-based,','best in breed technology'],690,895,34,44,'start',GREY);
// right panel: dbt Fusion
rect(1200,370,670,640,{strokeWidth:2.6});
name('dbt',1740,390,110);
const fx=1530,fy=720;
highlight(fx-92,fy-38,184,100);
ell(fx,fy,460,460);ell(fx,fy,210,210);
lines(['dbt','authoring layer'],fx,fy-175,F,40,'middle');
lines(['dbt Fusion','engine'],fx,fy+5,F,40,'middle');
// connectors: authoring layer carries over, engine comes from SDF
ell(440,240,16,16,{fill:INK,fillStyle:'solid'});
line(440,240,fx,240,{strokeWidth:2.6});line(fx,240,fx,505,{strokeWidth:2.6});
ell(fx,510,16,16,{fill:INK,fillStyle:'solid'});
ell(440,975,16,16,{fill:BLUE,fillStyle:'solid',stroke:BLUE});
line(440,975,fx,975,{strokeWidth:2.8,stroke:BLUE});
arrow([[fx,975],[fx+3,900],[fx,830]],{strokeWidth:2.8,stroke:BLUE});
signature();
