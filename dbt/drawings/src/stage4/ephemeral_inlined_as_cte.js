// size: 2000x1150
// out: images/stage4/ephemeral_model/ephemeral_inlined_as_cte.png
// Reader gets: dbt never builds an ephemeral model; at compile time it pastes its select into fct_orders as a __dbt__cte__ CTE.
text('ephemeral: pasted in as a CTE',1000,100,80);
let y=frame(60,170,840,520,'editor','int_order_payments.sql');
lines(["{{ config(materialized='ephemeral') }}",'select','    order_id,','    sum(amount)   as total_amount,','    count(*)      as payment_count',"from {{ ref('stg__payments') }}",'group by order_id'],95,y+60,36,54);
y=frame(60,780,840,200,'editor','fct_orders.sql');
text("... from {{ ref('int_order_payments') }} p ...",95,y+80,36,'start');
const rx=1040;
highlight(rx+20,280,880,450);                        // the inlined CTE
y=frame(rx,170,920,810,'editor','target/compiled/.../fct_orders.sql');
lines(['with __dbt__cte__int_order_payments as (','    select','        order_id,','        sum(amount)   as total_amount,','        count(*)      as payment_count','    from "main"."stg__payments"','    group by order_id',')'],rx+35,y+60,36,54);
lines(['select ...','from __dbt__cte__int_order_payments p ...'],rx+35,y+560,36,54);
arrow([[905,420],[970,380],[1050,400]],{stroke:BLUE,strokeWidth:3.4});
lines(['dbt','compile'],970,300,38,44,'middle',BLUE);
arrow([[905,880],[980,860],[1050,860]],{strokeWidth:2.6});
text('no create view, no create table: nothing built',1000,1060,44,'middle',GREY);
signature();
