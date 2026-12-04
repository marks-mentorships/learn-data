// size: 2000x1060
// out: images/stage0/modern_data_team/data_team_roles.png
// Reader gets: three roles split the data work, and the analytics engineer owns the clean, tested middle.
text('dbt & analytics engineering',1000,110,84);
const cols=[
  {head:'data engineers', items:[
    ['build custom data','ingestion integrations'],
    ['manage overall pipeline','orchestration'],
    ['develop and deploy machine','learning endpoints'],
    ['build and maintain the','data platform'],
    ['data warehouse performance','optimization']]},
  {head:'analytics engineers', items:[
    ['provide clean, transformed','data ready for analysis'],
    ['apply software engineering','practices to analytics code','(ex: version control, testing,','continuous integration)'],
    ['maintain data documentation','& definitions'],
    ['train business users on how','to use a data platform','data visualization tools']]},
  {head:'data analysts', items:[
    ['deep insights work (ex: why','did churn spike last month?','what are the best','acquisition channels?)'],
    ['work with business users','to understand data','requirements'],
    ['build critical dashboards'],
    ['forecasting']]},
];
const x0=60,cw=627,y0=190,hh=100,fs=37,lh=47;
highlight(x0+cw+8,y0+8,cw-16,hh-16);              // the new role this lesson is about
rect(x0,y0,cw*3,750); line(x0,y0+hh,x0+cw*3,y0+hh,{strokeWidth:2.6});
[1,2].forEach(i=>line(x0+i*cw,y0,x0+i*cw+2,y0+750,{strokeWidth:2.6}));
cols.forEach((c,ci)=>{
  const cx=x0+ci*cw; text(c.head,cx+cw/2,y0+66,52);
  let y=y0+hh+62;
  c.items.forEach(it=>{
    ell(cx+40,y-12,12,12,{fill:INK,fillStyle:'solid',strokeWidth:1.5});
    lines(it,cx+66,y,fs,lh); y+=it.length*lh+22;
  });
});
signature();
