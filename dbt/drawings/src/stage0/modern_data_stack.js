// size: 2000x1300
// out: images/stage0/cloud_data_warehouses/modern_data_stack.png
// out: images/stage0/what_is_dbt/modern_data_stack.png
// Reader gets: sources are ingested into the warehouse, dbt moves data layer to layer inside it, and BI / ML / reverse ETL consume the result, with observability and orchestration around it all.
const F=34;
const tool=(x,y,w,name,h=54)=>{rect(x,y,w,h,{strokeWidth:2});text(name,x+w/2,y+h/2+12,F);};
const head=(s,x,y,size=44)=>text(s,x,y,size);
// observability + orchestration, bracketing the whole stack
head('observability',135,110,38);
['Soda','Monte Carlo','Datafold'].forEach((n,i)=>tool(25,140+i*72,235,n));
head('orchestration',132,640,38);
['Prefect','Airflow','Dagster'].forEach((n,i)=>tool(25,670+i*72,235,n));
curve([[300,60],[280,90],[285,560],[265,640],[285,720],[280,1190],[300,1220]],{strokeWidth:2.6});
// sources
head('sources',428,140);
['Shopify','Google Play','SAP','PostgreSQL','Google Ads','Zendesk','Twitter','Facebook','Stripe','Salesforce']
  .forEach((n,i)=>tool(320,170+i*70,215,n));
arrow([[545,520],[565,512],[585,520]],{strokeWidth:2.4});
// ingestion
head('ingestion',695,140);
['Fivetran','Stitch','Airbyte','Python','Spark'].forEach((n,i)=>tool(595,200+i*135,200,n,62));
arrow([[800,520],[815,512],[832,520]],{strokeWidth:2.4});
// warehouse
head('data warehouse',1210,110);
cyl(835,135,762,890);
['Snowflake','BigQuery','Redshift','Databricks'].forEach((n,i)=>tool(975+(i%2)*250,310+Math.floor(i/2)*72,230,n));
const lw=180,lg=6,lx=852,ly0=470,lh=330;
const layers=[['landing','area'],['staging','layer'],['warehouse','layer'],['mart','layer']];
layers.forEach((l,i)=>{const x=lx+i*(lw+lg);rect(x,ly0,lw,lh,{strokeWidth:2.4});lines(l,x+lw/2,ly0+lh/2-6,F,42,'middle');});
// dbt moves data from each layer to the next
highlight(lx+40,880,3*(lw+lg)+60,70);
for(let i=0;i<3;i++){
  const a=lx+i*(lw+lg)+lw/2, b=a+lw+lg;
  arrow([[a,ly0+lh+10],[a+20,ly0+lh+50],[b-20,ly0+lh+50],[b,ly0+lh+12]],{strokeWidth:2.2});
  text('dbt',(a+b)/2,ly0+lh+130,44);
}
// BI
head('BI',1790,140);
rect(1610,165,380,250,{strokeWidth:2.2});
tool(1618,190,180,'Looker');tool(1803,190,180,'Power BI');tool(1618,300,180,'Tableau');
arrow([[1600,520],[1640,490],[1680,428]],{strokeWidth:2.4});
// data science & ML
lines(['data science &','machine learning'],1790,520,42,50,'middle');
rect(1610,600,380,190,{strokeWidth:2.2});
tool(1618,620,180,'Python');tool(1803,620,180,'R');tool(1618,705,180,'DataRobot');tool(1803,705,180,'Google AI');
arrow([[1600,880],[1660,870],[1700,798]],{strokeWidth:2.4});
// reverse ETL loop back to sources
head('reverse ETL',910,1080);
tool(760,1105,300,'Census');tool(760,1180,300,'Hightouch');
arrow([[1230,1030],[1235,1150],[1065,1155]],{strokeWidth:2.4});
arrow([[755,1160],[430,1165],[428,875]],{strokeWidth:2.4});
signature();
