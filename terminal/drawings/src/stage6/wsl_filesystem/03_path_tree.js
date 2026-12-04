// size: 2000x1200
function node(x,y,s,w=260){rect(x-w/2,y-45,w,90,{strokeWidth:2.4}); text(s,x,y+18,46);}
function link(x1,y1,x2,y2){line(x1,y1+45,x2,y2-45,{strokeWidth:2.4});}
highlight(350,615,340,130);
node(1000,120,'/',140);
node(520,300,'home'); node(1480,300,'mnt');
node(520,480,'sam'); node(1480,480,'c');
node(520,660,'projects'); node(1480,660,'Users');
node(1480,840,'sam'); node(1480,1020,'Documents',320);
link(1000,120,520,300);link(1000,120,1480,300);link(520,300,520,480);link(1480,300,1480,480);link(520,480,520,660);link(1480,480,1480,660);link(1480,660,1480,840);link(1480,840,1480,1020);
text('~ = /home/sam',680,500,44,'start');
arrow([[350,800],[300,740],[330,700]]);
text('keep projects here',100,880,50,'start');
text('fast',100,950,60,'start');
text('windows files',1650,495,42,'start'); text('(the C: drive)',1650,550,38,'start','#666');
text('slow from ubuntu',1650,1040,40,'start');
signature();
