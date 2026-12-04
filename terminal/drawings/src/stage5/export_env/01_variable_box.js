// size: 2000x900
text('$ GREETING=hello',500,140,70);
arrow([[500,180],[470,240],[500,300]],{strokeWidth:3});
rect(230,330,540,260); rect(300,300,400,80,{fill:'#fff',fillStyle:'solid'}); text('GREETING',500,358,56);
highlight(400,430,200,110); text('hello',500,520,96);
text('$ echo $GREETING',1500,140,70);
arrow([[790,470],[1050,430],[1380,470]],{stroke:BLUE,strokeWidth:3.4});
text('hello',1500,500,96);
text('set: no $',500,720,56); text('read: $ in front',1500,720,56);
signature();
