const dot=(x,y,r=18)=>ell(x,y,r*2,r*2,{fill:INK,fillStyle:'solid',strokeWidth:1.5});
// size: 2000x950
const box=(x,y,w,h,s,sz=50,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
box(790,110,420,90,'find_the_secret',50);
const cx=[500,900,1300,1700];
['lobby','garden','basement','roof'].forEach((n,i)=>{line(1000,202,cx[i],400,{strokeWidth:2.6});});
highlight(350,390,300,120);
['lobby','garden','basement','roof'].forEach((n,i)=>box(cx[i]-130,400,260,90,n));
text('you are here',500,570,52);
arrow([[470,385],[470,260],[780,160]],{strokeWidth:3.2});
dot(375,262,14);dot(405,262,14);
arrow([[1220,160],[1700,230],[1700,385]],{strokeWidth:3.2,stroke:BLUE});
text('roof',1520,300,60);
text('../roof',1000,780,110);
text('up one, then into roof',1000,860,52,'middle','#666');
signature();
