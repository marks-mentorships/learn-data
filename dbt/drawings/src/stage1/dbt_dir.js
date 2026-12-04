// size: 2000x1180
// out: images/stage1/dbt_install/dbt_dir.png
// Reader gets: dbt init lays out one folder per kind of thing (models, seeds, tests...) plus dbt_project.yml.
const ct=frame(360,40,1280,1060,'editor','explorer');
const sz=46,lh=76,x0=420;
const folder=(x,yy,c=INK)=>{rect(x,yy-32,50,34,{strokeWidth:2,stroke:c});line(x,yy-32,x+18,yy-42,{strokeWidth:2,stroke:c});line(x+18,yy-42,x+26,yy-32,{strokeWidth:2,stroke:c});};
const file=(x,yy,c=INK)=>{rect(x+8,yy-40,32,44,{strokeWidth:2,stroke:c});line(x+16,yy-26,x+32,yy-26,{strokeWidth:1.4,stroke:c});line(x+16,yy-14,x+32,yy-14,{strokeWidth:1.4,stroke:c});};
const rows=[
  ['dbt_project','open'],
  ['analyses','dir'],['dbt_packages','dir',GREY],['logs','dir',GREY],['macros','dir'],['models','dir'],
  ['seeds','dir'],['snapshots','dir'],['tests','dir'],
  ['.gitignore','file',GREY],['dbt_project.yml','file'],['README.md','file'],
];
let y=ct+70;
rows.forEach(([n,k,c=INK],i)=>{
  const yy=y+i*lh, ind=k==='open'?0:60;
  if(n==='models')highlight(x0+ind+20,yy-50,330,68);
  if(k==='open')text('⌄',x0+8,yy-10,40);
  else if(k==='dir')text('›',x0+ind+8,yy,44,'middle',c);
  if(k==='file')file(x0+ind+50,yy,c);else folder(x0+ind+40,yy,c);
  text(n,x0+ind+110,yy,sz,'start',c);
});
ell(1580,ct+50,14,14,{fill:GREY,fillStyle:'solid',strokeWidth:1});      // unsaved dot
text('2',1580,ct+70+10*lh,40,'middle',GREY);                              // problems badge
text('you write models here',1100,ct+70+5*lh,42);
arrow([[880,ct+70+5*lh-14],[820,ct+70+5*lh-30],[760,ct+70+5*lh-18]],{stroke:BLUE,strokeWidth:3});
signature();
