// size: 2000x1000
// gh auth login: the questions and your answers
text('$ gh auth login',100,100,64,'start');
const qa=[['Where do you use GitHub?','GitHub.com'],['Preferred protocol for Git operations?','SSH'],['Title for your SSH key?','press Enter'],['How would you like to authenticate?','Login with a web browser']];
qa.forEach(([q,a],i)=>{
  const y=250+i*170;
  text((i+1)+'.',80,y,50,'start');
  text(q,150,y,48,'start');
  if(i===1) highlight(1290,y-80,330,110);
  ell(i===3?1560:1520,y-25,i===3?620:i===2?360:300,100,{strokeWidth:2.6});
  text(a,i===3?1560:1520,y-8,i===3?44:48);
  arrow([[1150,y-20],[1180,y-30],[1240,y-25]],{strokeWidth:2.4});
});
text('then: a one-time code',1000,900,54);
arrow([[1000,760],[1000,810],[1000,850]],{stroke:BLUE,strokeWidth:3.4});
signature();
