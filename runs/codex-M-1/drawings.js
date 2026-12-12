const parts = [
  {
    label:'LCD display', spec:'160 × 112 px', pos:[35,156], row:17,
    text:'A smoked lens sits over the display. The black surround hides the ribbon cable and the inactive border of the panel. Each game uses the same five shades of green.',
    layer:1
  },
  {
    label:'D-pad', spec:'4-way rocker', pos:[30,426], row:54,
    text:'The cross rocks on a single pivot. Press one arm and the pad underneath closes a contact on the board. Slide a thumb across the cross to change direction.',
    layer:2
  },
  {
    label:'System keys', spec:'Select / Start', pos:[76,526], row:85,
    text:'Two small plungers share a rubber return strip. Select cycles cartridges on the title screen. Start runs the game and pauses it mid-round.',
    layer:2
  },
  {
    label:'Outer shell', spec:'ABS plastic', pos:[390,82], row:17,
    text:'The rounded front and back meet at a recessed seam. A lip holds the lens flush with the face. The four ribs inside the case keep the circuit board clear of the back wall.',
    layer:0
  },
  {
    label:'Action buttons', spec:'A / B input', pos:[369,394], row:54,
    text:'Two independent plungers travel inside the angled recess. Each has its own flexible dome. Holding one down leaves the other free to move.',
    layer:2
  },
  {
    label:'Speaker', spec:'8 Ω · 0.5 W', pos:[363,519], row:85,
    text:'A small cone sits behind the six angled slots. The openings let the sound through while the ribs protect the cone from your thumb. The arcade synthesizes each tone as you play.',
    layer:3
  }
];
const num = n => String(n).padStart(2,'0');
const path = (d,fill='none',width=1.4) => '<path d="'+d+'" fill="'+fill+'" stroke-width="'+width+'"/>';
const paper='#f7f6ee', shade='#d7d8cd', dark='#2b312c';
function cylinder(x,y,r,h) {
  const e=r*.46;
  const side='M'+(x-r)+' '+y+'v'+h+'a'+r+' '+e+' 0 1 0 '+2*r+' 0v-'+h;
  let s=path(side,shade);
  for(let i=2;i<r*2;i+=3) {
    const y0=y+e*Math.sqrt(1-((i-r)/r)**2);
    s+=path('M'+(x-r+i)+' '+y0+'v'+(h-.4),'none',.6);
  }
  return s+'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+e+'" fill="'+paper+'" stroke-width="1.4"/>';
}
function padDrawing() {
  // Project the profile downwards and join the exposed faces.
  const p=[[0,22],[22,22],[22,0],[42,0],[42,22],[64,22],[64,42],[42,42],[42,64],[22,64],[22,42],[0,42]];
  const xy=(x,y,h=0)=>[56+(x-y)*.95,3+(x+y)*.5+h];
  const poly = (h)=>'M'+p.map(([x,y])=>xy(x,y,h)).join('L')+'Z';
  let s=path(poly(11),shade);
  for(let i=0;i<p.length;i++) {
    const a=p[i],b=p[(i+1)%12];
    if(b[0]<a[0]||b[1]>a[1]) {
      s+=path('M'+xy(...a)+'L'+xy(...b)+'v11L'+xy(...a,11)+'Z',b[0]<a[0]?shade:paper);
      for(let j=1;j<8;j++) s+=path('M'+xy(...a.map((v,k)=>v+(b[k]-v)*j/8))+'v11','none',.4);
    }
  }
  return s+path(poly(0),paper)+'<ellipse cx="56" cy="35" rx="8" ry="4"/>'+
    path('M30 20l10 1-7 4zM83 49l-10-1 6-4zM28 49l3-5 7 4zM82 20l-3 5-7-4z',dark,.6);
}
function drawing(index) {
  let s='';
  switch(index) {
    case 0:
      s=path('M5 25l41-20 60 28v12L65 67 5 38z',shade)+
        path('M5 25 46 5l60 28-41 22z',paper)+
        path('M13 25 46 9l52 24-33 17z',shade)+
        path('M15 26 46 11l50 23M65 55v12M5 30l60 29 41-22M5 34l60 29 41-22','none',.9)+
        path('M34 31l1-14m4 16 1-18m3 20 1-22m30 29 1-13m3 10 1-7','#fff0',.55)+
        path('M19 42v6l18 9v7l16 8v-9l-6-3v-5z',paper);
      for(let i=0;i<6;i++) s+=path('M'+(39+i*2.5)+' '+(59+i*1.25)+'v5','none',.65);
      break;
    case 1: s=padDrawing();break;
    case 2:
      for (const [x,y] of [[58,6],[5,30]]) {
        s+='<g transform="translate('+x+' '+y+')">'+
        path('M1 23V17L36 1q13-2 13 6v9q0 3-5 5L13 36Q1 39 1 30Z',shade)+
        path('M5 15 34 1Q44-2 49 4q2 5-5 8L14 26Q4 29 1 23q-2-5 4-8Z',paper)+
        path('M1 23q3 7 13 4l30-14q4-2 5-5M2 28q2 6 12 3l30-14q4-2 5-5M9 16l21-10','none',.8)+'</g>';
      }break;
    case 3:
      s=path('M9 24 45 5q4-2 11 1l44 25q5 2 5 6v10q0 4-5 7L64 73q-6 3-11-1L10 47Q5 45 5 40V30q0-4 4-6Z',shade)+
        path('M9 24 45 5q4-2 11 1l44 25q10 6 0 12L64 62q-6 3-11 0L10 38q-10-7-1-14Z',paper)+
        path('M5 34q0 5 6 8l42 25q5 4 11 0l36-19q4-2 5-6M57 64v9M62 63v10M14 28 49 9l22 12-35 19Z M17 30l32-18 19 11M49 9v3','none',1);
      s+=path('M51 39l4-2 5 2 4-2 4 2-4 2 4 2-4 2-4-2-4 2-4-2 4-2z',shade,1);
      s+='<ellipse cx="78" cy="32" rx="4" ry="2"/><ellipse cx="85" cy="39" rx="4" ry="2"/>'+
          path('M66 51l7-4M72 54l7-4M88 48l-6 3m2-6 7-4m-4 4 7-4','none',.8);
      break;
    case 4:
      s=cylinder(79,17,22,18)+cylinder(32,42,22,18)+
        path('M70 19l13-6-1 8m-7-4 7 2M22 42l11-5 6 3q3 2-3 3 3 3-4 4zM28 40l8 3','none',1.5);
      break;
    case 5:
      s=cylinder(56,47,22,11)+cylinder(56,34,39,10)+cylinder(56,30,42,5);
      for(const r of [38,34,30,27,24,12]) {
        s+='<ellipse cx="56" cy="30" rx="'+r+'" ry="'+(r*.46)+'" stroke-width="'+(r===30?1.65:.95)+'"/>';
      }
      s+=path('M48 32q9-6 16 0M26 55l5 3-4 8-7-3zM79 59l9-5 5 8-9 4Z',paper,1.1);
      break;
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="sketch" viewBox="0 0 112 80" fill="none" stroke="'+dark+'" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>';
}
function annotate(openPart) {
  const bench=document.querySelector('.bench'), unit=bench.querySelector('.unit');
  const callouts=bench.querySelector('.callouts'), leaders=bench.querySelector('.leaders');
  parts.forEach(({label,spec,row},i)=>{
    const button=document.createElement('button');
    button.className='callout '+(i>2?'r':'l');
    button.style.top=row+'%';
    button.innerHTML=drawing(i)+'<strong>'+label+'</strong><small>'+spec+'</small><span class="idnum">'+num(i+1)+'</span>';
    button.addEventListener('click',()=>openPart(i));
    for(const event of ['pointerenter','pointerleave','focus','blur']) {
      button.addEventListener(event,()=>leaders.children[i]?.classList.toggle('hot',event==='pointerenter'||event==='focus'));
    }
    callouts.append(button);
  });
  function route() {
    if(!bench.offsetWidth||!callouts.offsetWidth) return;
    const rect=bench.getBoundingClientRect(), scale=unit.getBoundingClientRect().width/400;
    leaders.innerHTML=parts.map(({pos},i)=>{
      const pin=callouts.children[i].querySelector('.idnum').getBoundingClientRect();
      const x=pin.x-rect.x+pin.width/2, y=pin.y-rect.y+pin.height/2;
      const tx=rect.width/2+(pos[0]-200)*scale, ty=pos[1]*scale;
      const s=i>2?-1:1, bend=Math.min(Math.abs(ty-y),Math.abs(tx-x)*.42);
      const end=s*Math.min(Math.abs(tx-x)*.35, Math.abs(pos[0]-(s===1?0:400))*scale+13);
      return '<g><path d="M'+x+' '+y+' H'+(tx-end-s*bend)+' L'+(tx-end)+' '+ty+' H'+tx+'"/><circle cx="'+tx+'" cy="'+ty+'" r="5"/></g>';
    }).join('');
  }
  const resize=new ResizeObserver(route);
  resize.observe(bench); resize.observe(unit); resize.observe(callouts.children[0]);
}

const layers=[
  ['Front shell','The orange face locates the lens and the button wells. The openings keep the caps aligned as they move. Screw posts on the back half line up with the corners.'],
  ['LCD module','A 160 × 112 pixel panel nests under the lens. The flexible orange ribbon folds down to a connector on the board. The dark mask frames the display.'],
  ['Buttons & membrane','The D-pad pivots in the left well. The two round caps move independently. Press a key and a conductive pad on the underside bridges a pair of copper tracks.'],
  ['Circuit board & speaker','The board reads the buttons and drives the display. Gold contacts sit directly under the keys. The round speaker lines up with the six openings on the lower right.'],
  ['Rear shell & battery','Four reinforcing ribs support the circuit board above the battery bay. Two cells sit in opposite directions, joined in series by the metal contacts.']
];
function stackArt() {
  const rect=(x,y,w,h,fill,r=2,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+extra+'/>';
  const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const legend=(x,y,ch,size)=>'<text x="'+x+'" y="'+y+'" fill="'+paper+'" stroke="none" font-family="Arial" font-weight="bold" font-size="'+size+'">'+ch+'</text>';
  const body='M20 0H240Q260 0 260 20V336Q260 382 214 382H20Q0 382 0 362V20Q0 0 20 0Z';
  const rocker='M50 235h28v26h26v28H78v26H50v-26H24v-28h26Z';
  const slot=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  const round=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 0 0 '+2*r+' 0a'+r+' '+r+' 0 0 0 -'+2*r+' 0Z';
  const holes=rocker+round(165,288,22)+round(214,262,22)+slot(50,332,33,12)+slot(98,332,33,12);
  const posts=[[10,12],[250,12],[10,366],[240,355]];
  const postHoles=posts.map(([x,y])=>round(x,y,3)).join('');
  const shadow=(d,face,side,h)=>{
    let html='';
    for(let n=h;n>0;n--) html+='<g transform="translate(0 '+n+')">'+path(d,side,.7)+'</g>';
    return html+path(d,face);
  };
  const ink='#32332c', orange='#ff6929', red='#bd3e10', gold='#f8bf4c';
  function front() {
    const window=slot(24,37,212,148);
    let s=shadow(body+window+holes+postHoles,orange,red,9);
    s+=path('M26 17H234Q247 17 247 29V184Q247 208 223 208H25Q13 208 13 196V30Q13 17 26 17Z'+window,ink);
    s+=circle(29,27,3,'#fd4c19');
    for(let j=0;j<4;j++) s+=path('M'+(192+8*j)+' 192h6l-3 9h-6Z',[red,orange,'#ff952e',gold][j],.5);
    s+=legend(26,200,'POCKET ARCADE',11);
    s+=circle(64,275,47,'none')+path('M152 264l49-26c31-16 56 31 25 48l-49 26c-31 16-56-31-25-48Z');
    for(let j=0;j<6;j++) s+=rect(182+j*9,319,4,35,ink,2,'transform="rotate(-28 207 335)"');
    return s;
  }
  function display() {
    let s=rect(15,28,230,174,ink,5)+rect(15,22,230,174,'#c2c4b6',5)+rect(20,27,220,164,ink)+rect(26,35,208,148,'#bad271');
    s+=path('M45 172 132 43h23L68 172ZM81 172l87-129h9L90 172Z','#cedf90',0);
    s+=path('M121 190h64v27h-12v20h-41v-20h-11Z','#f69937');
    for(let i=0;i<12;i++) s+=path('M'+(124+i*5)+' 195v14l'+(10-i*2)+' 10v15','none',.75);
    return s+rect(132,233,41,6,gold);
  }
  function controls() {
    let s=path('M55 225H75Q87 225 87 236V252H104Q115 252 115 264V286Q115 298 104 298H87V316Q87 326 74 326H55Q41 326 41 316V298H23Q13 298 13 286V264Q13 252 24 252H41V236Q41 225 55 225Z','#f0e4c6');
    s+=path('M152 264l49-26c31-16 56 31 25 48l-49 26c-31 16-56-31-25-48Z','#f0e4c6');
    s+=rect(42,325,98,28,'#f0e4c6',14);
    s+=shadow(rocker,'#52554d','#151814',6)+circle(64,275,9,ink);
    for(const [x,y,ch] of [[165,288,'B'],[214,262,'A']]) {
      s+=circle(x,y+6,20,ink)+circle(x,y,20,'#474a43')+legend(x-6,y+5,ch,16);
    }
    for(const x of [50,98]) s+=rect(x,335,33,12,ink,6)+rect(x,331,33,12,'#64645a',6);
    return s;
  }
  function board() {
    let s=rect(9,9,242,358,'#143529',17)+rect(9,5,242,357,'#37755c',17);
    s+=rect(179,-4,39,15,ink);
    for(let i=0;i<14;i++) {
      s+='<g stroke="#94b183">'+path('M'+(24+i*5)+' 228v-'+(125-i*6)+'l14-14h'+(52-i*4)+' M'+(154+i*5)+' 253v-'+(48+i*6)+'l-15-15v-17','none',1.2)+'</g>';
      s+=circle(24+i*5,228,1.9,gold);
      s+=rect(89+6*i,73,3,87,'#d6d4c5',.6);
      s+=rect(85,77+6*i,94,3,'#d6d4c5',.6);
    }
    s+=rect(89,76,86,82,ink,5)+circle(100,87,3,'#b6b8a2')+legend(105,119,'PA-01',14);
    s+=rect(98,31,106,13,'#d5d7c2');
    for(let i=0;i<24;i++) s+=rect(103+i*4,34,2,6,gold,.5);
    for(let i=0;i<6;i++) s+=rect(195,71+i*21,30,11,'#afc7a5')+rect(202,71+i*21,16,11,ink);
    for(const [x,y] of [[64,248],[64,302],[37,275],[91,275],[165,288],[214,262],[66,338],[114,338]]) {
      s+=circle(x,y,11,gold)+path('M'+(x-7)+' '+(y-9)+'v5h14v4h-14v4h14v5','none',2);
    }
    s+=circle(206,329,27,ink);
    for(const r of [24,20,17,8]) s+=circle(206,329,r,r===8?'#919282':'#484940');
    return s;
  }
  function rear() {
    let s=shadow(body,orange,red,12)+path('M25 9H235Q251 9 251 25V329Q251 372 207 372H25Q9 372 9 358V24Q9 9 25 9Z','#dd4c17');
    for(const x of [35,96,158,219]) s+=rect(x,30,5,173,orange);
    for(const [x,y] of posts) s+=circle(x,y,8,orange)+circle(x,y,3,red);
    s+=rect(35,222,190,109,ink,9);
    for(const y of [232,280]) {
      s+=rect(47,y,165,41,paper,8)+rect(y===232?54:179,y,26,41,gold);
      s+=rect(91,y,70,41,'#5e6256')+path('M51 '+(y+7)+'h150','none',.8);
      s+=path('M'+(y===232?59:184)+' '+(y+21)+'h15m-7-7v14','none',2);
    }
    return s;
  }
  const drawings=[front(),display(),controls(),board(),rear()];
  const offsets=[14,128,178,282,391];
  const projection=i=>'matrix(.88 .44 -.77 .4 316 '+offsets[i]+')';
  let svg='<svg class="stack" viewBox="0 0 570 682" fill-rule="evenodd" stroke="'+ink+'" stroke-width="1.45" stroke-linejoin="round" aria-label="Five layers of the PA-01" role="img">';
  for(const [x,y] of posts) {
    svg+='<path d="M'+(316+.88*x-.77*y)+' '+(y*.4+x*.44+14)+'v388" stroke-dasharray="5 5" stroke="#66695c" fill="none"/>';
  }
  for(let i=4;i>=0;i--) svg+='<g class="layer" data-layer="'+i+'"><g transform="'+projection(i)+'">'+drawings[i]+'</g></g>';
  return svg+'</svg>';
}
