// size: 2000x780
// out: images/stage1/profiles_yml/example_profile.png
// Reader gets: profiles.yml names the profile, picks a target, and points the duckdb adapter at a file path.
const ct=frame(20,40,1960,650,'editor','dbt_project › profiles.yml');
const sz=36,lh=74,y0=ct+70,xn=70,xc=120,xm=800;
highlight(xc+90,y0+5*lh-38,580,58);                // the path: where the warehouse file lives
const rowsP=[
  ['dbt_project:','# ← matches the `profile:` field in dbt_project.yml'],
  ['  target: dev','# ← which output to use by default'],
  ['  outputs:',''],
  ['    dev:',''],
  ['      type: duckdb','# ← which adapter (must match an installed dbt-<adapter> package)'],
  ['      path: ../database/dev.duckdb','# ← relative to dbt_project/ → <repo-root>/database/dev.duckdb'],
  ['      threads: 4','# ← how many models to build in parallel'],
];
rowsP.forEach(([c,m],i)=>{const yy=y0+i*lh;
  text(String(i+1),xn,yy,sz,'end',GREY);text(c,xc,yy,sz,'start');if(m)text(m,xm,yy,34,'start',GREY);});
signature();
