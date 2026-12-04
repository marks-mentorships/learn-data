// size: 2000x1000
// out: images/stage7/tooling_landscape/dbt_mcp_loop.png
// Reader gets: with dbt MCP, the AI agent in your IDE can run dbt build on the failing model and read the real error before it answers.
ell(390,170,700,140,{strokeWidth:2.6}); text('"why is fct_orders failing?"',390,185,42);
line(330,240,300,300,{strokeWidth:2.6});
rect(40,300,520,300); text('AI agent',300,420,52); text('in your IDE',300,490,40,'middle',GREY);
highlight(750,290,540,320);                          // the piece that connects the agent to dbt
rect(760,300,520,300); text('dbt MCP Server',1020,400,50);
text('uvx --env-file .env',1020,480,36,'middle',GREY); text('dbt-mcp',1020,530,36,'middle',GREY);
const ct=frame(1400,240,560,420,'terminal')+80;
lines(['$ dbt build','    --select fct_orders','','error output ...'],1430,ct,38,64);
arrow([[565,450],[660,430],[750,450]],{strokeWidth:3}); text('asks',660,410,38);
arrow([[1290,450],[1340,430],[1395,450]],{strokeWidth:3}); text('runs',1340,410,38);
arrow([[1680,670],[1500,800],[1000,820],[500,790],[300,615]],{stroke:BLUE,strokeWidth:3});
text('reads the error, then answers',1000,890,42,'middle',BLUE);
signature();
