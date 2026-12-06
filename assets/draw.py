"""Render the site drawings in the draw-like-me style: `hero` (page hero) or `og` (link preview, 1.9:1).

Run from a folder that has roughjs@4.6.6 and @fontsource/architects-daughter@5.0.13 in node_modules:
    uv run --with playwright python3 /path/to/learn-data/assets/draw.py hero hero.png   (then save as assets/hero.webp; og goes to assets/og.png at 1200x630)
"""
import base64, sys
from playwright.sync_api import sync_playwright

NAME, OUT = sys.argv[1], sys.argv[2]

rough = open('node_modules/roughjs/bundled/rough.js').read()
font = base64.b64encode(open('node_modules/@fontsource/architects-daughter/files/architects-daughter-latin-400-normal.woff2', 'rb').read()).decode()

helpers = """
const svg=document.getElementById('s'); const rc=rough.svg(svg); let seed=7;
const INK='#111', BLUE='#2f6fdb', VIOLET='#7c3aed';
const O=(o={})=>Object.assign({stroke:INK,strokeWidth:3.2,roughness:1.6,bowing:1.2,seed:seed++},o);
const add=n=>{svg.appendChild(n);return n;};
const rect=(x,y,w,h,o)=>add(rc.rectangle(x,y,w,h,O(o)));
const ell=(cx,cy,w,h,o)=>add(rc.ellipse(cx,cy,w,h,O(o)));
const line=(x1,y1,x2,y2,o)=>add(rc.line(x1,y1,x2,y2,O(o)));
const curve=(pts,o)=>add(rc.curve(pts,O(o)));
const arrow=(pts,o={})=>{curve(pts,o);const c=o.stroke||INK;const [x2,y2]=pts[pts.length-1],[x1,y1]=pts[pts.length-2];const a=Math.atan2(y2-y1,x2-x1),L=26;
  add(rc.polygon([[x2,y2],[x2-L*Math.cos(a-0.45),y2-L*Math.sin(a-0.45)],[x2-L*Math.cos(a+0.45),y2-L*Math.sin(a+0.45)]],O({stroke:c,fill:c,fillStyle:'solid'})));};
const highlight=(x,y,w,h)=>{const g=add(rc.rectangle(x,y,w,h,O({stroke:'none',fill:VIOLET,fillStyle:'solid',roughness:2.2})));g.setAttribute('opacity','0.28');return g;};
const text=(s,x,y,size,anchor='middle',color=INK)=>{const t=document.createElementNS('http://www.w3.org/2000/svg','text');
  t.setAttribute('x',x);t.setAttribute('y',y);t.setAttribute('font-size',size);t.setAttribute('text-anchor',anchor);t.setAttribute('fill',color);t.textContent=s;svg.appendChild(t);};
const signature=()=>text('AE Handbook',W-40,H-30,34,'end','#666');
function person(cx,gy,o={}){
  const s=o.s||1, look=(o.look||0)*8*s, P=(x,y)=>[cx+x*s,gy-y*s];
  const L=(a,b,w=3.2)=>line(...P(...a),...P(...b),{strokeWidth:w*s});
  const C=(pts,w=3.2)=>curve(pts.map(p=>P(...p)),{strokeWidth:w*s});
  for(let i=0;i<9;i++)line(...P(-75+i*17,-4),...P(-63+i*17,8),{strokeWidth:1.6,roughness:0.8});
  L([-14,285],[-34,20]); L([14,285],[36,20]);
  ell(...P(-48,12),46*s,20*s,{strokeWidth:2.6*s}); ell(...P(50,12),46*s,20*s,{strokeWidth:2.6*s});
  rect(...P(-22,500),44*s,215*s,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2*s});
  L([0,500],[0,545]);
  const pose=o.pose||'rest';
  if(pose==='wave'){C([[-20,488],[-75,560],[-90,640]]);ell(...P(-92,655),24*s,24*s,{strokeWidth:2.4*s});}
  else {C([[-20,488],[-50,420],[-45,330]]);ell(...P(-44,318),24*s,26*s,{strokeWidth:2.4*s});}
  if(pose==='think'){C([[20,488],[70,470],[30,566]]);ell(...P(22,578),26*s,26*s,{strokeWidth:2.4*s});}
  else if(pose==='point'){const [tx,ty]=o.to||[cx+220*s,gy-560*s];const [sx,sy]=P(20,488);
    const hx=sx+(tx-sx)*0.85,hy=sy+(ty-sy)*0.85; curve([[sx,sy],[sx+(hx-sx)*0.5,sy+(hy-sy)*0.5-12*s],[hx,hy]],{strokeWidth:3.2*s});
    ell(hx,hy,24*s,22*s,{strokeWidth:2.4*s});line(hx,hy,hx+(tx-hx)*0.6,hy+(ty-hy)*0.6,{strokeWidth:2.6*s});}
  else {C([[20,488],[50,420],[45,330]]);ell(...P(44,318),24*s,26*s,{strokeWidth:2.4*s});}
  ell(...P(0,630),150*s,160*s,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2*s});
  C([[-22,705],[-30,735],[-45,742]],2.6);C([[-5,708],[-2,745],[-15,760]],2.6);C([[12,706],[20,740],[38,748]],2.6);
  [-22,22].forEach(x=>ell(cx+x*s+look,gy-650*s,11*s,18*s,{fill:INK,fillStyle:'solid',strokeWidth:1.2}));
  const mood=o.mood||'neutral', my=gy-600*s;
  if(mood==='happy')curve([[cx-22*s+look,my],[cx+look,my+14*s],[cx+22*s+look,my]],{strokeWidth:2.4*s});
  else if(mood==='unsure'){curve([[cx-20*s+look,my+6*s],[cx+look,my-4*s],[cx+20*s+look,my+4*s]],{strokeWidth:2.4*s});
    line(cx-36*s+look,gy-674*s,cx-12*s+look,gy-684*s,{strokeWidth:2.2*s});line(cx+12*s+look,gy-684*s,cx+34*s+look,gy-674*s,{strokeWidth:2.2*s});}
  else line(cx-16*s+look,my,cx+16*s+look,my,{strokeWidth:2.4*s});
}
"""

# ---- drawings ----
# hero: top, the five courses in order (real exercise counts from the built curriculum), the start highlighted.
# Bottom: the loop every exercise runs: write code, run the check, fix until it passes.
hero = """
const bw=250, bh=160, by=70, xs=[0,1,2,3,4].map(i=>35+i*320);
const courses=[['terminal','25 exercises'],['dbt','34 exercises'],['airflow','32 exercises'],['snowflake','36 exercises'],['ai agents','13 exercises']];
highlight(xs[0]-14,by-12,bw+28,bh+24);
courses.forEach(([n,c],i)=>{rect(xs[i],by,bw,bh);text(n,xs[i]+bw/2,by+74,44);text(c,xs[i]+bw/2,by+130,36);});
for(let i=0;i<4;i++)arrow([[xs[i]+bw+6,by+bh/2],[xs[i]+bw+34,by+bh/2-12],[xs[i+1]-8,by+bh/2]],{strokeWidth:2.6});
text('start here',xs[0]+bw/2,by+bh+62,46);

const ly=560;
text('write code',575,ly,58); text('run check',1055,ly,58); text('pass',1440,ly,64);
ell(1440,ly-20,200,110,{strokeWidth:2.6});
arrow([[730,ly-20],[810,ly-36],[885,ly-20]],{strokeWidth:2.6});
arrow([[1215,ly-20],[1270,ly-34],[1325,ly-20]],{strokeWidth:2.6});
arrow([[1055,ly+30],[960,ly+130],[680,ly+120],[575,ly+30]],{strokeWidth:3,stroke:BLUE});
text('fail? fix it',815,ly+190,46);

person(170,790,{pose:'point',look:1,mood:'happy',s:0.6,to:[330,320]});
signature();
"""

# og: sandwich cover. Top, the courses in order; middle, the title; bottom, the check loop.
og = """
const bw=330, bh=150, by=80, xs=[0,1,2,3,4].map(i=>35+i*400);
const courses=[['terminal','25 exercises'],['dbt','34 exercises'],['airflow','32 exercises'],['snowflake','36 exercises'],['ai agents','13 exercises']];
highlight(xs[0]-14,by-12,bw+28,bh+24);
courses.forEach(([n,c],i)=>{rect(xs[i],by,bw,bh);text(n,xs[i]+bw/2,by+70,52);text(c,xs[i]+bw/2,by+124,40);});
for(let i=0;i<4;i++)arrow([[xs[i]+bw+6,by+bh/2],[xs[i]+bw+36,by+bh/2-14],[xs[i+1]-8,by+bh/2]],{strokeWidth:2.8});
text('learn data',1000,480,140);
text('free, hands-on courses that run in your terminal',1000,580,56);
const ly=790;
text('write code',600,ly,66); text('run check',1090,ly,66); text('pass',1500,ly,72);
ell(1500,ly-22,220,120,{strokeWidth:2.8});
arrow([[780,ly-22],[845,ly-38],[905,ly-22]],{strokeWidth:2.8});
arrow([[1255,ly-22],[1320,ly-36],[1380,ly-22]],{strokeWidth:2.8});
arrow([[1090,ly+34],[990,ly+130],[700,ly+120],[600,ly+34]],{strokeWidth:3.2,stroke:BLUE});
text('fail? fix it',845,ly+195,50);
signature();
"""
DRAWINGS = {'hero': (1600, 820, hero), 'og': (2000, 1050, og)}
W, H, drawing = DRAWINGS[NAME]
# ---- drawings ----

html = f"""<style>@font-face{{font-family:hand;src:url(data:font/woff2;base64,{font})}}
body{{margin:0}} svg{{display:block;background:#fff}} text{{font-family:hand}}</style>
<svg id=s width={W} height={H} viewBox="0 0 {W} {H}"></svg>
<script>{rough}</script><script>const W={W},H={H};{helpers}{drawing}</script>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': W, 'height': H})
    pg.on('pageerror', lambda e: print('JS ERROR:', e))
    pg.set_content(html)
    pg.wait_for_timeout(500)
    pg.screenshot(path=OUT)
    b.close()
print('saved', OUT)
