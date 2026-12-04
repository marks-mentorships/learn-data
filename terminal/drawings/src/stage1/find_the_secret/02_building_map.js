// size: 2000x950
const box=(x,y,w,h,s,sz=46,o)=>{rect(x,y,w,h,o);text(s,x+w/2,y+h/2+sz*0.33,sz,'middle',o&&o.stroke==='#999'?'#999':INK);};
box(790,90,420,90,'find_the_secret',50);
const cx=[520,900,1300,1700];
['lobby','garden','basement','roof'].forEach((n,i)=>{line(1000,182,cx[i],320,{strokeWidth:2.6});box(cx[i]-130,320,260,90,n,50);});
line(1000,182,170,320,{strokeWidth:2.6}); box(40,320,260,90,'README.txt',46);
// children
line(520,412,315,500,{strokeWidth:2.6}); box(200,500,230,90,'visible.txt',42);
highlight(455,490,250,110);
line(520,412,575,500,{strokeWidth:2.6,stroke:'#999'}); box(460,500,230,90,'.?????',46,{stroke:'#999',strokeLineDash:[12,10]});
text('start here',575,690,54);
arrow([[575,650],[575,625],[575,607]],{strokeWidth:2.6,stroke:BLUE});
line(900,412,900,500,{strokeWidth:2.6}); box(750,500,300,90,'greenhouse');
line(1300,412,1300,500,{strokeWidth:2.6}); box(1150,500,300,90,'note.txt');
line(1700,412,1700,500,{strokeWidth:2.6}); box(1550,500,300,90,'view.txt');
text('dashed = hidden',1500,800,54,'middle','#666');
signature();
