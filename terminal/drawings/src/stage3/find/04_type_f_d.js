// size: 2000x1000
const folder=(x,y,w,h)=>{rect(x,y,w*0.38,40);rect(x,y+30,w,h-30);};
text('-type d',500,100,66); text('folders only',500,170,46);
text('$ find . -type d -name "archive"',500,270,44);
folder(350,330,200,140); text('archive',450,550,50);
highlight(280,620,440,90);
text('./logs/archive',500,690,50);
line(1000,110,1000,900,{strokeWidth:2,roughness:2.5});
text('-type f',1500,100,66); text('files only',1500,170,46);
text('$ find . -type f -name "*.log"',1500,270,44);
rect(1250,330,180,230); text('app.log',1340,620,44);
rect(1570,330,180,230); text('app-2023.log',1660,620,44);
text('./logs/app.log',1500,720,46);
text('./logs/archive/app-2023.log',1500,790,46);
signature();
