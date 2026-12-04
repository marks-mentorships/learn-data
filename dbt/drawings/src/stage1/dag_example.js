// size: 1600x1100
// out: images/stage1/first_model/dag_example.png
// Reader gets: a DAG is nodes joined by one-way arrows: 1 feeds 2 and 3, and 2 feeds 4 and 5.
const P={1:[220,560],2:[720,560],3:[780,880],4:[1300,220],5:[1300,850]};
const r=100;
highlight(P[2][0]-120,P[2][1]-115,240,230);
const edge=(a,b)=>{const [x1,y1]=P[a],[x2,y2]=P[b];const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;
  const s=[x1+ux*(r+14),y1+uy*(r+14)],e=[x2-ux*(r+16),y2-uy*(r+16)];
  arrow([s,[(s[0]+e[0])/2-uy*14,(s[1]+e[1])/2+ux*14],e],{strokeWidth:3});};
edge(1,2);edge(1,3);edge(2,4);edge(2,5);
Object.entries(P).forEach(([k,[x,y]])=>{ell(x,y,2*r,2*r,{fill:'#fff',fillStyle:'solid'});text(k,x,y+34,96);});
signature();
