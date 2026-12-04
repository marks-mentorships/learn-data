// size: 2000x900
// out: ../learn_airflow/lessons/img/deferrable_sensor_defer_flow.png
// Reader gets: the sensor pokes once on a worker, defers to the triggerer while it waits, and comes back to a worker only when the file is there.
const wy=190, ty=590;
text('worker',60,wy+15,54,'start');
text('triggerer',60,ty+15,54,'start');
// 1. poke once
rect(360,wy-70,300,140,{fill:'#fff',fillStyle:'solid'});text('1. poke once',510,wy+15,44);
// 4. finish
rect(1560,wy-70,320,140,{fill:'#fff',fillStyle:'solid'});text('4. finish',1720,wy+15,48);
// free slot
highlight(760,wy-55,700,110);
text('slot free',1110,wy+15,56);
// 2. defer
arrow([[560,wy+80],[600,(wy+ty)/2],[720,ty-40]]);
text('2. self.defer()',640,(wy+ty)/2+10,44,'start');
// 3. triggerer watches
rect(720,ty-70,780,140);
text('3. async watch',1110,ty+15,48);
text('.airflow/sensor_test.txt',1110,ty+150,42,'middle',GREY);
// condition met, wake up
arrow([[1500,ty-40],[1640,(wy+ty)/2],[1700,wy+80]],{stroke:BLUE,strokeWidth:3.2});
text('file is there',1680,(wy+ty)/2+10,44,'start');
signature();
