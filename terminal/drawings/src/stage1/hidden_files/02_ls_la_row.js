// size: 2000x800
const cols=[[620,'permissions'],[860,'links'],[1010,'owner'],[1170,'group'],[1320,'size'],[1540,'date'],[1810,'name']];
cols.forEach(([x,l])=>text(l,x,150,42,'middle','#666'));
highlight(1675,215,300,290);
const r1=['drwxr-xr-x','3','sam','staff','96','Mar  3 10:12','photos'];
const r2=['-rw-r--r--','1','sam','staff','118','Mar  3 10:11','notes.txt'];
[[300,r1],[430,r2]].forEach(([y,r])=>r.forEach((v,i)=>text(v,cols[i][0],y,48)));
ell(510,282,44,76,{strokeWidth:3.2,stroke:BLUE});
ell(510,412,44,76,{strokeWidth:3.2});
text('folder',200,300,64,'middle'); text('file',200,430,64,'middle');
arrow([[300,290],[400,275],[470,282]],{strokeWidth:2.6,stroke:BLUE});
arrow([[290,420],[380,415],[470,412]],{strokeWidth:2.6});
text('first letter: d or -',900,640,58);
text('name goes last',1760,580,46,'middle','#555');
signature();
