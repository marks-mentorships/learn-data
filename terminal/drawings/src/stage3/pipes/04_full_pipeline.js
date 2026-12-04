// size: 2000x1050
text('$ cut -d, -f4 orders.csv | tail -n +2 | sort | uniq -c | sort -rn | head -1',1000,80,46);
const st=[['cut -d, -f4',['product','webcam','monitor','...']],['tail -n +2',['webcam','monitor','webcam','...']],['sort',['desk lamp','desk lamp','desk lamp','...']],['uniq -c',['20 desk lamp','31 keyboard','35 monitor','...']],['sort -rn',['39 webcam','35 mouse','35 monitor','...']],['head -1',['39 webcam']]];
const X=[70,740,1410];
highlight(1400,640,510,320);
st.forEach((s,i)=>{const x=X[i%3],y=i<3?190:660;
  text(s[0],x+260,y-25,46); rect(x,y,520,280);
  s[1].forEach((l,j)=>text(l,x+40,y+75+j*62,i==5?64:44,'start'));
  if(i%3<2){text('|',x+595,y+190,110);}
});
arrow([[1500,495],[1000,565],[470,615]],{stroke:BLUE,strokeWidth:3.4});
signature();
