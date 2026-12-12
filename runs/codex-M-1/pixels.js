// Each glyph stores seven five-bit rows, from top to bottom.
const lcd = document.querySelector('#lcd');
const ctx = lcd.getContext('2d', {alpha:false});
const inks = ['#182615','#42572d','#809846','#acc55d','#d1e582'];
const glyphs = {
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],
 D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
 G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],
 J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
 M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],
 P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],
 S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
 V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],
 Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],
 3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],
 6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],
 9:[14,17,17,15,1,1,14],'.':[0,0,0,0,0,6,6],'/':[1,1,2,4,8,16,16],
 '+':[0,4,4,31,4,4,0],'-':[0,0,0,31,0,0,0],':':[0,4,4,0,4,4,0],
 '!':[4,4,4,4,4,0,4],'<':[1,2,4,8,4,2,1],'>':[16,8,4,2,4,8,16]
};
const clamp = (x,lo,hi) => Math.max(lo, Math.min(hi,x));
function box(x,y,w,h,ink=0) {
  ctx.fillStyle = inks[ink];
  ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function dot(x,y,c=0) { box(x,y,1,1,c); }
function disc(x,y,r,c) {
  for (let row=-r;row<=r;row++) {
    const h = Math.round(Math.sqrt(r*r-row*row));
    box(x-h,y+row,2*h+1,1,c);
  }
}
function sprite(art,x,y,scale=1,flip=false) {
  art.forEach((line,j) => {
    for (let i=0;i<line.length;i++) {
      if (line[i]!=='.') box(x+(flip?line.length-i-1:i)*scale,y+j*scale,scale,scale,+line[i]);
    }
  });
}
function letters(str,x,y,c=0,scale=1,spacing=1) {
  for (const ch of String(str)) {
    glyphs[ch]?.forEach((row,j) => {
      for (let i=0;i<5;i++) if (row & (16>>i)) box(x+i*scale,y+j*scale,scale,scale,c);
    });
    x+=scale*5+spacing;
  }
}
function center(str,y,c=0,scale=1,spacing=1) {
  letters(str, (160 - str.length*(5*scale+spacing) + spacing)/2,y,c,scale,spacing);
}
function logotype(str,y,slant=0) {
  const tracking = str.includes(' ') ? 18 : 17;
  const width = str.includes(' ') ? (str.length-1)*tracking+6 : str.length*tracking-2;
  // Hand-cut, stepped italic with a light keyline and a solid lower shadow.
  function pass(dy,fat,color) {
    for (let j=0;j<21;j++) {
      let x=Math.round(80-width/2+(10-j)*slant);
      for (const ch of str) {
        const bits=glyphs[ch]?.[Math.floor(j/3)] || 0;
        for (let i=0;i<5;i++) if (bits & (16>>i)) {
          box(x+3*i-fat,y+j+dy-fat,tracking-14+fat*2,1+fat*2,color);
        }
        x+=ch===' '?8:tracking;
      }
    }
  }
  pass(2,2,0); pass(0,2,4); pass(0,0,0);
}
function cloud(x,y,c=4) {
  box(x,y,26,1,c); box(x+3,y-2,16,2,c); box(x+7,y-4,9,3,c);
  box(x+11,y-5,3,1,c); box(x+28,y,3,1,c);
}
function pine(x,y,h,c) {
  box(x,y-h,1,h,c);
  for(let j=1;j<h-1;j++) {
    let r=Math.floor(j*.23+(j%4)*.5);
    box(x-r,y-h+j,2*r+1,1,c);
  }
}
function rand(n) { const a=Math.sin(n*524.273)*1756.921; return a-Math.floor(a); }
function mountains(horizon,t) {
  box(0,0,160,horizon,3);
  const offset=Math.floor(t*1.8)%200;
  for (let j=0;j<5;j++) cloud((j*44+offset)%200-30, horizon-27-j%3*8);
  disc(98,horizon-16,15,4);
  for(let j=0;j<3;j++) box(82,horizon-15+j*4,32,1,3);
  box(0,horizon-9,160,9,4);
  for(let j=0;j<9;j++) for(let x=j%2;x<160;x+=2) {
    if (rand(x+3*j)>.26+j*.09) dot(x,horizon-9+j,3);
  }
  const ridge=[[0,21],[9,15],[17,19],[23,14],[45,30],[55,21],[61,24],[81,8],
               [90,11],[98,7],[125,26],[132,21],[140,24],[160,11]];
  for (let k=1;k<ridge.length;k++) {
    const [x0,a]=ridge[k-1], [x1,b]=ridge[k];
    for(let x=x0;x<x1;x++) {
      const height=Math.round(a+(x-x0)*(b-a)/(x1-x0)+rand(x)*2);
      const shade=b<a ? 1:2;
      box(x,horizon-height,1,height,shade);
      const snow = Math.max(0,(height-19)*(.25+rand(x+340)*.5));
      box(x,horizon-height,1,snow,shade===2 ? 4:3);
      if (rand(x)>.5) box(x,horizon-height+snow+2,1,rand(x+.5)*4,shade===2?3:2);
    }
  }
  for (let x=0;x<160;x++) {
    const a=4+Math.abs(x-80)*.088+Math.sin(x/6)*1.7+rand(x)*2;
    box(x,horizon-a,1,a+1,1);
    if (x%3===0) pine(x,horizon,Math.round(a+rand(x*3)*4),1);
  }
  for (let x=-3;x<164;x+=4) {
    const h=Math.abs(x-80)-34;
    pine(x,horizon+2,Math.round(2+Math.max(h,0)*(.25+rand(x+.7)*.55)),0);
  }
}
// A rear view in quarter tones. The tiny paired lamps remain visible in motion.
const coupe = [
 '.......00000000000.......',
 '......0444444444440......',
 '.....040000000000040.....',
 '....04022322221110040....',
 '.00040222222111111004000.',
 '.01000000000000000000010.',
 '...0444444444444444440...',
 '.00433333333333333333400.',
 '.04444444444444444444440.',
 '.00000000000000000000000.',
 '.04340340014441004304340.',
 '.00000000000000000000000.',
 '.03221111033333011112230.',
 '.00000000000000000000000.',
 '..000...............000..'
];
function panorama(t) {
  const sky=63;
  mountains(sky,t);
  box(0,sky,160,40,2);
  for(let y=0;y<36;y++) {
    const q=y/36, mid=81+Math.sin(q*4)*6;
    const w=5+q*83, run=Math.floor(8/(q+.15)+t*4);
    box(0,sky+y,160,1,run%5===0?1:2);
    box(mid-w-7*q,sky+y,2*w+14*q,1,run%6<3?0:4);
    box(mid-w,sky+y,2*w,1,1);
    if (run%6<4) {
      for(const side of [-.54,.54]) box(mid+side*w,sky+y,1+q*4,1,4);
    }
  }
  for(const x of [16,137]) {
    box(x+4,60,2,11); box(x-1,55,12,8); box(x,56,10,6,4);
    for(let j=0;j<5;j++) box(x+3+(x<80?1:-1)*(2-Math.abs(j-2)),56+j,4,1);
  }
  box(51,94,57,2); box(58,96,44,1);
  sprite(coupe,55,66,2);
  logotype('RALLY RUN',9,.27);
}
const bot = [
 '...00000....',
 '..0444440...',
 '.040000040..',
 '.040404040..',
 '.030000030..',
 '..0111110...',
 '.004444400..',
 '03040304030.',
 '01044444010.',
 '.000000000..',
 '..030.030...',
 '..000.000...'
];
const suit = bot.map(row=>row.replaceAll('0','1').replaceAll('3','4'));
function stars(t,scroll=0) {
  box(0,0,160,112,0);
  for(let i=0;i<60;i++) {
    let x=rand(61+i)*159, y=(rand(629+i)*112+scroll)%112;
    dot(x,y,i%3+1);
    if (i%10===0 && Math.sin(t*2+i)>.3) {
      box(x-1,y,3,1,3); box(x,y-1,1,3,3);
    }
  }
}
function platformArt(x,y,w) {
  box(x,y,w,2,4); box(x+1,y+2,w-2,2,2); box(x+3,y+4,w-6,1,1);
  for (let i=1;i<w-3;i+=5) box(x+i,y+2,2,1,1);
}
function moonTitle(t) {
  stars(t);
  disc(118,70,28,2); disc(113,66,25,3);
  for(const [x,y,r] of [[98,61,5],[119,49,3],[123,72,8],[112,68,2],[111,85,4]]) {
    disc(x,y,r,4); disc(x,y-1,r,2);
  }
  for(let y=0;y<16;y++) box(55+y*6,87-y*2,15,1,4);
  platformArt(0,86,53); platformArt(67,73,40); platformArt(128,50,35);
  sprite(suit,26,43+Math.sin(t*3)*3,3);
  logotype('MOONBOUND',10,.06);
}
function crate(x,y,s,solved=false) {
  box(x,y,s,s);
  box(x+1,y+1,s-2,s-2,solved?4:2);
  box(x+1,y+1,s-2,1,4);
  box(x+2,y+2,s-4,s-4,solved?1:0);
  for(let j=2;j<s-2;j++) {
    box(x+j,y+j,1,1,solved?4:3);
    box(x+s-1-j,y+j,1,1,solved?4:3);
  }
}
function boxTitle(t) {
  box(0,0,160,112,3);
  for(let i=0;i<170;i+=12) {
    const y=39+rand(i)*34;
    box(i,y,13,50,2);
    for(let j=2;j<40;j+=6) box(i+1,y+j,8,3,3);
  }
  for(let x=0;x<163;x+=14) {
    box(x,86,14,11); box(x+1,87,12,2,4);
    for(let j=0;j<5;j++) box(x+8-j,91+j,5,1,2);
  }
  crate(-6,60,26); crate(78,60,26); crate(104,60,26); crate(104,34,26);
  crate(130,60,26); crate(130,34,26);
  sprite(bot,34+Math.round(Math.sin(t*3)),50,3);
  logotype('BOX LOGIC',10,0);
}
const titleArt = [panorama, moonTitle, boxTitle];
function titleScreen(index,t) {
  titleArt[index](t);
  box(0,97,160,15); box(0,97,160,1,4);
  center('PRESS START',101,4,1,2);
  const d=Math.round(Math.sin(t*4));
  for(let i=-3;i<=3;i++) {
    const w=4-Math.abs(i);
    box(16-w+d,104+i,w,1,4); box(144-d,104+i,w,1,4);
  }
}
