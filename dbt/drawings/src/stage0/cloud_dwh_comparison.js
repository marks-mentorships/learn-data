// size: 2000x900
// out: images/stage0/cloud_data_warehouses/cloud_dwh_comparison.png
// Reader gets: the four big cloud warehouses side by side: BigQuery, Databricks, Snowflake, Redshift.
const names=['BigQuery','Databricks','Snowflake','Redshift'];
const notes=['google, serverless','lakehouse on spark','virtual warehouses','aws'];
const cw=380,x0=120,gap=90,y=160,h=500;
highlight(520,90,960,100);
text('the major cloud warehouses',1000,160,70);
names.forEach((n,i)=>{
  const x=x0+i*(cw+gap), cy=y+80;
  cyl(x,cy,cw,h-80);
  rect(x+25,cy+180,cw-50,110,{strokeWidth:2.6});
  text(n,x+cw/2,cy+255,56);
  text(notes[i],x+cw/2,cy+h+20,40,'middle',GREY);
});
signature();
