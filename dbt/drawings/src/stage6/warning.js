// size: 2000x960
// out: images/stage6/severity_warn/warning.png
// Reader gets: a test set to warn still reports its failures, but as a WARNING next to the blocking ERROR.
text('adjust tests severity',1000,100,80);
const out=[
  "Completed with 1 error and 1 warning:",
  "",
  "Failure in test unique_dim_users_user_id (models/dim_users.yml)",
  "  Got 1 result, configured to fail if ≠ 0",
  "",
  "Warning in test not_null_dim_users_user_id (models/dim_users.yml)",
  "Got 1 result, configured to warn if ≠ 0",
  "",
  "Done. PASS=1 WARN=1 ERROR=1 SKIP=0 TOTAL=3",
];
const x=40,y=170,w=1440,lh=64,ct=frame(x,y,w,out.length*lh+120,'terminal')+80;
highlight(x+20,ct+5*lh-48,w-40,2*lh+8);     // the warned test: reported, not blocking
out.forEach((s,i)=>text(s,x+40,ct+i*lh,38,'start'));
// labels to the right of the matching lines
const tag=(yc,label)=>{rect(1530,yc-55,430,110);text(label,1780,yc+20,52);};
tag(ct+2.5*lh-14,'ERROR'); line(1560,ct+2.5*lh-50,1610,ct+2.5*lh+22,{strokeWidth:4});line(1610,ct+2.5*lh-50,1560,ct+2.5*lh+22,{strokeWidth:4});
tag(ct+5.5*lh-14,'WARNING');
const wy=ct+5.5*lh-14; line(1585,wy-42,1550,wy+30,{strokeWidth:3});line(1585,wy-42,1620,wy+30,{strokeWidth:3});line(1550,wy+30,1620,wy+30,{strokeWidth:3});
text('!',1585,wy+22,40);
signature();
