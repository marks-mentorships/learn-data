// size: 2000x900
person(300,860,{pose:'point',look:1,mood:'happy',to:[690,420]});
rect(700,100,1200,600,{strokeWidth:3.6});
text('$',790,280,90,'start','#999');
text('echo hello',920,280,90,'start');
text('hello',920,540,90,'start');
// cross out the dollar
line(775,215,845,285,{strokeWidth:3.4}); 
text("don't type it",1010,390,50,'middle','#555');
arrow([[930,350],[860,320],[820,300]],{strokeWidth:2.6});
highlight(900,200,520,110);
text('you type',1160,160,50);
rect(1500,200,300,110,{strokeWidth:3});
text('enter',1650,275,64);
arrow([[1440,255],[1470,262],[1495,258]],{strokeWidth:2.6});
text('terminal answers',1500,590,50,'middle');
arrow([[1285,580],[1200,590],[1130,540]],{strokeWidth:2.6,stroke:BLUE});
signature();
