// size: 2000x1000
function pane(x,y,w,h){rect(x,y,w,h,{strokeWidth:2.4}); text('$ _',x+30,y+70,52,'start');}
text('iTerm2',1000,90,60);
// side by side
text('Cmd + D',480,200,60);
rect(100,250,760,560); line(100,310,860,310,{strokeWidth:2});
pane(120,330,350,460); pane(490,330,350,460);
text('side by side',480,890,48);
// top / bottom
text('Cmd + Shift + D',1500,200,60);
highlight(1130,330,740,230);
rect(1120,250,760,560); line(1120,310,1880,310,{strokeWidth:2});
pane(1140,330,720,210); pane(1140,560,720,230);
text('top and bottom',1500,890,48);
signature();
