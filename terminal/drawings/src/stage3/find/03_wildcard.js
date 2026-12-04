// size: 2000x900
text('$ find . -name "*.tmp"',1000,100,60);
text('*',300,310,120,'middle',BLUE);
text('= any name',300,390,46,'middle',BLUE);
const rows=['draft.tmp','backup.tmp','session.tmp','notes.tmp.txt'];
rows.forEach((n,i)=>{const y=270+i*130; text(n,700,y,56,'middle'); text(i<3?'yes':'no',1000,y,48,'start',i<3?INK:'#999');});
highlight(520,610,380,80);
text('ends in .txt, not .tmp',700,730,46,'middle');
rect(1180,180,740,330);
text('./budget/2024/draft.tmp',1210,270,42,'start');
text('./budget/old/backup.tmp',1210,350,42,'start');
text('./projects/api/.cache/session.tmp',1210,430,42,'start');
signature();
