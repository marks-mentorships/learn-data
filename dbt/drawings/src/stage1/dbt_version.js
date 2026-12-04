// size: 2000x850
// out: images/stage1/dbt_install/dbt_version.png
// Reader gets: dbt --version shows dbt-core installed under Core and the duckdb adapter under Plugins.
const ct=frame(40,40,1920,720,'terminal','dbt --version');
const x=90,y0=ct+75,lh=64,sz=44;
highlight(x+10,y0+2*lh-48,560,64);              // core installed
highlight(x+10,y0+6*lh-48,690,64);              // duckdb plugin
lines([
  '~/personal/project/learn_dbt main !1 ?1 ❯ dbt --version',
  'Core:',
  '  - installed: 1.11.8',
  '  - latest:    1.11.8 - Up to date!',
  '',
  'Plugins:',
  '  - duckdb: 1.10.1 - Up to date!',
  '',
  '~/personal/project/learn_dbt main !1 ?1 ❯',
],x,y0,sz,lh);
rect(x+835,y0+8*lh-36,26,44,{fill:INK,fillStyle:'solid',strokeWidth:1.5});   // cursor
text('dbt-core is installed',1480,y0+2*lh-8,44);
arrow([[1250,y0+2*lh-20],[1000,y0+2*lh-40],[720,y0+2*lh-20]],{strokeWidth:2.4});
text('duckdb adapter is loaded',1480,y0+6*lh-8,44);
arrow([[1200,y0+6*lh-20],[1020,y0+6*lh-40],[850,y0+6*lh-20]],{strokeWidth:2.4});
signature();
