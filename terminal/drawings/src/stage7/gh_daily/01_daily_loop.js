// size: 2000x900
// the daily loop: clone, branch+edit, push, pr create, pr list
const bx=[[100,150],[760,150],[1420,150],[1420,520],[760,520]];
const lab=[['1. get it','gh repo clone'],['2. change it','git switch -c'],['3. send it','git push'],['4. ask to merge','gh pr create'],['5. check','gh pr list']];
highlight(bx[3][0]-15,bx[3][1]-10,510,230); // the new command of this lesson
bx.forEach(([x,y],i)=>{
  rect(x,y,480,200,{});
  text(lab[i][0],x+240,y+65,44);
  text(lab[i][1],x+240,y+140,54);
});
text('edit + commit',1000,420,44);
arrow([[600,250],[650,235],[745,250]],{strokeWidth:3});
arrow([[1240,250],[1290,235],[1405,250]],{strokeWidth:3});
arrow([[1660,370],[1690,430],[1660,505]],{strokeWidth:3});
arrow([[1405,620],[1330,605],[1255,620]],{strokeWidth:3});
arrow([[745,640],[500,690],[250,650]],{stroke:BLUE,strokeWidth:3.4});
text('next change: start at 2',480,790,52);
signature();
