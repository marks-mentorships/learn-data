// size: 2000x1000
const folder=(x,y,w,h)=>{rect(x,y,w*0.34,36);rect(x,y+28,w,h-28);};
const panel=(x,title,cmd)=>{text(title,x+280,110,56);text(cmd,x+280,185,46);rect(x,220,560,560);};
panel(70,'before','');
panel(720,'after cp','$ cp todo.txt archive/');
panel(1370,'after mv','$ mv todo.txt archive/');
// before
text('todo.txt',200,350,48,'start'); folder(110,440,260,170); text('archive',240,680,48);
// after cp
text('todo.txt',850,350,48,'start'); folder(760,440,260,170); text('archive',890,680,48);
text('todo.txt',890,555,40);
// after mv
highlight(1420,480,240,125);
folder(1410,440,260,170); text('archive',1540,680,48);
text('todo.txt',1490,555,40);
text('todo.txt',1500,350,48,'start');
line(1490,330,1680,332,{strokeWidth:3,roughness:2});
text('gone',1760,350,44,'start');
text('two copies',1000,850,54,'middle',BLUE);
arrow([[1000,815],[1015,805],[1000,795]],{stroke:BLUE,strokeWidth:3});
text('one file, new place',1650,850,54);
signature();
