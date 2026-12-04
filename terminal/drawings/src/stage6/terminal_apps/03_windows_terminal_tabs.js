// size: 2000x1000
rect(160,120,1100,700); line(160,230,1260,230,{strokeWidth:2});
// tab
rect(190,150,300,80,{strokeWidth:2.4}); text('Ubuntu',340,208,50);
text('+',560,208,64); text('v',680,205,48);
// dropdown
rect(600,250,560,300,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});
text('PowerShell',880,330,50); text('Command Prompt',880,420,50);
highlight(620,440,520,90);
text('Ubuntu',880,505,54);
arrow([[1200,490],[1330,500],[1420,480]],{stroke:BLUE}); text('pick this one',1450,500,50,'start');
text('$ _',200,720,56,'start');
text('Ctrl + Shift + T',1500,230,56); text('new tab',1500,295,46);
text('Ctrl + Shift + D',1500,700,56); text('second Ubuntu tab',1500,765,46);
text('the + opens a tab, the arrow picks the shell',710,900,46);
signature();
