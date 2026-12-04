// size: 2000x1600
// out: images/stage1/project_yml/example_dbt_project_yml.png
// Reader gets: dbt_project.yml holds the project's identity, which profile to use, where each kind of file lives, and cleanup paths.
const ct=frame(20,40,1960,1470,'editor','dbt_project.yml');
const sz=36,lh=52,y0=ct+60,xn=85,xc=125;
highlight(xc-10,y0+6*lh-38,330,56);                 // profile: links this project to profiles.yml
const code=[
  '',
  "name: 'red_stag'",
  "version: '1.0.0'",
  'config-version: 2',
  '',
  '',
  "profile: 'dbt'",
  '',
  '',
  'model-paths: ["models"]',
  'analysis-paths: ["analyses"]',
  'test-paths: ["tests"]',
  'seed-paths: ["seeds"]',
  'macro-paths: ["macros"]',
  'snapshot-paths: ["snapshots"]',
  '',
  '# For airflow-dbt-python to work, I needed to move logs and targets to within the dbt project',
  '# These paths are now updated in the .gitignore',
  'log-path: ./dbt_logs',
  'target-path: "./dbt_target"',
  'clean-targets:',
  '  - "./target"',
  '',
  'vars:',
  '  source_system_rippling: rippling',
];
code.forEach((c,i)=>{const yy=y0+i*lh;text(String(i+1),xn,yy,34,'end',GREY);
  if(c)text(c,xc,yy,c.startsWith('#')?34:sz,'start',c.startsWith('#')?GREY:INK);});
signature();
