// size: 2000x1000
// copy the code from the terminal, paste it in the browser
text('terminal',500,100,60);
rect(60,140,900,520,{});
text('! First copy your one-time code:',100,230,44,'start');
highlight(100,260,330,100);
text('A1B2-C3D4',120,335,70,'start');
text('Press Enter to open github.com',100,450,44,'start');
text('in your browser...',100,510,44,'start');
text('browser',1500,100,60);
rect(1040,140,900,720,{});
line(1040,230,1940,228,{strokeWidth:2.4});
text('github.com/login/device',1490,200,44);
text('Enter your one-time code',1490,330,52);
rect(1220,380,540,110,{});
text('A1B2-C3D4',1490,460,60);
rect(1330,560,320,90,{strokeWidth:2.8});
text('Continue',1490,625,48);
text('then: Authorize',1490,740,50);
arrow([[450,310],[700,320],[950,360],[1190,430]],{stroke:BLUE,strokeWidth:3.6});
text('paste it',830,285,56);
text('on wsl the browser may not open:',500,760,48);
text('open the url yourself in windows',500,820,48);
signature();
