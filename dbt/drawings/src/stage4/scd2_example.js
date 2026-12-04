// size: 2000x1120
// out: images/stage4/snapshot_scd2/scd2_example.png
// Reader gets: when Ann flips to Disabled, the snapshot closes her old row (valid_to = T+1) and appends a new one.
// table(x,y,title,colWidths,rows,blankRows): open table like a whiteboard, header rule + column rules
function table(x,y,title,ws,head,rows,blank){
  const rh=72, w=ws.reduce((a,b)=>a+b,0), hTop=y+30, hBot=hTop+80, end=hBot+(rows.length+blank)*rh;
  text(title,x,y,42,'start');
  line(x,hBot,x+w,hBot+2,{strokeWidth:2.6});
  let cx=x; ws.slice(0,-1).forEach(cw=>{cx+=cw;line(cx,hTop,cx+1,end,{strokeWidth:2.2});});
  if(blank===0)null;
  const mid=i=>x+ws.slice(0,i).reduce((a,b)=>a+b,0)+ws[i]/2;
  head.forEach((h,i)=>text(h,mid(i),hBot-24,38));
  rows.forEach((r,ri)=>r.forEach((c,i)=>text(c,mid(i),hBot+ri*rh+50,38)));
  return {rowY:ri=>hBot+ri*rh+4, rh};
}
const bw=[70,170,210], sw=[70,160,200,250,230];
const bx=230, sx=1060;
// changed row swipes go first so the ink sits on top
highlight(bx-10,640+30+80+72+6,bw.reduce((a,b)=>a+b)+20,64);
highlight(sx-10,640+30+80+2*72+6,sw.reduce((a,b)=>a+b)+20,64);
table(bx,110,'base table <T>',bw,['#','name','status'],[['1','John','Active'],['2','Ann','Active']],1);
table(sx,110,'snapshot <T>',sw,['#','name','status','valid_from','valid_to'],[['1','John','Active','T','NULL'],['2','Ann','Active','T','NULL']],1);
table(bx,640,'base table <T+1>',bw,['#','name','status'],[['1','John','Active'],['2','Ann','Disabled']],1);
table(sx,640,'snapshot <T+1>',sw,['#','name','status','valid_from','valid_to'],[['1','John','Active','T','NULL'],['2','Ann','Active','T','T+1'],['3','Ann','Disabled','T+1','NULL']],0);
[[300],[830]].forEach(([y])=>{line(720,y,1000,y+2,{strokeWidth:2,strokeLineDash:[12,10]});arrow([[1000,y+2],[1020,y+2],[1040,y+3]],{strokeWidth:2});text('snapshotted',870,y-18,38);});
arrow([[150,40],[148,560],[152,1080]],{stroke:BLUE,strokeWidth:3});
text('time',85,560,56,'middle',BLUE);
signature();
