// 월드맵 그리기와 지역 이동. 지역 설정은 src/data/regions.js 에 있습니다.
import { spr, drawPc } from './sprite.js';

// map-data: { regions, hub, start } — hub은 길이 모이는 가운데 지역, start는 처음 서 있는 곳
const CFG = JSON.parse(document.getElementById('map-data').textContent);
const REGIONS = CFG.regions, HUB = CFG.hub || 'ethics', START = CFG.start || REGIONS[REGIONS.length - 1].id;
const R = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
const $ = (i) => document.getElementById(i);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- pixel helpers ---------- */
const W=320,H=180,GW=80,GH=45;
const cv=$('world'),cx=cv.getContext('2d');
const P=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),w,h)};
const hash=(x,y,s=0)=>{let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,982451653))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return(h>>>0)/4294967296};
const vn=(x,y,sc,s)=>{const fx=x/sc,fy=y/sc,ix=Math.floor(fx),iy=Math.floor(fy),sm=t=>t*t*(3-2*t),u=sm(fx-ix),v=sm(fy-iy),a=hash(ix,iy,s),b=hash(ix+1,iy,s),c=hash(ix,iy+1,s),d=hash(ix+1,iy+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const seg=(px,py,[ax,ay],[bx,by])=>{const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(px-ax-t*dx,py-ay-t*dy)};
const RGB={};const rgb=h=>RGB[h]||(RGB[h]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));

const BIO={peak:['#8d84b6','#7a70a4','#a59cca'],forest:['#2f6b47','#265a3b','#3c7f56'],plain:['#6cbf4f','#5aa842','#82d064'],
 sand:['#e0c487','#cfb072','#ecd7a5'],bloom:['#8fd17a','#79bd66','#a6de90'],home:['#79c35a','#68af4b','#90d270']};
const ROADS=REGIONS.filter(r=>r.id!==HUB).map(r=>({a:R[HUB].spot,b:r.spot,br:!!r.bridge}));

/* ---------- world map ---------- */
let G=[];
function drawWorld(){
 G=[];
 const LAND=new Uint8Array(GW*GH),BI=new Uint8Array(GW*GH);
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){
  const x=i*4+2,y=j*4+2;let best=-9,bi=0;
  REGIONS.forEach((r,k)=>{const v=1-Math.hypot(x-r.x,y-r.y)/r.R;if(v>best){best=v;bi=k}});
  let v=best+(vn(i,j,5,1)-.5)*.45+(vn(i,j,2,2)-.5)*.18;
  ROADS.forEach(e=>{if(!e.br&&seg(x,y,e.a,e.b)<7)v=Math.max(v,.4)});
  if(i<1||j<1||i>GW-2||j>GH-2)v=-1;
  LAND[j*GW+i]=v>.22;BI[j*GW+i]=bi;
 }
 const L=(i,j)=>i>=0&&j>=0&&i<GW&&j<GH&&LAND[j*GW+i];
 const img=cx.createImageData(W,H),D=img.data;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=x>>2,j=y>>2,ox=x&3,oy=y&3,n=hash(x,y,7);let c;
  if(L(i,j)){const b=BIO[REGIONS[BI[j*GW+i]].bio];c=n<.16?b[1]:n>.88?b[2]:b[0];
   if(!L(i,j+1)&&oy>=2)c=oy==2?'#8a6040':'#5a3c28';
   else if((!L(i,j-1)&&oy==0)||(!L(i-1,j)&&ox==0)||(!L(i+1,j)&&ox==3))c='#efe0ac';
  }else{
   let near=false;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(L(i+a,j+b))near=true;
   c=near?(n<.12?'#78b2ee':'#5196e4'):(n<.1?'#2b58b4':'#3065c4');
   if(!near&&hash(Math.floor(x/3),y,9)<.02)c='#8ec1ff';
   if(L(i,j-1)&&oy==0)c='#2c4f8f';
  }
  const k=(y*W+x)*4,v=rgb(c);D[k]=v[0];D[k+1]=v[1];D[k+2]=v[2];D[k+3]=255;
 }
 cx.putImageData(img,0,0);
 const landPx=(x,y)=>L(x>>2,y>>2);

 /* roads & bridge */
 ROADS.forEach(e=>{const [ax,ay]=e.a,[bx,by]=e.b,n=Math.ceil(Math.hypot(bx-ax,by-ay));
  for(let s=0;s<=n;s++){const x=Math.round(ax+(bx-ax)*s/n),y=Math.round(ay+(by-ay)*s/n);
   if(landPx(x,y))P(x-1,y-1,3,3,'#d6bc84');
   else if(e.br){P(x-3,y,7,1,(y%2)?'#a8743f':'#8a5a34');P(x-3,y,1,1,'#4a2f1c');P(x+3,y,1,1,'#4a2f1c')}}
  for(let s=0;s<=n;s+=4){const x=Math.round(ax+(bx-ax)*s/n),y=Math.round(ay+(by-ay)*s/n);if(landPx(x,y))P(x,y,1,1,'#ecdcae')}
 });

 /* scenery list, drawn back to front */
 const items=[];
 const clear=(x,y)=>REGIONS.every(r=>Math.hypot(x-r.lm[0],y-r.lm[1])>20&&Math.hypot(x-r.spot[0],y-r.spot[1])>7)&&ROADS.every(e=>seg(x,y,e.a,e.b)>5);
 const SP={
  pine:[['..a..','.aba.','.aba.','abbba','.aba.','abbba','aaaaa','..t..'],{a:'#1d4a30',b:'#3f8a5c',t:'#5a3a22'}],
  mount:[['....w....','...wwS...','..wLLSS..','.LLLLSSS.','LLLLSSSSS'],{w:'#f6f4ff',L:'#aaa1d8',S:'#6c62a0'}],
  bush:[['.ggg.','gGGgg','gGggd','.dtd.'],{g:'#3f9a3a',G:'#6fd05a',d:'#2c7a2c',t:'#6a4428'}],
  crys:[['.w.','cwc','cCc','cCc','cCd','.d.'],{w:'#ffffff',c:'#8fe8f8',C:'#4fc3e0',d:'#2a86a8'}],
  rock:[['.rr.','rRrd','rddd'],{r:'#c9b48a',R:'#e7d6ae',d:'#9a845c'}]};
 const put=(k,x,y)=>{const [rows,pal]=SP[k];items.push([y,()=>spr(cx,Math.round(x-rows[0].length/2),Math.round(y-rows.length),rows,pal)])};
 for(let j=1;j<GH-1;j++)for(let i=1;i<GW-1;i++){
  if(!(L(i,j)&&L(i,j+1)&&L(i-1,j)&&L(i+1,j)&&L(i,j-1)))continue;
  const x=i*4+1+hash(i,j,3)*2,y=j*4+4,r=hash(i,j,4),bio=REGIONS[BI[j*GW+i]].bio;
  if(!clear(x,y-2))continue;
  if(bio==='peak'&&r<.4)put('mount',x,y);
  else if(bio==='forest'&&r<.62)put('pine',x,y);
  else if(bio==='plain'){if(r<.16)put('bush',x,y);else if(r<.4)items.push([y,()=>{P(x,y-2,1,2,'#3f8f32');P(x+2,y-3,1,3,'#4f9e3c')}])}
  else if(bio==='sand'){if(r<.12)put('crys',x,y);else if(r<.24)put('rock',x,y)}
  else if(bio==='bloom'){if(r<.1)put('bush',x,y);else if(r<.75)items.push([y,()=>{for(let k=0;k<3;k++)P(x+hash(i,j,10+k)*4-1,y-1-hash(i,j,20+k)*3,1,1,['#ff8fc8','#ffe066','#ffffff'][k])}])}
  else if(bio==='home'){if(r<.22)items.push([y,()=>{for(let k=0;k<3;k++){P(x-2,y-6+k*2,6,1,'#9c6b3a');P(x-2,y-5+k*2,6,1,'#5aa842')}}]);else if(r<.3)put('bush',x,y)}
 }
 /* landmarks */
 const lm=(id,f)=>{const [x,y]=R[id].lm;items.push([y,()=>f(x,y)])};
 const MARK={tower,cave,temple,maze,garden,castle};
 REGIONS.forEach(r=>{const f=MARK[r.mark];if(f)lm(r.id,f)});
 items.push([108,()=>house(140,108)],[106,()=>house(184,106)]);
 items.sort((a,b)=>a[0]-b[0]).forEach(t=>t[1]());
 [[124,18],[22,84],[204,166],[298,96]].forEach(([x,y])=>cloud(x,y));

 if(night()){
  cx.fillStyle='rgba(14,12,56,.5)';cx.fillRect(0,0,W,H);
  for(let k=0;k<40;k++){const x=hash(k,1,31)*W|0,y=hash(k,2,31)*H|0;if(!landPx(x,y))P(x,y,1,1,'#c9d4ff')}
  G.forEach(([x,y])=>{P(x-2,y-2,5,5,'rgba(255,214,120,.22)');P(x-1,y-1,3,3,'rgba(255,224,140,.45)');P(x,y,1,1,'#fff3b0')});
 }
}
const glow=(x,y)=>G.push([x,y]);
function cloud(x,y){P(x+3,y,7,1,'#ffffff');P(x,y+1,13,2,'#ffffff');P(x+1,y+3,11,1,'#cfe0ff')}
function tower(x,y){
 P(x-8,y+3,16,2,'rgba(20,20,60,.3)');
 const top=y-12;
 for(let k=0;k<8;k++){const w=22-Math.round(k*2.6);P(x-w/2,top+2+k,w,1,k<1?'#b9b0e6':k<4?'#8278b4':'#5f5594')}
 P(x-11,top,22,2,'#6fbf5a');P(x-11,top,22,1,'#93d97a');
 const tt=top-18;
 P(x-6,tt,12,18,'#3b2f6b');P(x-5,tt,5,18,'#f1edff');P(x,tt,5,18,'#b7aee6');
 P(x-5,tt+8,10,1,'#8a80c0');P(x-5,tt+15,10,1,'#8a80c0');
 [tt+3,tt+10].forEach(wy=>{P(x-2,wy,4,4,'#3b2f6b');P(x-1,wy+1,2,3,'#ffe680');glow(x,wy+2)});
 for(let k=0;k<9;k++){const w=2+k*1.4|0;P(x-Math.ceil(w/2),tt-9+k,Math.ceil(w/2),1,'#8b62e0');P(x,tt-9+k,Math.max(1,w>>1),1,'#5a37a8')}
 P(x-7,tt-1,14,1,'#3b2f6b');
 P(x-1,tt-13,2,2,'#fff2a0');P(x,tt-15,1,1,'#ffffff');P(x-3,tt-12,1,1,'#ffffff');P(x+2,tt-12,1,1,'#ffffff');glow(x,tt-12);
 cloud(x-24,top+5);cloud(x+10,top+1);
}
function cave(x,y){
 P(x-18,y+1,36,2,'rgba(10,20,10,.35)');
 for(let k=0;k<16;k++){const w=Math.round(36*Math.sqrt(1-(k/16)**2));P(x-w/2,y-k,w,1,'#6e6352');P(x-w/2,y-k,Math.ceil(w*.45),1,'#9a8d76')}
 P(x-6,y-16,10,1,'#b3a58b');P(x-14,y-11,5,1,'#4f8a3c');P(x+8,y-13,4,1,'#4f8a3c');P(x+12,y-7,3,1,'#4f8a3c');
 for(let k=0;k<9;k++){const w=Math.round(13*Math.sqrt(1-(k/9)**2));P(x-w/2,y-k,w,1,'#120e18')}
 P(x-4,y-5,1,4,'#4a3a5c');P(x-4,y-6,1,1,'#4a3a5c');P(x-1,y-4,1,3,'#4a3a5c');P(x-1,y-5,1,1,'#4a3a5c');
 P(x+2,y-1,4,1,'#5a3a22');P(x+3,y-3,2,2,'#ff8a2a');P(x+3,y-4,1,1,'#ffd34d');P(x+4,y-2,1,1,'#ffe680');glow(x+4,y-2);
 P(x-16,y-3,1,4,'#5a3a22');P(x-16,y-5,1,2,'#ffb347');glow(x-16,y-5);
}
function temple(x,y){
 P(x-18,y,36,2,'rgba(20,40,10,.3)');
 P(x-17,y-2,34,3,'#a89f8c');P(x-17,y-2,34,1,'#d6cfbf');P(x-15,y-4,30,2,'#e4ddcc');
 for(let k=0;k<6;k++){const c=x-14+k*5.2;P(c,y-15,3,11,'#f6f2e8');P(c+2,y-15,1,11,'#c3baa6')}
 P(x-2,y-14,4,10,'#3a3040');P(x-1,y-10,2,2,'#ffe680');glow(x,y-9);
 P(x-16,y-17,32,2,'#efe9dc');P(x-16,y-16,32,1,'#c3baa6');
 for(let k=0;k<7;k++){const w=32-k*4.4|0;P(x-w/2,y-18-k,w,1,k==0?'#a89f8c':k<3?'#f1ebde':'#e2dac8')}
 P(x-3,y-21,6,1,'#d0563e');
}
function house(x,y){
 P(x-6,y,12,1,'rgba(20,40,10,.3)');
 P(x-5,y-6,10,6,'#f0e4c8');P(x+2,y-6,3,6,'#cdbd98');
 for(let k=0;k<5;k++)P(x-6+k,y-7-k,12-2*k,1,k<2?'#e0684a':'#b8442e');
 P(x-3,y-4,2,2,'#ffe680');glow(x-2,y-3);P(x+1,y-3,2,3,'#6b4428');
}
function maze(x,y){
 const MZ=['#############','#...#.....#.#','#.#.#.###.#.#','#.#...#...#.#','#.###...###.#','#.....#.....#','###.#.###.#.#','#...#.....#..','#############'];
 const ox=x-13,oy=y-18;P(ox-1,oy-1,28,20,'#5a5470');P(ox,oy,26,18,'#d4c7a8');
 MZ.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]=='#'){P(ox+i*2,oy+j*2,2,2,'#7d7690');P(ox+i*2,oy+j*2,2,1,'#a8a1bc')}});
 const ws=[1,1,3,3,5,5,7,7,7,7,7,5,5,3];
 ws.forEach((w,k)=>{const yy=y-29+k;P(x-(w>>1),yy,(w>>1)+1,1,'#c8f7ff');if(w>1)P(x+1,yy,w>>1,1,'#43b2d6')});
 P(x-1,y-24,1,4,'#ffffff');glow(x,y-20);
 P(x-6,y-14,1,1,'#ffffff');P(x+5,y-20,1,1,'#ffffff');
}
function garden(x,y){
 const lx=x+22,ly=y+1;
 for(let k=-6;k<=6;k++){const w=Math.round(15*Math.sqrt(1-(k/6.6)**2))*2;P(lx-w/2,ly+k,w,1,k<-3?'#9ad6ff':k>4?'#3f8fd0':'#5fb4ec')}
 P(lx-8,ly-1,5,1,'#e6f6ff');P(lx+3,ly+2,4,1,'#e6f6ff');P(lx+7,ly-3,3,1,'#3f9a3a');P(lx+8,ly-4,1,1,'#ff8fc8');
 P(x-9,y,18,2,'rgba(20,50,20,.3)');
 P(x-8,y-2,16,2,'#e8e0d0');
 [-6,-2,2,5].forEach(o=>{P(x+o,y-11,1,9,'#ffffff');P(x+o+1,y-11,1,9,'#d8cfe0')});
 for(let k=0;k<7;k++){const w=18-k*2.4|0;P(x-w/2,y-12-k,w,1,k<3?'#ff9fd0':'#d9609e');P(x-w/2,y-12-k,Math.max(1,w/3|0),1,'#ffc4e4')}
 P(x,y-20,1,2,'#ffe680');P(x-1,y-7,2,2,'#ffe680');glow(x,y-6);
}
function castle(x,y){
 P(x-20,y,40,2,'rgba(20,40,10,.3)');
 P(x-14,y-12,28,12,'#8c88a2');P(x-14,y-12,12,12,'#b3afc6');
 for(let k=0;k<7;k++)P(x-14+k*4,y-14,2,2,k<3?'#b3afc6':'#8c88a2');
 [x-18,x+12].forEach(tx=>{P(tx,y-20,6,20,'#9d99b4');P(tx+4,y-20,2,20,'#76718e');
  for(let k=0;k<6;k++)P(tx+k*.5,y-21-k,6-k,1,k<3?'#ff6b8b':'#c8405e');P(tx+2,y-14,2,3,'#ffe680');glow(tx+3,y-13)});
 P(x-5,y-23,10,11,'#a9a5bf');P(x+2,y-23,3,11,'#7d7894');
 for(let k=0;k<7;k++)P(x-6+k*.8,y-24-k,12-k*1.6,1,k<3?'#ff6b8b':'#c8405e');
 P(x-1,y-20,2,3,'#ffe680');glow(x,y-19);
 P(x,y-38,1,8,'#4a3a2a');P(x+1,y-38,6,4,'#ff6b8b');P(x+1,y-35,6,1,'#c8405e');
 P(x-3,y-7,6,7,'#2a2236');P(x-2,y-8,4,1,'#2a2236');
}
const mq=matchMedia('(prefers-color-scheme: dark)');
const night=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':mq.matches};

/* ---------- UI ---------- */
let cur = null, pos = null, path = [], face = 1, fr = 0, bob = 0;
const pc = $('pc');

let tw;
function say(t) {
  clearInterval(tw); const el = $('msg');
  if (RM) { el.textContent = t; return; }
  let i = 0; el.textContent = '';
  tw = setInterval(() => { el.textContent = t.slice(0, ++i); if (i >= t.length) clearInterval(tw); }, 28);
}

function go(id, scroll) {
  const r = R[id]; if (!r) return;
  const from = cur; cur = id;
  document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== id; });
  document.querySelectorAll('button[data-r]').forEach((b) => b.setAttribute('aria-current', b.dataset.r === id));
  if (from === null || RM) { pos = [...r.spot]; path = []; say(r.arrive); }
  else if (from !== id) {
    path = [];
    if (from !== HUB && id !== HUB) path.push([...R[HUB].spot]);
    path.push([...r.spot]);
    say(`${r.place} 쪽으로 걸어가는 중…`);
  }
  if (scroll) $('region').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
}
const setHash = (h) => { try { history.replaceState(null, '', '#' + h); } catch (e) {} };

function placePc() {
  pc.style.left = (pos[0] / W) * 100 + '%';
  pc.style.top = (pos[1] / H) * 100 + '%';
  pc.style.transform = `translate(-50%,${-100 - bob * 7}%) scaleX(${face})`;
}
let lt = 0, ft = 0;
function loop(t) {
  const dt = Math.min(50, t - (lt || t)); lt = t;
  if (path.length) {
    const [tx, ty] = path[0], dx = tx - pos[0], dy = ty - pos[1], d = Math.hypot(dx, dy), s = dt * 0.08;
    if (Math.abs(dx) > 0.5) face = dx < 0 ? -1 : 1;
    bob = 0;
    if (d <= s) { pos = [tx, ty]; path.shift(); if (!path.length) { say(R[cur].arrive); fr = 0; drawPc(pc, 0); } }
    else { pos[0] += (dx / d) * s; pos[1] += (dy / d) * s; }
    ft += dt; if (ft > 140) { ft = 0; fr ^= 1; drawPc(pc, fr); }
  } else if (!RM) { ft += dt; if (ft > 520) { ft = 0; bob ^= 1; } }
  placePc(); requestAnimationFrame(loop);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-r]');
  if (b) { go(b.dataset.r, false); setHash(b.dataset.r); }
});
$('menu').addEventListener('keydown', (e) => {
  if (!/Arrow(Up|Down)/.test(e.key)) return; e.preventDefault();
  const bs = [...$('menu').querySelectorAll('button')], i = bs.indexOf(document.activeElement);
  bs[(i + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length].focus();
});
const near = (e) => {
  const x = (e.offsetX / cv.clientWidth) * W, y = (e.offsetY / cv.clientHeight) * H;
  let best = null, bd = 26;
  REGIONS.forEach((r) => { const d = Math.hypot(x - r.lm[0], y - (r.lm[1] - 8)); if (d < bd) { bd = d; best = r.id; } });
  return best;
};
cv.addEventListener('click', (e) => { const id = near(e); if (id) { go(id, false); setHash(id); } });
cv.addEventListener('mousemove', (e) => { cv.style.cursor = near(e) ? 'pointer' : 'default'; });
addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (R[h]) go(h, true); });

const dd = document.querySelector('[data-days]');
if (dd && dd.dataset.days) dd.textContent = Math.max(1, Math.floor((Date.now() - new Date(dd.dataset.days + 'T00:00')) / 864e5) + 1);

drawWorld();
new MutationObserver(drawWorld).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
mq.addEventListener?.('change', drawWorld);

const h0 = decodeURIComponent(location.hash.slice(1));
go(R[h0] ? h0 : START, false);
if (R[h0]) $('region').scrollIntoView();
drawPc(pc, 0); placePc(); requestAnimationFrame(loop);
