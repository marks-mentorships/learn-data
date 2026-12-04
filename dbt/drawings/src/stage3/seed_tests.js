// size: 2000x1100
// out: images/stage3/generic_tests/seed_tests.png
// Reader gets: a schema YAML lists the tests (unique, not null) right next to the resource and columns it describes.
const y0=frame(60,40,1880,960,'editor','seeds > Schema.yml');
const code=[['4','# Description: This file contains documentation'],['5','# Test Cases:'],['6','#   - unique'],['7','#   - Not Null'],['8',''],
 ['9','version: 2'],['10',''],['11','seeds:'],['12','  - name: GA_Property_test'],['13','    description: raw data for the GA property t'],['14','    columns:'],['15','      - name: PROFILE_ID']];
const lh=72, cy=y0+70;
highlight(180,cy+2*lh-52,420,2*lh+10);
code.forEach(([n,s],i)=>{text(n,150,cy+i*lh,40,'end',GREY);text(s,200,cy+i*lh,42,'start',s.startsWith('#')?GREY:INK);});
signature();
