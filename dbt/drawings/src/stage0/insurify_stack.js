// size: 2700x1330
// out: images/stage0/insurify_stack/insurify_stack.png
// Reader gets: data flows sources -> ingestion -> S3 -> load -> Redshift, dbt is the T inside Redshift, and Airflow schedules all of it.
const X=x=>x*2.2, Y=y=>y*2.35+20;
const box=(x,y,w,h,title,subs=[],o={})=>{rect(X(x),Y(y),w*2.2,h*2.35,o);
  const cy=Y(y)+(h*2.35)/2-(subs.length*40)/2+12;
  text(title,X(x+w/2),cy,42); subs.forEach((s,i)=>text(s,X(x+w/2),cy+44+i*40,s.length>19?31:34,'middle',GREY));};
const flow=(x1,y1,x2,y2)=>arrow([[X(x1),Y(y1)],[X((x1+x2)/2),Y((y1+y2)/2)-3],[X(x2),Y(y2)]],{strokeWidth:2.6});
const dashed={stroke:GREY,strokeWidth:2.2,strokeLineDash:[16,12]};

// violet swipes first: the dbt slot, and the Airflow arrow the prose calls out
highlight(X(722),Y(184),186*2.2,80*2.35);
highlight(X(255),Y(478)-34,740*2.2,68);

[['sources',110],['ingestion',305],['lake',475],['load',620],['warehouse + transform',815],['consumers',1020]]
  .forEach(([t,x])=>text(t,X(x),Y(22),44));

box(25,55,170,80,'Marketing APIs',['Google Ads (GAQL)','Facebook · Microsoft']);
box(25,145,170,50,'Operational APIs',['leads · quotes · policies']);
box(25,205,170,50,'Partner files',['drop into S3 directly']);
box(25,265,170,50,'Partner email',['files as attachments']);
box(25,345,170,50,'RDS tables',['Postgres / MySQL']);
box(220,145,170,50,'Custom Python',['DE team — extract']);
box(220,265,170,50,'Email processor',['parses inbox → S3']);
cyl(X(415),Y(118),120*2.2,215*2.35);
text('S3',X(475),Y(195),70); text('raw archive',X(475),Y(225),34,'middle',GREY); text('daily partitions',X(475),Y(243),34,'middle',GREY);
box(555,120,130,90,'Airbyte',['connectors','S3 → Redshift','+ direct']);
box(555,235,130,50,'COPY',['bulk file loads']);

rect(X(715),Y(55),200*2.2,370*2.35,{strokeWidth:3.6});
text('Redshift + dbt',X(815),Y(83),52);
line(X(735),Y(98),X(895),Y(98),{strokeWidth:2});
text('Redshift',X(815),Y(123),42); lines(['raw schemas','+ curated marts'],X(815),Y(141),34,40,'middle',GREY);
line(X(735),Y(180),X(895),Y(180),dashed);
text('dbt models',X(815),Y(205),42); lines(['stg → int → marts','SQL inside Redshift'],X(815),Y(223),34,40,'middle',GREY);
line(X(735),Y(265),X(895),Y(265),dashed);
text('dbt CI/CD',X(815),Y(290),42); text('PR checks · deploy',X(815),Y(308),34,'middle',GREY);
lines(['dbt is the T —','runs inside Redshift,','no separate engine'],X(815),Y(352),34,40,'middle',GREY);

box(935,95,170,65,'RTB ML model',['real-time bidding']);
box(935,180,170,50,'Mode',['BI dashboards']);
box(935,255,170,50,'Hex',['notebooks · ad-hoc']);

flow(195,170,219,170); flow(195,290,219,290); flow(195,230,414,230);
flow(390,170,414,170); flow(390,290,414,290);
flow(535,165,554,165); flow(535,260,554,260);
flow(685,165,714,165); flow(685,260,714,260);
flow(915,125,934,125); flow(915,205,934,205); flow(915,280,934,280);
curve([[X(195),Y(95)],[X(545),Y(95)],[X(548),Y(150)]],dashed); arrow([[X(548),Y(150)],[X(550),Y(162)],[X(554),Y(165)]],{stroke:GREY,strokeWidth:2.2});
text('direct → Airbyte (skip S3)',X(370),Y(86),34,'middle',GREY);
line(X(195),Y(370),X(700),Y(370),dashed); arrow([[X(700),Y(370)],[X(707),Y(370)],[X(714),Y(370)]],{stroke:GREY,strokeWidth:2.2});
text('direct → Redshift (skip S3 + Airbyte)',X(450),Y(362),34,'middle',GREY);

text('Airflow on MWAA',X(620),Y(463)-30,48);
arrow([[X(270),Y(478)],[X(620),Y(476)],[X(970),Y(478)]],{strokeWidth:6});
text('orchestration',X(990),Y(482)+4,48,'start');
text('schedules ingestion · dbt runs · data-quality checks · CI/CD',X(620),Y(505)+8,36,'middle',GREY);
text('solid = primary flow · dashed = direct paths skipping S3',X(560),Y(528)+20,32,'middle',GREY);
signature();
