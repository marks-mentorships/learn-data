// size: 2000x1050
// out: images/stage4/incremental_basic/incremental_strategy.png
// Reader gets: each run only takes source rows newer than the cut-off (latest processed - 3 days) and adds them to {{this}}.
const yc=430, ym=590, yt=110, yb=900;   // cut-off line, most-recent line, bar top, bar bottom
highlight(1210,yc-10,270,yb-yc+20);        // the new records: all an incremental run touches
rect(680,yt,240,yb-yt); text('source',800,260,50);
rect(960,yt,240,ym-yt); lines(['existing','model','{{this}}'],985,210,48,62);
rect(1230,yc,240,yb-yc); lines(['new','records'],1255,700,48,62);
rect(1550,yt,240,ym-yt); lines(['existing','model','{{this}}'],1575,210,48,62);
rect(1670,yc,240,yb-yc,{fill:'#fff',fillStyle:'solid'}); lines(['new','records'],1695,700,48,62);
line(600,yc,1960,yc-4,{strokeWidth:2.4}); line(600,ym,1960,ym-4,{strokeWidth:2.4});
lines(['cut off time','= most recently processed data','   − 3 days'],20,300,35,44);
lines(['most recently processed data','= select max(max_collector_tstamp)','   from {{this}}'],20,650,35,44);
curve([[640,yc+8],[620,yc+20],[625,(yc+ym)/2-10],[605,(yc+ym)/2],[625,(yc+ym)/2+10],[620,ym-20],[640,ym-8]],{stroke:BLUE,strokeWidth:3});
text('3 days',590,(yc+ym)/2+14,40,'end',BLUE);
signature();
