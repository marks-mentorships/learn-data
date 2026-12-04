// size: 2000x700
// out: images/stage5/dbt_utils_install/dbt_utils_install.png
// Reader gets: installing dbt_utils is three lines in packages.yml.
const code=["packages:","  - package: dbt-labs/dbt_utils","    version: 1.1.1"];
const x=330,y=60,w=1340,lh=76,ct=frame(x,y,w,code.length*lh+140,'editor','packages.yml')+95;
highlight(x+90,ct+lh-56,800,2*lh+4);       // the package and its pinned version
code.forEach((s,i)=>text(s,x+90,ct+i*lh,54,'start'));
arrow([[700,540],[760,600],[860,615]],{strokeWidth:2.6});
text('$ dbt deps',600,520,46,'middle');
text('clones it into dbt_packages/',880,630,44,'start');
signature();
