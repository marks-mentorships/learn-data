// size: 2000x1100
highlight(800,370,400,240);
rect(820,380,360,220); text('uv',1000,540,130);
const items=[['uv python install','a Python',200,150],['uv venv','.venv folder',1000,100],['uv pip install requests','libraries',1800,150]];
text('uv python install',330,920,48); text('uv venv',1000,920,48); text('uv pip install requests',1650,920,48);
rect(150,740,360,120,{strokeWidth:2.4}); text('a Python',330,820,54);
rect(820,740,360,120,{strokeWidth:2.4}); text('.venv folder',1000,820,54);
rect(1470,740,360,120,{strokeWidth:2.4}); text('libraries',1650,820,54);
arrow([[820,520],[620,600],[400,730]]); arrow([[1000,610],[1000,670],[1000,730]],{stroke:BLUE}); arrow([[1180,520],[1400,600],[1620,730]]);
text('no sudo, no system changes',1000,170,52);
signature();
