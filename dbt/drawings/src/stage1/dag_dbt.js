// size: 2000x1000
// out: images/stage1/first_model/dag_dbt.png
// Reader gets: every ref() is an arrow, so models chain into a graph that ends in dim_users.
const nodes={
  stg_orgs:[80,90],stg_users:[80,390],stg_user_groups:[80,690],int_users:[760,520],dim_users:[1440,390]};
const nw=500,nh=130;
highlight(1420,370,nw+40,nh+40);
const mid=(n,side)=>{const [x,y]=nodes[n];return side==='r'?[x+nw,y+nh/2]:[x,y+nh/2];};
const edge=(a,b)=>{const [sx,sy]=mid(a,'r'),[tx,ty]=mid(b,'l');const dx=tx-sx;
  arrow([[sx+8,sy],[sx+dx*0.45,sy+(ty-sy)*0.1],[sx+dx*0.6,sy+(ty-sy)*0.9],[tx-10,ty]],{strokeWidth:2.6});};
edge('stg_orgs','dim_users');edge('stg_users','int_users');edge('stg_user_groups','int_users');edge('int_users','dim_users');
Object.entries(nodes).forEach(([n,[x,y]])=>{rect(x,y,nw,nh,{fill:'#fff',fillStyle:'solid'});text(n,x+nw/2,y+nh/2+18,52);});
text("ref()",1350,650,40,'middle',GREY);
signature();
