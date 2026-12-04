// size: 2000x900
// --global applies to every project
highlight(740,90,520,150);
rect(760,100,480,130,{});
text('~/.gitconfig',1000,185,62);
text('your computer',1000,60,46);
const ps=[['blog',320],['notes',1000],['my-app',1680]];
ps.forEach(([n,x])=>{
  rect(x-190,470,380,230,{});
  text(n+'/',x,545,56);
  line(x-170,570,x+170,568,{strokeWidth:2});
  text('Sam Lee',x,630,50);
  text('sam@example.com',x,680,40);
  arrow([[1000+(x-1000)*0.45,240],[1000+(x-1000)*0.7,330],[x,455]],{strokeWidth:3});
});
text('commits here are signed with the same name',1000,810,52);
text('--global = for every project on this computer',1000,865,46);
signature();
