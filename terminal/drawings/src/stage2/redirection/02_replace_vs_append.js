// size: 2000x1000
const f=(x,y,w,h)=>rect(x,y,w,h);
// row 1: >
text('$ echo second > a.txt',1000,100,56);
f(150,160,380,170); text('first',340,265,60); text('a.txt',340,385,44);
arrow([[600,250],[800,210],[1000,250]],{stroke:BLUE,strokeWidth:3.4});
text('replaces',800,165,48,'middle',BLUE);
f(1100,160,380,170); text('second',1290,265,60); text('a.txt',1290,385,44);
text('first is gone',1700,260,48);
// divider
line(100,470,1900,470,{strokeWidth:2,roughness:2.5});
// row 2: >>
text('$ echo second >> a.txt',1000,560,56);
f(150,610,380,230); text('first',340,715,60); text('a.txt',340,900,44);
arrow([[600,730],[800,690],[1000,730]],{strokeWidth:3.2});
text('adds to the end',800,650,48);
highlight(1110,745,360,100);
f(1100,610,380,230); text('first',1290,715,60); text('second',1290,810,60); text('a.txt',1290,900,44);
text('first is kept',1700,740,48);
signature();
