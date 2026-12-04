// size: 2000x900
const x0=500,cw=110;
const A=['-','r','w','-','r','-','-','r','-','-'], B=['-','r','w','x','r','-','x','r','-','x'];
text('before',420,245,56,'end'); text('after',420,675,56,'end');
highlight(x0-15,590,10*cw+10,125);
A.forEach((c,i)=>{rect(x0+i*cw,170,90,90);text(c,x0+i*cw+45,238,64);});
B.forEach((c,i)=>{rect(x0+i*cw,610,90,90);text(c,x0+i*cw+45,678,64);});
text('script.sh',x0+5*cw-10,130,50);
text('locked',x0+10*cw+40,235,48,'start');
text('runs',x0+10*cw+40,675,48,'start');
arrow([[560,310],[520,430],[560,545]],{stroke:BLUE,strokeWidth:3.4});
text('$ chmod +x script.sh',1050,460,60);
signature();
