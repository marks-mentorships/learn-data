// size: 2000x800
// out: images/stage2/multi_source_split/multi-source.png
// Reader gets: once sources are split, the lineage names each upstream table by its source: jaffle_shop.customers and jaffle_shop.orders feed orders.
highlight(200,165,720,140); highlight(250,435,620,140);
rect(220,180,680,110,{strokeLineDash:[14,10]}); text('jaffle_shop.customers',560,255,56);
rect(270,450,580,110,{strokeLineDash:[14,10]}); text('jaffle_shop.orders',560,525,56);
rect(1360,315,330,110); text('orders',1525,390,60);
arrow([[910,235],[1100,250],[1200,360],[1345,370]],{strokeWidth:3});
arrow([[860,505],[1080,490],[1200,390],[1345,375]],{strokeWidth:3});
text('source',560,140,44,'middle',GREY); text('source',560,630,44,'middle',GREY); text('model',1525,490,44,'middle',GREY);
signature();
