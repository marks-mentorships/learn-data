// size: 2000x820
// out: images/stage3/accepted_values_relationships/accepted_valjues.png
// Reader gets: accepted_values pins country_name to a fixed list, and config severity: warn makes a miss a warning instead of a failure.
const y0=frame(60,40,1880,680,'editor');
const code=['- name: country_name','  tests:','    - accepted_values:',"        values: ['United States', 'Canada', 'Mexico']",'        config:','          severity: warn'];
const lh=86, cy=y0+90;
highlight(255,cy+3*lh-62,960,3*lh+10);
lines(code,120,cy,48,lh);
signature();
