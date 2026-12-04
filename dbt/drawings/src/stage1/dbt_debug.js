// size: 2000x2000
// out: images/stage1/profiles_yml/dbt_debug.png
// Reader gets: dbt debug walks through config, dependencies and the connection, and ends with All checks passed!
const ct=frame(20,30,1960,1880,'terminal','dbt debug');
const sz=34,lh=46.5,x=50,xm=x+175;let y=ct+55;
const P='~/personal/project/learn_dbt';
const out=[
  ['P',P+' main !1 ?1 ❯ cd dbt_project'],
  ['P',P+'/dbt_project main !14 ?12 ❯ dbt debug'],
  ['Running with dbt=1.11.8'],['dbt version: 1.11.8'],['python version: 3.12.9'],
  ['python path: /Users/minh.pham/personal/project/learn_dbt/.venv/bin/python3'],
  ['os info: macOS-15.7.5-arm64-arm-64bit'],
  ['Using profiles dir at /Users/minh.pham/personal/project/learn_dbt/dbt_project'],
  ['Using profiles.yml file at /Users/minh.pham/personal/project/learn_dbt/dbt_project/profiles.yml'],
  ['Using dbt_project.yml file at /Users/minh.pham/personal/project/learn_dbt/dbt_project/dbt_project.yml'],
  ['adapter type: duckdb'],['adapter version: 1.10.1'],
  ['Configuration:'],['  profiles.yml file [OK found and valid]'],['  dbt_project.yml file [OK found and valid]'],
  ['Required dependencies:'],[' - git [OK found]'],
  ['B'],
  ['Connection:'],['  database: dev'],['  schema: main'],['  path: ../database/dev.duckdb'],
  ['  config_options: None'],['  extensions: None'],['  settings: {}'],['  external_root: .'],
  ['  use_credential_provider: None'],['  attach: None'],['  filesystems: None'],['  remote: None'],
  ['  plugins: None'],['  disable_transactions: False'],
  ['Registered adapter: duckdb=1.10.1'],['  Connection test: [OK connection ok]'],
  ['B'],
  ['All checks passed!'],
  ['P',P+'/dbt_project main !14 ?12 ❯'],
];
out.forEach(r=>{
  if(r[0]==='P')text(r[1],x,y,sz,'start');
  else if(r[0]!=='B'){
    if(r[0]==='All checks passed!')highlight(xm-12,y-36,350,52);
    if(r[0].includes('Connection test'))highlight(xm+20,y-36,580,52);
    text('21:45:36',x,y,sz,'start',GREY);text(r[0],xm,y,sz,'start');
  }
  y+=lh;
});
rect(x+880,y-lh-32,22,38,{fill:INK,fillStyle:'solid',strokeWidth:1.4});   // cursor
signature();
