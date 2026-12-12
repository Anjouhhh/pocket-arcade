const catalog = [
  { name:'Rally Run', make:rally, goal:'Pass 12 cars before you lose all three hearts. Pick a gap early and steer around traffic.',
    direction:'Steer left or right', a:'Turbo', b:'Brake', metric:'Time' },
  { name:'Moonbound', make:moon, goal:'Climb to the flag on platform 12. Jump through ledges from below and land on top. Keep above the bottom of the screen.',
    direction:'Move left or right', a:'Jump', b:'Float on descent', metric:'Time' },
  { name:'Box Logic', make:logic, goal:'Push every crate onto a flashing target. Clear all three rooms in as few moves as you can. You can only push one crate at a time.',
    direction:'Walk or push', a:'Undo a move', b:'Reset room', metric:'Moves' }
];

function banner(left,right='') {
  box(0,0,160,13);
  letters(left,4,3,4);
  letters(right,157-6*right.length,3,4);
}
function hint(text) {
  box(0,100,160,12);
  center(text,103,4);
}
function elapsed(t) { return t.toFixed(1)+'S'; }

function rally(end,beep) {
  const waves=[[0],[1],[-1],[0,1],[-1],[1],[0,-1],[0],[1,-1],[0]];
  const traffic=[];
  let x=80,passed=0,hp=3,t=0,next=.5,distance=0,wave=0,hit=0,boost=false,brake=false;
  const road = z => 80+Math.sin(distance*1.8)*(1-z)**2*25;
  const laneX = car => road(car.z) + car.lane*(4+39*car.z);
  function update(dt,keys) {
    t+=dt;
    hit=Math.max(0,hit-dt);
    brake=keys.has('b')||keys.has('down');
    boost=!brake && (keys.has('a')||keys.has('up'));
    const speed=(boost?.53:brake?.19:.34)+passed*.007;
    x=clamp(x+dt*105*(keys.has('right')-keys.has('left')),25,135);
    distance+=dt*speed;
    if(distance>=next) {
      for(const lane of waves[wave++%waves.length]) traffic.push({lane,z:0,crashed:false});
      next=distance+.6;
    }
    for(let i=traffic.length-1;i>=0;i--) {
      const car=traffic[i];
      car.z+=speed*dt;
      if(!car.crashed && car.z>=.83 && car.z<=.97 && Math.abs(x-laneX(car))<19) {
        car.crashed=true;
        if(!hit) {
          hp--; hit=1; beep('hit');
          if(!hp) return end(false, passed+'/12 PASSED');
        }
      }
      if(car.z>1.02) {
        traffic.splice(i,1);
        if(!car.crashed) {
          passed++; beep('point');
          if(passed===12) return end(true,elapsed(t),Math.round(t*10)/10);
        }
      }
    }
  }
  function paint() {
    mountains(41,distance*9);
    for(let j=0;j<60;j++) {
      const z=Math.sqrt(j/59), y=j+41, r=6+64*z;
      const line=Math.floor(8/(.2+z)+distance*19);
      const mid=road(z);
      box(0,y,160,1,line%6===0?1:2);
      box(mid-r-4*z,y,2*r+8*z+1,1,line%8<4?4:0);
      box(mid-r,y,2*r,1,1);
      if(line%8<4) for(const sign of [-1,1]) box(mid+sign*(r*.33)-z,y,1+2*z,1,3);
    }
    for (let i=0;i<5;i++) {
      const z=(distance*1.5+i*.2)%1;
      for(const side of [-1,1]) {
        const px=road(z)+side*(11+70*z), py=42+z*z*56;
        box(px,py-z*13,1+z*2,z*13,0);
        box(px,py-z*13,1+z*2,z*5,4);
      }
    }
    for(let i=traffic.length-1;i>=0;i--) {
      const car=traffic[i],z=car.z;
      const w=Math.round(5+17*z), h=Math.round(w*.76);
      const cx=Math.round(laneX(car)-w/2), y=Math.round(41+z*z*59-h);
      if(car.crashed) {
        for(let j=0;j<17;j++) box(cx+rand(j)*w,y+rand(j+17)*h,2,2,j%2?4:0);
        continue;
      }
      box(cx+2,y,w-4,h); box(cx,y+3,w,h-4);
      box(cx+3,y+1,w-6,Math.round(h*.3),3);
      box(cx+1,y+h*.43,w-2,Math.max(1,h*.18),4);
      box(cx+1,y+h-4,Math.max(1,w/5),2,3);
      box(cx+w-5,y+h-4,Math.max(1,w/5),2,3);
    }
    if(!hit || Math.floor(hit*12)%2===0) sprite(coupe,Math.round(x)-12,80);
    if(boost) for(const dx of [-8,6]) box(x+dx,95,3,3+Math.sin(t*40)*2,4);
    banner('PASS '+num(passed)+'/12',elapsed(t));
    for(let j=0;j<3;j++) {
      const heartX=75+10*j;
      for(let k=0;k<4;k++) box(heartX+k,6+k,7-2*k,1,j<hp?4:1);
      box(heartX,4,3,2,j<hp?4:1); box(heartX+4,4,3,2,j<hp?4:1);
    }
    hint(brake?'BRAKE':boost?'TURBO >>>':'A TURBO    B BRAKE');
  }
  return {update,paint};
}

function moon(end,beep) {
  const ledges=[80,116,62,27,85,133,79,29,69,125,89,34,82];
  const height=i=>i*23;
  const width=i=>i===0?68:i<6?39:31;
  let x=80,y=0,vy=0,ground=0,top=0,camera=0,t=0,jump=0,left=false,floating=false;
  function press(key) {
    if(key==='a'||key==='up') jump=.15;
  }
  function update(dt,keys) {
    t+=dt;
    const dx=keys.has('right')-keys.has('left');
    if(dx) left=dx<0;
    x=clamp(x+86*dt*dx,6,154);
    if(ground!==null && jump>0) {
      vy=105; ground=null; jump=0; beep('jump');
    }
    jump=Math.max(0,jump-dt);
    if(ground!==null && Math.abs(ledges[ground]-x)>width(ground)/2+3) ground=null;
    if(ground===null) {
      const old=y;
      vy-=dt*170;
      floating=keys.has('b') && vy<0;
      if(floating) vy=Math.max(-25,vy);
      y+=vy*dt;
      if(vy<=0) for(let i=0;i<ledges.length;i++) {
        if(old>=height(i) && y<=height(i) && Math.abs(x-ledges[i])<=width(i)/2+3) {
          y=height(i); ground=i; vy=0; floating=false;
          if(i>top) { top=i; beep('point'); }
          if(i===ledges.length-1) return end(true,elapsed(t),Math.round(t*10)/10);
          break;
        }
      }
    }
    camera+=(Math.max(0,height(top)-24)-camera)*Math.min(1,dt*7);
    if(y<camera-12) end(false,'DECK '+top+'/12');
  }
  function paint() {
    stars(t,camera*.25);
    disc(133,28,12,1);disc(137,24,10,0);
    for(let i=0;i<ledges.length;i++) {
      const py=94-height(i)+camera;
      if(py<3||py>102) continue;
      const px=ledges[i];
      platformArt(px-width(i)/2,py,width(i));
      if(i===12) {
        box(px,py-18,1,18,4);box(px+1,py-18,11,7,4);box(px+7,py-15,6,2,1);
      }
    }
    const py=94-y+camera;
    sprite(suit,x-6,py-12,1,left);
    if(floating) {
      box(x-5,py,2,4,4); box(x+2,py,2,4,4);
    }
    banner('DECK '+num(top)+'/12',elapsed(t));
    hint('A JUMP    B FLOAT');
  }
  return {update,paint,press};
}

// Walls, empty floor, goals, the starting player and movable crates, respectively.
const rooms = [
  ['##########','#        #','#   # .  #','# @ $    #','#   #    #','#        #','##########'],
  ['##########','#     #  #','# .#   . #','#  $  $  #','#  #     #','#   @    #','##########'],
  ['##########','#     .  #','# . $ #  #','# # @  . #','#  $ $   #','#    #   #','##########']
];
function logic(end,beep) {
  const dirs={left:-1,right:1,down:10,up:-10};
  let room=0,moves=0,history,board,player,crates,t=0,delay=0,held,done=0;
  function load() {
    board=rooms[room].join('');
    player=board.indexOf('@');
    crates=Array.from(board,(c,i)=>c==='$'?i:-1).filter(n=>n>=0);
    history=[]; held=null; done=0;
  }
  load();
  function move(d) {
    const next=player+d, ci=crates.indexOf(next);
    if(board[next]==='#') return;
    if(ci>=0 && (board[next+d]==='#'||crates.includes(next+d))) return;
    history.push([player,crates.slice()]);
    player=next;
    moves++;
    if(ci>=0) {
      crates[ci]+=d;
      beep(board[crates[ci]]==='.'?'point':'push');
      if(crates.every(n=>board[n]==='.')) done=.65;
    }
  }
  function press(key) {
    if(done) return;
    if(key in dirs) { move(dirs[key]); held=key; delay=.32; }
    if(key==='a' && history.length) { [player,crates]=history.pop(); held=null; beep('tick'); }
    if(key==='b') { load(); beep('hit'); }
  }
  function update(dt,keys) {
    t+=dt;
    if(done) {
      done-=dt;
      if(done<=0) {
        if(room===rooms.length-1) return end(true,moves+' MOVES',moves);
        room++; load(); beep('start');
      }
    } else if(held && keys.has(held)) {
      delay-=dt;
      if(delay<=0) { move(dirs[held]); delay=.14; }
    } else held=null;
  }
  function paint() {
    box(0,0,160,112,1);
    for(let i=0;i<board.length;i++) {
      const x=20+(i%10)*12,y=14+Math.floor(i/10)*12;
      if(board[i]==='#') {
        box(x,y,12,12); box(x+1,y+1,11,11,2); box(x+1,y+1,11,1,3);
        box(x+1,y+10,11,2,1); dot(x+3,y+4); dot(x+9,y+8);
        continue;
      }
      box(x,y,12,12,4); dot(x,y,2);
      if(board[i]==='.') {
        disc(x+6,y+6,4,0);
        disc(x+6,y+6,2,Math.floor(t*3)%2?2:4);
      }
      if(crates.includes(i)) crate(x,y,12,board[i]==='.');
      else if(player===i) sprite(bot,x,y);
    }
    banner('ROOM '+(room+1)+'/3',moves+' MOVES');
    hint(done?'ROOM CLEAR!':'A UNDO    B RESET');
  }
  return {update,paint,press};
}
