// size: 2000x1000
// out: images/stage7/tooling_landscape/mesh_cross_project_ref.png
// Reader gets: in dbt Mesh a producer project marks dim_customers access: public with an enforced contract, and another project refs it across the boundary.
const y=['models:','  - name: dim_customers','    access: public','    group: customer_data','    config:','      contract:','        enforced: true'];
const lh=64;
text('producer project',500,90,48);
let ct=frame(60,130,880,y.length*lh+120,'editor','_models.yml')+70;
highlight(80,ct+2*lh-48,520,64);                       // the switch that opens the model to other projects
lines(y,100,ct,40,lh);
text('consumer project',1480,90,48);
const c2=frame(1060,130,880,330,'editor','a model in another project')+90;
lines(["select * from","{{ ref('producer_project',","       'dim_customers') }}"],1100,c2,40,lh);
arrow([[620,ct+2*lh-14],[850,ct+2*lh-60],[1050,c2+lh]],{strokeWidth:3});
text('cross-project ref',755,ct+2*lh-110,36);
arrow([[560,ct+6*lh+10],[900,860],[1300,820],[1480,480]],{stroke:BLUE,strokeWidth:3});
text('column types are guaranteed',80,800,40,'start',BLUE);
signature();
