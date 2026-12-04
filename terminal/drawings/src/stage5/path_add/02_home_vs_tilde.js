// size: 2000x900
const ck=(x,y)=>{line(x,y,x+35,y+45,{strokeWidth:5});line(x+35,y+45,x+95,y-45,{strokeWidth:5});};
line(1000,60,1000,820,{strokeWidth:2.2});
text('"$HOME/tl-bin"',500,130,70); text('"~/tl-bin"',1500,130,70);
arrow([[500,175],[470,230],[500,290]],{stroke:BLUE,strokeWidth:3.4}); arrow([[1500,175],[1470,230],[1500,290]],{strokeWidth:3});
highlight(100,330,800,210);
text('Mac:  /Users/sam/tl-bin',500,420,56); text('WSL:  /home/sam/tl-bin',500,510,56);
text('~/tl-bin',1500,420,60); text('the ~ stays a plain ~',1500,510,52);
ck(400,650); text('folder found',560,690,60,'start');
line(1300,610,1380,690,{strokeWidth:5}); line(1380,610,1300,690,{strokeWidth:5}); text('not found',1430,690,60,'start');
signature();
