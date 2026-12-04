// size: 2000x1140
// out: images/stage7/analysis_to_model/cte_imports_logic_final.png
// Reader gets: mart_customer_revenue reads top to bottom as import CTEs, one logic CTE, then a final CTE that the last line selects from.
const code=["with","customers as (","    select * from {{ ref('dim_customers') }}","),","orders as (","    select * from {{ ref('fct_orders') }}","),",
"customer_revenue as (","    select c.customer_id, ..., sum(o.amount) as lifetime_revenue","    from customers c left join orders o ... group by ...","),",
"final as (","    select * from customer_revenue","    order by lifetime_revenue desc",")","select * from final"];
const x=80,y0=90,lh=60, Y=i=>y0+i*lh;
highlight(x-20,Y(11)-45,720,5*lh+10);              // the final CTE and the one-line bottom
lines(code,x,y0,38,lh);
const brace=(i0,i1,label,sub)=>{const a=Y(i0)-40,b=Y(i1)+12,bx=1340;
  curve([[bx-20,a],[bx,a+10],[bx,(a+b)/2-20],[bx+20,(a+b)/2]],{strokeWidth:2.6});
  curve([[bx+20,(a+b)/2],[bx,(a+b)/2+20],[bx,b-10],[bx-20,b]],{strokeWidth:2.6});
  text(label,bx+60,(a+b)/2-6,48,'start'); text(sub,bx+60,(a+b)/2+46,36,'start',GREY);};
brace(1,6,'imports','one per ref, passthrough');
brace(7,10,'logic','join + group by');
brace(11,15,'final','wraps the result');
signature();
