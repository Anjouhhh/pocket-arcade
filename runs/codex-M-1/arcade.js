const $=selector=>document.querySelector(selector);
const panel=$('#panel');
const screenButtons=$('#screen-touch');
const keys=new Set(), sources=new Map();
const stored=key=>{ try { return localStorage.getItem('pa01.'+key); } catch { return null; } };
function save(key,value) { try { localStorage.setItem('pa01.'+key,value); } catch { /* Private browsing */ } }

let index=0, mode='title', game=null, result='', audio, sound=stored('sound')!=='off';
let elapsedTime=0, previous=0;
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const sounds={
  tick:[495], start:[330,495,660], jump:[262,524], point:[698,932],
  hit:[138,98,65], push:[147], win:[392,494,587,784,988], over:[220,165,147,110]
};
function beep(name) {
  if(!sound) return;
  try {
    audio??=new AudioContext();
    if(audio.state==='suspended') audio.resume();
    const duration=name==='tick'?.049:name==='win'?.11:.075;
    sounds[name].forEach((frequency,i)=>{
      const osc=audio.createOscillator(),gain=audio.createGain(),when=audio.currentTime+i*duration;
      osc.type=name==='hit'?'triangle':'square';
      osc.frequency.value=frequency;
      gain.gain.setValueAtTime(.0001,when);
      gain.gain.exponentialRampToValueAtTime(.038,when+.005);
      gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
      osc.connect(gain).connect(audio.destination);
      osc.start(when);osc.stop(when+duration+.01);
    });
  } catch { /* Sound is optional on devices without Web Audio. */ }
}
function setTool(id,pressed,icon,label) {
  const el=$(id);
  el.setAttribute('aria-pressed',pressed);
  el.setAttribute('aria-label',label);
  el.querySelector('use').setAttribute('href','#'+icon);
  el.querySelector('span').textContent=label;
}
function soundLabel() { setTool('#audio',sound,sound?'sound':'quiet',sound?'Sound on':'Sound off'); }
soundLabel();
$('#audio').onclick=()=>{
  sound=!sound; save('sound',sound?'on':'off');
  soundLabel(); beep('tick');
};

function announce(text) { $('#announce').textContent=text; }
function setMode(next) {
  mode=next;
  const name=catalog[index].name;
  document.body.classList.toggle('playing',next==='play'||next==='paused');
  document.body.classList.toggle('off',next==='off');
  $('#power').setAttribute('aria-pressed',next!=='off');
  screenButtons.hidden=next==='off'||next==='play';
  const prompt={title:'Play '+name,paused:'Resume',over:'Try again',win:'Play again'};
  screenButtons.children[1].setAttribute('aria-label',prompt[mode]||'Play');
  screenButtons.children[0].hidden=screenButtons.children[2].hidden=next!=='title';
  const status={title:'Press Start',paused:'Paused. Start to resume or Select to quit',play:catalog[index].goal,
    off:'Power off',win:'Complete! '+result,over:'Game over. '+result};
  const label=name+'. '+status[next];
  lcd.setAttribute('aria-label',label);
  announce(label);
  paint();
}
function choose(n) {
  if(mode!=='title') clearInput();
  index=(n+catalog.length)%catalog.length; game=null;
  $('#game-name').textContent=catalog[index].name;
  $('#game-number').textContent='GAME '+num(index+1)+' / '+num(catalog.length);
  setMode('title'); beep('tick');
}
function finish(won,summary,score) {
  result=summary;
  if(won) {
    const key='best'+index, last=stored(key);
    if(!last||Number(last)>score) save(key,score);
  }
  setMode(won?'win':'over');
  beep(won?'win':'over');
}
function run() {
  game=catalog[index].make(finish,beep);
  setMode('play'); beep('start');
}
function pause() {
  clearInput();
  if(mode==='play') setMode('paused');
}
function press(key) {
  if(mode==='off') {
    if(key==='start'||key==='a') choose(index);
    return;
  }
  if(mode==='title') {
    if(key==='start'||key==='a') run();
    else if(key==='left'||key==='up'||key==='b') choose(index-1);
    else choose(index+1);
  } else if(mode==='play') {
    if(key==='start'||key==='select') { pause(); beep('tick'); }
    else game.press?.(key);
  } else if(key==='start'||key==='a') {
    if(mode==='paused') { setMode('play'); beep('tick'); }
    else run();
  } else if(key==='select'||key==='b') choose(index);
}
function paint() {
  if(mode==='off') return;
  if(mode==='title') { titleScreen(index,reduceMotion.matches?0:elapsedTime); return; }
  game.paint();
  if(mode==='play') return;
  const paused=mode==='paused';
  box(7,19,146,75); box(8,20,144,73,4); box(10,22,140,69);
  center(paused?'PAUSED':mode==='win'?'CLEARED!':'GAME OVER',29,4,2);
  center(paused?catalog[index].name.toUpperCase():result,50,3);
  center(paused?'START  RESUME':'START   RETRY',67,4);
  center('SELECT   MENU',79,4);
}
function frame(ms) {
  const dt=Math.min(.08,(ms-previous)/1000);
  previous=ms;
  if(!$('#front').hidden && !panel.open) {
    const before=elapsedTime;
    elapsedTime+=dt;
    if(mode==='play') {
      let remaining=dt;
      while(remaining>0 && mode==='play') {
        const step=Math.min(remaining,1/100);
        game.update(step,keys);
        remaining-=step;
      }
      paint();
    } else if(mode==='title' && !reduceMotion.matches && Math.floor(before*12)!==Math.floor(elapsedTime*12)) paint();
  }
  requestAnimationFrame(frame);
}

// Keys, pointer capture and assistive clicks share one set of held directions.
function light(key,on) {
  const el=$('.case [data-action="'+key+'"]:not(#screen-touch button)');
  el?.classList.toggle('pressed',on);
}
function release(token) {
  const key=sources.get(token);
  if(!key) return;
  sources.delete(token);
  if(![...sources.values()].includes(key)) { keys.delete(key);light(key,false); }
}
function hold(token,key) {
  if(sources.get(token)===key) return;
  release(token);
  if(!key) return;
  const first=!keys.has(key);
  sources.set(token,key); keys.add(key);
  light(key,true);
  if(first) press(key);
}
function clearInput() {
  for(const id of sources.keys()) release(id);
}
const keymap={
  ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',
  KeyW:'up',KeyA:'left',KeyD:'right',KeyS:'down',
  KeyZ:'a',Space:'a',KeyX:'b',Enter:'start',NumpadEnter:'start',ShiftLeft:'select',ShiftRight:'select'
};
window.addEventListener('keydown',e=>{
  if(panel.open||e.metaKey||e.altKey||e.ctrlKey) return;
  if($('#front').hidden) {
    if(e.key==='Escape') toggleView();
    if(e.key==='ArrowRight'||e.key==='ArrowLeft') {
      e.preventDefault(); showLayer(layerIndex+(e.key==='ArrowLeft'?-1:1));
    }
    return;
  }
  const key=keymap[e.code];
  if(e.key==='Escape') { pause(); return; }
  if(!key||e.code.startsWith('Shift') && document.activeElement.matches('button')) return;
  if((key==='start'||e.code==='Space') && document.activeElement.matches('button')) return;
  e.preventDefault();
  if(!e.repeat) {
    if(document.activeElement.matches('button')) lcd.focus({preventScroll:true});
    hold(e.code,key);
  }
});
window.addEventListener('keyup',e=>release(e.code));
window.addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) pause(); });
function directionAt(e) {
  const r=$('#direction').getBoundingClientRect();
  const x=e.clientX-r.x-r.width/2, y=e.clientY-r.y-r.height/2;
  if(Math.hypot(x,y)<r.width*.07 || Math.hypot(x,y)>r.width*.75) return null;
  return Math.abs(x)>Math.abs(y)?(x<0?'left':'right'):(y<0?'up':'down');
}
const dpad=$('#direction');
dpad.onpointerdown=e=>{
  if(e.button!==0) return;
  e.preventDefault();
  dpad.setPointerCapture(e.pointerId);
  hold(e.pointerId,directionAt(e));
};
dpad.onpointermove=e=>{ if(dpad.hasPointerCapture(e.pointerId)) hold(e.pointerId,directionAt(e)); };
for(const button of document.querySelectorAll('[data-action]')) {
  const key=button.dataset.action;
  if(!dpad.contains(button)) button.onpointerdown=e=>{
    if(e.button!==0) return;
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    hold(e.pointerId,key);
  };
  button.onclick=e=>{ if(e.detail===0) press(key); };
}
for(const event of ['pointerup','pointercancel','lostpointercapture']) window.addEventListener(event,e=>release(e.pointerId));
document.addEventListener('pointerdown',()=>{
  if(document.activeElement.matches('button')) document.activeElement.blur();
},true);
document.addEventListener('click',e=>{
  if(e.detail && document.activeElement===e.target.closest('button')) document.activeElement.blur();
});
$('.hardware').oncontextmenu=e=>e.preventDefault();
$('#power').onclick=()=>{
  if(mode==='off') choose(index);
  else { clearInput(); game=null; setMode('off'); beep('hit'); }
};
$('.picker .prev').onclick=()=>choose(index-1);
$('.picker .next').onclick=()=>choose(index+1);

function openSheet(html) {
  pause();
  $('#sheet').innerHTML=html;
  panel.showModal();
  panel.scrollTop=0;
}
panel.querySelector('.x').onclick=()=>panel.close();
panel.onclose=()=>{ if(!$('#front').hidden) lcd.focus({preventScroll:true}); };
panel.onclick=e=>{
  if(e.target!==panel) return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom) panel.close();
};
function showHelp() {
  const info=catalog[index];
  const rows=[
    ['D-pad', '← ↑ ↓ →', info.direction],
    ['A','Z / Space',info.a],['B','X',info.b],
    ['Start','Enter','Play or pause'],['Select','Shift','Next game or exit pause']
  ];
  openSheet('<small>PA-01 &nbsp; / &nbsp; CONTROLS</small><h2 id="panel-title">'+info.name+'</h2><p>'+info.goal+
    '</p><table><thead><tr><th>Console</th><th>Keyboard</th><th>Action</th></tr></thead><tbody>'+
    rows.map(([button,key,action])=>'<tr><th>'+button+'</th><td><kbd>'+key+'</kbd></td><td>'+action+'</td></tr>').join('')+
    '</tbody></table><p class="sub">Tap or hold the controls on the handheld. At the title, use left and right to change games. During play, press Select twice to return to the title.</p>');
}
$('#help').onclick=showHelp;
$('#cartridge').onclick=()=>{
  openSheet('<small>PA-01 &nbsp; / &nbsp; CARTRIDGES</small><h2 id="panel-title">Choose a game</h2>'+
    catalog.map(({name},i)=>{
      const score=stored('best'+i);
      return '<button class="game-option"><canvas width="160" height="112" aria-hidden="true"></canvas><span><strong>'+name+
      '</strong><small>'+(score?'Best '+score+(i===2?' moves':'s'):i===index?'Loaded':['Driving','Platformer','Puzzle'][i])+'</small></span><svg class="icon"><use href="#arrow"/></svg></button>';
    }).join('')+'<p class="sub">Loading a cartridge starts a fresh round.</p>');
  const old=ctx.getImageData(0,0,160,112);
  panel.querySelectorAll('.game-option').forEach((button,i)=>{
    titleScreen(i,0);
    button.querySelector('canvas').getContext('2d').drawImage(lcd,0,0);
    button.onclick=()=>{ panel.close(); lcd.focus({preventScroll:true}); choose(i); };
  });
  ctx.putImageData(old,0,0);
};
function showPart(i) {
  const part=parts[i];
  openSheet('<small>COMPONENT '+num(i+1)+' / 06</small><div class="illustration">'+drawing(i)+'</div><h2 id="panel-title">'+
    part.label+'</h2><kbd>'+part.spec+'</kbd><p>'+part.text+'</p>'+
    '<button id="locate" class="tool primary"><svg class="icon"><use href="#layers"/></svg>Show in exploded view</button>');
  $('#locate').onclick=()=>{ panel.close(); toggleView(part.layer); };
}
annotate(showPart);
setMode('title');
requestAnimationFrame(frame);

let layerIndex=-1;
function showLayer(i) {
  layerIndex=(i+layers.length+2)%(layers.length+1)-1;
  // Keep the transparent layers in order even when the selected panel changes.
  document.querySelectorAll('.layer').forEach(el=>{
    const selected=Number(el.dataset.layer)===layerIndex;
    el.classList.toggle('selected',selected);
    el.classList.toggle('muted',!selected && layerIndex>=0);
  });
  document.querySelectorAll('.layer-btn').forEach((el,j)=>{
    el.setAttribute('aria-expanded',layerIndex===j);
    el.lastChild.textContent=layerIndex===j?'−':'+';
    el.nextElementSibling.hidden=layerIndex!==j;
  });
  announce(layers[layerIndex]?.[0]||'All layers');
}
function buildStack() {
  const rows=layers.map(([name,desc],i)=>'<div class="entry"><button class="layer-btn" aria-controls="p'+i+
    '"><span>'+num(i+1)+'</span>'+name+'<span aria-hidden="true">+</span></button><p id="p'+i+'">'+desc+'</p></div>');
  $('#exploded').innerHTML=stackArt()+'<div class="details"><small class="overline">PA-01 &nbsp; / &nbsp; ASSEMBLY</small>'+
    '<h2>Inside the console</h2><p class="description">Select a layer to isolate it. Select it again to see the whole assembly.</p>'+
    '<div class="layers">'+rows.join('')+'</div>'+
    '<button id="back" class="tool primary"><svg class="icon" aria-hidden="true"><use href="#pad"/></svg>Back to console</button></div>';
  const select=i=>showLayer(layerIndex===i?-1:i);
  document.querySelectorAll('.layer-btn').forEach((el,i)=>{el.onclick=()=>select(i);});
  document.querySelectorAll('.layer').forEach(el=>{el.onclick=()=>select(+el.dataset.layer);});
  $('#back').onclick=()=>toggleView();
}
function toggleView(i=-1) {
  pause();
  const open=$('#exploded').hidden;
  $('#front').hidden=open;
  $('#exploded').hidden=!open;
  $('.figure').textContent=open?'FIG. 02':'FIG. 01';
  $('#elevation').textContent=open?'EXPLODED VIEW':'FRONT VIEW';
  if(open) {
    if(!$('.stack')) buildStack();
    showLayer(i);
  } else lcd.focus({preventScroll:true});
  setTool('#inspect',open,open?'pad':'layers',open?'Play console':'Exploded view');
  window.scrollTo(0,0);
}
$('#inspect').onclick=()=>toggleView();
if(location.protocol!=='file:' && window.isSecureContext && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./offline.js').catch(()=>{
    announce('Offline reload is unavailable. Keep this tab open to play offline.');
  });
}
