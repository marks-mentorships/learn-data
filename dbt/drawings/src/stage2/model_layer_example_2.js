// size: 2000x1400
// out: images/stage2/naming_conventions/model_layer_example_2.png
// Reader gets: each layer of the pipeline gets its own kind of test, from freshness on sources to unit tests on marts.
text('example pipeline: where should tests go?',1000,110,80);
const cw=470, cx=[30,510,990,1470], ty0=170, ch=1110;
const cols=[
 ['sources',['source freshness','unique tests','not null tests']],
 ['staging',['clean up nulls,','dupes, outliers','accepted range','sequential values']],
 ['intermediate',['unique tests','not null tests','*on new or grain-','protecting columns','only']],
 ['marts',['unit tests','singular tests','mutually exclusive','ranges']]];
highlight(cx[2]+20,ty0+218,430,150);
cols.forEach(([h,ls],i)=>{rect(cx[i],ty0,cw,ch,{strokeWidth:3}); text(h,cx[i]+30,ty0+75,54,'start');
  lines(ls,cx[i]+30,ty0+140,38,48,'start',INK);});
const bw=330,bh=90;
const box=(i,y)=>{rect(cx[i]+(cw-bw)/2,y,bw,bh,{fill:'#fff',fillStyle:'solid'});return [cx[i]+(cw-bw)/2,y];};
const srcY=[600,740,880,1020], intY=[670,950], martY=810;
srcY.forEach(y=>{const [a]=box(0,y),[b]=box(1,y);arrow([[a+bw+8,y+bh/2],[a+bw+60,y+bh/2-4],[b-8,y+bh/2]],{strokeWidth:2.8});});
intY.forEach(y=>box(2,y)); box(3,martY);
const sx=cx[1]+(cw+bw)/2+8, ix=cx[2]+(cw-bw)/2-8;
[[0,0],[1,0],[2,1],[3,1]].forEach(([s,t])=>arrow([[sx,srcY[s]+bh/2],[(sx+ix)/2,(srcY[s]+intY[t])/2+bh/2+6],[ix,intY[t]+bh/2]],{strokeWidth:2.8}));
const ix2=cx[2]+(cw+bw)/2+8, mxl=cx[3]+(cw-bw)/2-8;
intY.forEach(y=>arrow([[ix2,y+bh/2],[(ix2+mxl)/2,(y+martY)/2+bh/2+6],[mxl,martY+bh/2]],{strokeWidth:2.8}));
signature();
