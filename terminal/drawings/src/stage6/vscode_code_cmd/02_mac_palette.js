// size: 2000x1000
text('1. in VS Code, press',500,110,52);
[['Cmd',150],['Shift',420],['P',690]].forEach(([k,x])=>{rect(x,150,k==='P'?110:230,110,{strokeWidth:2.6}); text(k,x+(k==='P'?55:115),225,52);});
// palette
rect(150,350,1300,480); text('Command Palette',800,320,44);
rect(180,380,1240,90,{strokeWidth:2.2}); text('> shell command',210,445,52,'start');
text('Shell Command: Uninstall',210,590,42,'start','#666');
highlight(180,625,1240,100);
text("Shell Command: Install 'code' command in PATH",210,695,42,'start');
arrow([[1590,590],[1520,650],[1440,675]],{stroke:BLUE});
text('2. pick this',1750,560,48);
// new tab
text('3. open a NEW tab',1750,760,48); 
text('$ code --version',1750,850,52);
signature();
