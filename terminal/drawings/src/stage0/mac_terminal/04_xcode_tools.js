// size: 2000x1000
const box=(x,y,w,h,s,sz=54,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle');};
// the bundle
highlight(110,150,700,410);
rect(130,170,660,380,{strokeWidth:3.6});
text('command line tools',460,240,56);
box(200,290,220,100,'git',60); box(480,290,220,100,'make',60);
text('...and more',460,480,52,'middle','#666');
text('free from apple',460,620,52);
// steps
text('$ xcode-select --install',1000,230,50,'start');
arrow([[1300,260],[1290,320],[1300,370]],{strokeWidth:2.8});
rect(1050,390,760,170,{strokeWidth:3.2});
text('install',1200,490,60); text('agree',1500,490,60);
line(1340,420,1342,530,{strokeWidth:2,roughness:2});
text('wait a few minutes',1430,610,48,'middle','#666');
arrow([[1430,640],[1420,690],[1430,740]],{strokeWidth:2.8,stroke:BLUE});
text('$ xcode-select -p',1000,800,50,'start');
text('/Library/Developer/CommandLineTools',1000,870,50,'start');
text('$ git --version',1000,940,50,'start');
signature();
