// size: 2000x1300
// out: images/stage0/what_is_dbt/star_story.png
// Reader gets: dbt-core GitHub stars kept climbing long after the 2021 hype, past 10k by 2025.
// values read off the original star-history.com chart (k stars by year)
const pts=[[2016.33,0],[2016.91,0.11],[2017.49,0.23],[2018.06,0.37],[2018.64,0.57],[2019.22,0.8],[2019.8,1.07],[2020.38,1.42],
  [2020.95,2.09],[2021.24,2.61],[2021.53,3.02],[2021.82,3.5],[2022.11,3.97],[2022.4,4.66],[2022.69,5.42],[2022.97,5.99],
  [2023.26,6.56],[2023.55,7.11],[2023.84,7.63],[2024.13,8.27],[2024.42,8.95],[2024.71,9.58],[2025.0,10.13],[2025.14,10.36]];
const X0=260,X1=1880,Y0=1060,t0=2016.3,t1=2025.14,X=t=>X0+(t-t0)/(t1-t0)*(X1-X0),Y=v=>Y0-v*78;
text('star history',1000,90,72);
// four years after the reorg: still climbing
highlight(X(2025.14)-170,Y(10.36)-85,180,75);
line(X0,Y0,X0,170,{strokeWidth:3.4}); line(X0,Y0,X1,Y0,{strokeWidth:3.4});
[2,4,6,8,10].forEach(k=>{text(k.toFixed(1)+'k',X0-24,Y(k)+14,40,'end');line(X0-12,Y(k),X0+12,Y(k),{strokeWidth:2.4});});
[2018,2020,2022,2024].forEach(y=>{text(String(y),X(y),Y0+60,42);line(X(y),Y0-12,X(y),Y0+12,{strokeWidth:2.4});});
text('date',(X0+X1)/2,Y0+130,46);
const yl=text('GitHub stars',0,0,46); yl.setAttribute('transform',`translate(${X0-150},${(Y0+170)/2}) rotate(-90)`);
curve(pts.map(([t,v])=>[X(t),Y(v)]),{strokeWidth:4.6,roughness:0.9,bowing:0.6});
// legend
rect(X0+50,200,560,100,{strokeWidth:2.6}); line(X0+80,250,X0+150,250,{strokeWidth:4.6});
text('dbt-labs/dbt-core',X0+175,264,44,'start');
// the year the story starts: a new manager brings dbt in
text('2021: our new manager',X(2018.4),Y(4.6),40,'start');
text('brings in dbt',X(2018.4),Y(4.6)+50,40,'start');
arrow([[X(2019.6),Y(4.6)+80],[X(2020.3),Y(3.4)],[X(2021)-20,Y(2.3)-15]],{stroke:BLUE,strokeWidth:3});
ell(X(2021),Y(2.3),34,34,{strokeWidth:2.4});
text('~10.4k',X(2025.14)-10,Y(10.36)-30,44,'end');
text('source: star-history.com',X0,Y0+200,36,'start',GREY);
signature();
