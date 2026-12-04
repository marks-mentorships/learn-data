// size: 2000x800
// out: images/stage0/what_is_dbt/dbt_cli.png
// Reader gets: dbt is a CLI: commands go in, output comes out.
lines(['some','commands'],230,250,60,72,'middle');
arrow([[90,420],[230,414],[370,420]],{strokeWidth:4});
highlight(690,270,620,370);                      // the CLI itself
const ty=frame(670,130,660,540,'terminal','dbt');
curve([[760,ty+110],[880,ty+190],[770,ty+290]],{strokeWidth:6});
line(900,ty+330,1200,ty+326,{strokeWidth:6});
lines(['some','output'],1770,250,60,72,'middle');
arrow([[1620,420],[1760,414],[1900,420]],{strokeWidth:4});
signature();
