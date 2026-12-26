'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const W = 1080, KEY = 'excerpt-v1', SKEY = 'excerpt-styles-v1';
const SAMPLE = '# 첫눈\n창밖으로 눈이 내리고 있었다. 아무도 밟지 않은 골목이 조금씩 하얗게 지워졌다.\n\n“이제 정말 겨울이네.”\n\n그가 창문에 이마를 대고 말했다. ==유리 위로 하얗게 번진 숨이== 천천히 사라졌다.';
const DEF = {text:SAMPLE,title:'',author:'',credit:'',font:'Noto Serif KR',size:40,lh:1.85,ls:0,para:.4,bg:'#f3f0ea',ink:'#2a2724',accent:'#94704a',pattern:'none',dim:55,blur:0,pos:50,ratio:'auto',margin:110,align:'justify',valign:'top',wrap:'word',frame:'none',indent:false,pageno:true,n1:'',n2:'',b1:'#ffffff',t1:'#222222',b2:'#3f6b5c',t2:'#ffffff'};
const CONTENT = ['text','title','author','credit','n1','n2'];
const FONTS = [['Noto Serif KR','본명조'],['Gowun Batang','고운바탕'],['Nanum Myeongjo','나눔명조'],['Hahmlet','함렛'],['Pretendard Variable','프리텐다드'],['Gowun Dodum','고운돋움'],['Nanum Pen Script','나눔손글씨 펜']];
const THEMES = [['종이','#f3f0ea','#2a2724','#94704a'],['백지','#ffffff','#1c1c1c','#7d7d7d'],['새벽','#dde5ee','#25303d','#54708f'],['이끼','#dde4d5','#273020','#607545'],['장미','#f5e4e4','#43272b','#ad5a68'],['와인','#38151e','#f2e0dd','#d39a99'],['잉크','#1a2843','#e6ebf5','#9fb6de'],['밤','#141619','#d9dce2','#8b9bb8']];
const UNIT = {size:v=>v,lh:v=>(+v).toFixed(2),ls:v=>v,para:v=>v,dim:v=>v+'%',blur:v=>v,pos:v=>v+'%',margin:v=>v};

const load = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const store = (k,v) => { try { localStorage.setItem(k,JSON.stringify(v)) } catch {} };
let S = {...DEF,...load(KEY,{})}, styles = load(SKEY,[]), page = 0, pages = [], bgImg = null, userFont = false;

/* 사진과 폰트는 이 기기의 IndexedDB에만 보관 */
const db = (mode,fn) => new Promise(res => { try {
  const o = indexedDB.open('excerpt',1);
  o.onupgradeneeded = () => o.result.createObjectStore('f');
  o.onerror = () => res();
  o.onsuccess = () => { const t = o.result.transaction('f',mode), r = fn(t.objectStore('f')); t.oncomplete = () => res(r.result); t.onerror = t.onabort = () => res(); };
} catch { res() } });

/* ---------- 글 해석 ---------- */
function inline(s, st = {}) {
  const m = /(\*\*|__|~~|==|\*)(?=\S)(.+?)\1/.exec(s);
  if (!m) return s ? [{t:s,st}] : [];
  const k = {'**':'b','__':'u','~~':'s','==':'h','*':'i'}[m[1]];
  return [...inline(s.slice(0,m.index),st), ...inline(m[2],{...st,[k]:1}), ...inline(s.slice(m.index+m[0].length),st)];
}
const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ko',{granularity:'grapheme'}) : null;
const chars = s => seg ? [...seg.segment(s)].map(x=>x.segment) : [...s];
const CLOSE = /^[.,!?…:;)\]}”’」』》〉、。·~％%]/, OPEN = /^[(\[{“‘「『《〈]/;
const fontOf = (st,size) => `${st.i?'italic ':''}${st.b?700:400} ${size}px "${S.font}","Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif`;
const mc = document.createElement('canvas').getContext('2d');

function wrapText(s, width, size, base = {}, indent = 0) {
  const u = [];
  for (const r of inline(s,base)) { mc.font = fontOf(r.st,size); for (const c of chars(r.t)) u.push({t:c,st:r.st,w:mc.measureText(c).width+S.ls,sp:/^\s$/.test(c)}); }
  const lines = []; let start = 0, x = indent, brk = -1;
  const latin = c => /^[A-Za-z0-9'’\-]$/.test(c);
  const push = (end,last) => {
    let a = start, b = end;
    while (b > a && u[b-1].sp) b--;
    lines.push({u:u.slice(a,b),w:u.slice(a,b).reduce((n,c)=>n+c.w,0),last,indent:lines.length?0:indent});
    start = end; while (start < u.length && u[start].sp && !last) start++;
  };
  for (let i = 0; i < u.length; i++) {
    if (i > start) {
      const p = u[i-1], c = u[i];
      if (p.sp || (S.wrap==='char' && !CLOSE.test(c.t) && !OPEN.test(p.t) && !(latin(p.t)&&latin(c.t)))) brk = i;
    }
    if (!u[i].sp && x + u[i].w - S.ls > width && i > start) {
      push(brk > start ? brk : i, false);
      brk = -1; x = 0; i = Math.max(start,i);
      for (let j = start; j < i; j++) x += u[j].w;
    }
    x += u[i] ? u[i].w : 0;
  }
  if (start < u.length || !lines.length) push(u.length,true); else lines[lines.length-1].last = true;
  return lines;
}
function rgba(h,a){ const n = parseInt(h.slice(1),16); return `rgba(${n>>16},${n>>8&255},${n&255},${a})` }

function drawLine(c, L, x, y, width, size, h, color, align) {
  let extraS = 0, extraA = 0; x += L.indent; width -= L.indent;
  const free = width - L.w + S.ls;
  if (align==='center') x += free/2;
  else if (align==='right') x += free;
  else if (align==='justify' && !L.last && free > 0) {
    const n = L.u.filter(a=>a.sp).length;
    if (n && free/n < size*.7) extraS = free/n; else if (L.u.length > 1 && free/(L.u.length-1) < size*.3) extraA = free/(L.u.length-1);
  }
  let cx = x; const pos = L.u.map(a => { const p = cx; cx += a.w + extraA + (a.sp?extraS:0); return [p,cx] });
  const base = y + h/2;
  L.u.forEach((a,i) => { if (a.st.h) { c.fillStyle = rgba(S.accent,.3); c.fillRect(pos[i][0],base-size*.5,pos[i][1]-pos[i][0]+.6,size*1.04); } });
  c.textBaseline = 'middle'; c.textAlign = 'left';
  // 같은 모양이 이어지는 글자는 한 번에 그려 자연스러운 자간을 유지
  const joined = !S.ls && !extraA;
  for (let i = 0; i < L.u.length;) {
    let j = i+1, t = L.u[i].t;
    if (joined && !L.u[i].sp) while (j < L.u.length && L.u[j].st===L.u[i].st && !L.u[j].sp) t += L.u[j++].t;
    c.font = fontOf(L.u[i].st,size); c.fillStyle = color; c.fillText(t,pos[i][0],base); i = j;
  }
  L.u.forEach((a,i) => { for (const [k,dy] of [['u',.56],['s',.02]]) if (a.st[k]) { c.fillStyle = k==='u'?S.accent:color; c.fillRect(pos[i][0],base+size*dy,pos[i][1]-pos[i][0]+.6,Math.max(2,size*.05)); } });
}

/* ---------- 배치 ---------- */
function flow(width, maxH) {
  const out = [], z = S.size, lh = z*S.lh, gap = z*S.para; let who = 0;
  const lines = (s,x,w,size,h,color,align,base,indent) => wrapText(s,w,size,base,indent).forEach(L => out.push({h,draw:(c,X,y)=>drawLine(c,L,X+x,y,w,size,h,color,align)}));
  const space = h => out.push({h,gap:1});
  for (const raw of S.text.replace(/\r/g,'').split('\n')) {
    const s = raw.trim(); let m;
    if (!s) { space(lh*.6); who = 0; continue; }
    if (/^(-{3,}|\*{3,})$/.test(s)) { out.push({h:lh*1.4,draw:(c,X,y)=>{ c.fillStyle=S.accent; for (const d of [-1,0,1]) { c.beginPath(); c.arc(X+width/2+d*z*.7,y+lh*.7,z*.08,0,7); c.fill(); } }}); who = 0; continue; }
    if (m = /^\[([12])\]\s*(.*)$/.exec(s)) {
      const k = m[1], right = k==='2', pad = z*.65, bh = z*Math.min(S.lh,1.6), max = width*.78;
      if (who !== k) { if (who) space(z*.4); const n = S['n'+k]; if (n) lines(n,0,width,z*.72,z*1.25,rgba(S.ink,.75),right?'right':'left'); }
      who = k;
      const all = wrapText(m[2]||' ',max-pad*2,z), per = Math.max(1,Math.floor((maxH-pad*2)/bh));
      for (let i = 0; i < all.length; i += per) {
        const part = all.slice(i,i+per), bw = Math.max(...part.map(L=>L.w))+pad*2, H = part.length*bh+pad*1.1;
        out.push({h:H,draw:(c,X,y)=>{ const bx = right?X+width-bw:X; c.fillStyle = S['b'+k]; round(c,bx,y,bw,H,z*.6); c.fill(); part.forEach((L,n)=>drawLine(c,L,bx+pad,y+pad*.55+n*bh,bw-pad*2,z,bh,S['t'+k],'left')); }});
        space(z*.25);
      }
      continue;
    }
    if (who) { space(z*.5); who = 0; }
    if (m = /^(#{1,2})\s+(.*)$/.exec(s)) { const q = z*(m[1].length===1?1.4:1.15); lines(m[2],0,width,q,q*1.6,S.ink,S.align==='center'?'center':'left',{b:1}); space(z*.35); continue; }
    if (m = /^>\s*(.*)$/.exec(s)) { const at = out.length; lines(m[1]||' ',z*.9,width-z*.9,z,lh,rgba(S.ink,.82),S.align); for (const it of out.slice(at)) { const d = it.draw; it.draw = (c,X,y)=>{ c.fillStyle=S.accent; c.fillRect(X,y,z*.09,lh+.6); d(c,X,y) } } space(gap); continue; }
    lines(s,0,width,z,lh,S.ink,S.align,{},S.indent?z:0); space(gap);
  }
  while (out.length && out[out.length-1].gap) out.pop();
  return out;
}
function round(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath() }

function layout() {
  const M = S.margin, w = W-M*2, z = S.size, auto = S.ratio==='auto';
  const fixed = auto ? 0 : (([a,b]) => Math.round(W*b/a))(S.ratio.split(':').map(Number));
  const head = [];
  if (S.title) wrapText(S.title,w,z*1.6,{b:1}).forEach(L=>head.push({h:z*2.2,draw:(c,X,y)=>drawLine(c,L,X,y,w,z*1.6,z*2.2,S.ink,S.align==='center'?'center':'left')}));
  if (S.author) wrapText(S.author,w,z*.8).forEach(L=>head.push({h:z*1.3,draw:(c,X,y)=>drawLine(c,L,X,y,w,z*.8,z*1.3,rgba(S.ink,.7),S.align==='center'?'center':'left')}));
  if (head.length) head.push({h:z*1.3,gap:1,keep:1});
  const footH = S.credit || (S.pageno && !auto) ? z*1.5 : 0;
  const avail = Math.max(z*3,(auto?7000:fixed)-M*2-footH);
  const list = [...head,...flow(w,avail)], ps = []; let cur = [], h = 0;
  for (const it of list) {
    if (h+it.h > avail+.5 && cur.length) { if (it.gap) continue; while (cur.length && cur[cur.length-1].gap) h -= cur.pop().h; ps.push({items:cur,h}); cur = []; h = 0; }
    if (it.gap && !cur.length) continue;
    cur.push(it); h += it.h;
  }
  if (cur.length || !ps.length) ps.push({items:cur,h});
  ps.forEach(p => { p.H = auto ? Math.max(420,Math.ceil(p.h+M*2+footH)) : fixed; p.footH = footH; p.avail = p.H-M*2-footH; });
  return ps;
}

/* ---------- 그리기 ---------- */
let blurCache = {};
function photo() {
  if (!bgImg || !S.blur) return bgImg;
  if (blurCache.k === S.blur) return blurCache.c;
  const small = Math.max(10,Math.round(260/Math.pow(1.38,S.blur))), r = bgImg.height/bgImg.width; let src = bgImg;
  for (const n of [Math.min(600,bgImg.width),small*2,small,small*2,small*4,600]) { const c = document.createElement('canvas'); c.width = n; c.height = Math.max(1,Math.round(n*r)); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src,0,0,c.width,c.height); src = c; }
  blurCache = {k:S.blur,c:src}; return src;
}
function draw(cv, i, scale) {
  const p = pages[i], c = cv.getContext('2d'), H = p.H, M = S.margin;
  cv.width = Math.round(W*scale); cv.height = Math.round(H*scale); c.setTransform(scale,0,0,scale,0,0);
  c.fillStyle = S.bg; c.fillRect(0,0,W,H);
  const im = photo();
  if (im) {
    const r = Math.max(W/im.width,H/im.height), iw = im.width*r, ih = im.height*r;
    c.imageSmoothingQuality = 'high'; c.drawImage(im,(W-iw)*S.pos/100,(H-ih)*S.pos/100,iw,ih);
    c.fillStyle = rgba(S.bg,S.dim/100); c.fillRect(0,0,W,H);
  }
  if (S.pattern!=='none') {
    c.fillStyle = rgba(S.accent,.22); const g = 45;
    if (S.pattern==='dots') for (let y=g/2;y<H;y+=g) for (let x=g/2;x<W;x+=g) { c.beginPath(); c.arc(x,y,2.6,0,7); c.fill(); }
    else { for (let y=g;y<H;y+=g) c.fillRect(0,y,W,1.5); if (S.pattern==='grid') for (let x=g;x<W;x+=g) c.fillRect(x,0,1.5,H); }
  }
  const f = Math.max(18,M*.42); c.strokeStyle = S.accent; c.lineWidth = 2;
  if (S.frame==='line'||S.frame==='double') c.strokeRect(f,f,W-f*2,H-f*2);
  if (S.frame==='double') c.strokeRect(f+10,f+10,W-f*2-20,H-f*2-20);
  if (S.frame==='corner') { c.lineWidth = 3; for (const [x,y,a,b] of [[f,f,1,1],[W-f,f,-1,1],[f,H-f,1,-1],[W-f,H-f,-1,-1]]) { c.beginPath(); c.moveTo(x+a*48,y); c.lineTo(x,y); c.lineTo(x,y+b*48); c.stroke(); } }
  let y = M + (S.valign==='center' ? Math.max(0,(p.avail-p.h)/2) : 0);
  for (const it of p.items) { it.draw && it.draw(c,M,y); y += it.h; }
  if (p.footH) {
    const q = Math.max(22,S.size*.62); c.font = fontOf({},q); c.fillStyle = rgba(S.ink,.65); c.textBaseline = 'alphabetic';
    const num = S.pageno && pages.length>1; 
    if (S.credit) { c.textAlign = num?'left':S.align==='center'?'center':'right'; c.fillText(S.credit,num?M:S.align==='center'?W/2:W-M,H-M,w0(num)); }
    if (num) { c.textAlign = S.credit?'right':'center'; c.fillText(`${i+1} / ${pages.length}`,S.credit?W-M:W/2,H-M); }
  }
}
const w0 = num => (W-S.margin*2)*(num?.75:1);

function preview() {
  page = Math.min(page,pages.length-1);
  const box = $('.canvas-wrap').getBoundingClientRect(), H = pages[page].H, cv = $('#cv');
  let k = Math.min(box.width/W,box.height/H);
  if (S.ratio==='auto') k = Math.max(k,Math.min(box.width/W,.3)); // 긴 글은 줄이지 않고 스크롤
  draw(cv,page,Math.min(1,k*Math.min(2,devicePixelRatio||1)));
  cv.style.width = W*k+'px'; cv.style.height = H*k+'px';
  $('#pager').hidden = pages.length<2; $('#pageNo').textContent = `${page+1} / ${pages.length}`;
  $('#prev').disabled = page===0; $('#next').disabled = page===pages.length-1;
}
async function fontsReady() {
  const t = S.text+S.title+S.author+S.credit+S.n1+S.n2+'0123456789/ 가';
  try { await Promise.race([Promise.all([400,700].map(w=>document.fonts.load(`${w} 40px "${S.font}"`,t))),new Promise(r=>setTimeout(r,6000))]); } catch {}
}
let raf = 0, tick = 0, saveT = 0;
function render() {
  cancelAnimationFrame(raf); raf = requestAnimationFrame(async () => {
    pages = layout(); preview();
    $('#count').textContent = `${chars(S.text.replace(/\n/g,'')).length.toLocaleString()}자`;
    const id = ++tick; await fontsReady(); if (id===tick) { pages = layout(); preview(); }
  });
  clearTimeout(saveT); saveT = setTimeout(()=>store(KEY,S),300);
}

/* ---------- 조작 ---------- */
function sync() {
  $$('[data-k]').forEach(e => { const v = S[e.dataset.k]; if (e.type==='checkbox') e.checked = v; else if (e.value !== String(v)) e.value = v; const o = e.parentElement.querySelector('output'); if (o) o.textContent = UNIT[e.dataset.k](v); });
  $$('[data-seg]').forEach(g => [...g.children].forEach(b => b.setAttribute('aria-pressed',b.dataset.v===S[g.dataset.seg])));
  $$('#fonts button').forEach(b => b.setAttribute('aria-pressed',b.dataset.f===S.font));
  $('#photoOpts').hidden = $('#bgDel').hidden = !bgImg;
}
const set = o => { Object.assign(S,o); sync(); render(); };
document.addEventListener('input', e => { const k = e.target.dataset.k; if (k) set({[k]:e.target.type==='checkbox'?e.target.checked:e.target.type==='range'?+e.target.value:e.target.value}); });
$$('[data-seg]').forEach(g => g.onclick = e => { if (e.target.dataset.v) { page = 0; set({[g.dataset.seg]:e.target.dataset.v}); } });
$$('[data-tab]').forEach(b => b.onclick = () => { $$('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b)); $$('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab); $('.body').scrollTop = 0; });
$('#prev').onclick = () => { page--; preview(); }; $('#next').onclick = () => { page++; preview(); };

const ta = $('#text');
ta.onfocus = () => document.body.classList.add('typing'); ta.onblur = () => document.body.classList.remove('typing');
new ResizeObserver(() => pages.length && preview()).observe($('.stage'));
function edit(a,b,s,sa,sb) { ta.value = ta.value.slice(0,a)+s+ta.value.slice(b); ta.setSelectionRange(sa,sb); set({text:ta.value}); }
$('#tools').onpointerdown = e => e.preventDefault(); // 선택 영역 유지
$('#tools').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; ta.focus();
  const {selectionStart:a,selectionEnd:z,value:v} = ta, k = b.dataset.wrap;
  if (k) { // 여러 줄을 선택해도 줄마다 적용
    const t = v.slice(a,z), r = t ? t.split('\n').map(l=>l.trim()?l.replace(/^(\s*)(.*?)(\s*)$/,`$1${k}$2${k}$3`):l).join('\n') : k+k;
    edit(a,z,r,t?a:a+k.length,t?a+r.length:a+k.length);
  } else if (b.dataset.line==='---') { const r = '\n---\n'; edit(z,z,r,z+r.length,z+r.length); }
  else prefix(b.dataset.line);
};
function prefix(p) { const {selectionStart:a,value:v} = ta, s = v.lastIndexOf('\n',a-1)+1, old = /^(\[[12]\] ?|#{1,2} |> ?)/.exec(v.slice(s)), n = old?old[0].length:0, add = old&&old[0]===p?'':p, c = Math.max(s,a-n)+add.length; edit(s,s+n,add,c,c); }
$$('[data-bubble]').forEach(b => b.onclick = () => prefix(b.dataset.bubble));

let toastT; function toast(msg,undo) { const t = $('#toast'); t.firstElementChild.textContent = msg; const b = t.lastElementChild; b.hidden = !undo; b.onclick = () => { undo(); t.hidden = true; }; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(()=>t.hidden=true,undo?7000:3000); }
$('#clear').onclick = () => { const old = S.text; if (!old) return; page = 0; set({text:''}); toast('글을 지웠어요',()=>set({text:old})); };

/* 받침에 맞춰 조사 바꾸기 */
const jong = w => { const n = w.charCodeAt(w.length-1)-0xAC00; return n>=0&&n<11172 ? n%28 : -1; };
function swap(text,from,to,josa) {
  let n = 0; const j0 = jong(from), j1 = jong(to), P = [['은','는'],['이','가'],['을','를'],['과','와'],['아','야'],['으로','로'],['이랑','랑'],['이나','나'],['이라','라'],['이야','야']];
  let out = '', i = 0, k;
  while ((k = text.indexOf(from,i)) >= 0) {
    out += text.slice(i,k)+to; i = k+from.length; n++;
    if (!josa || j0<0 || j1<0) continue;
    const rest = text.slice(i), tail = '(?![가-힣])'; let m;
    if (j0 && !j1 && (m = /^이(?=(는|가|를|의|도|랑|야|한테|에게|만)(?![가-힣]))/.exec(rest))) { i++; continue; }
    if (m = new RegExp('^(으로|이랑|이나|이야|로|랑|나|은|는|이|가|을|를|과|와|아|야)'+tail).exec(rest)) {
      const pair = P.find(q=>q[j0?0:1]===m[1]);
      if (pair) { const batchim = pair[0]==='으로' ? j1 && j1!==8 : j1; out += pair[batchim?0:1]; i += m[1].length; }
      else if (m[1]==='로' && j0===8) { out += j1 && j1!==8 ? '으로':'로'; i++; }
    }
  }
  return [out+text.slice(i),n];
}
$('#replace').onclick = () => { const f = $('#from').value; if (!f) return toast('찾을 말을 적어 주세요'); const old = S.text, [t,n] = swap(old,f,$('#to').value,$('#josa').checked); if (!n) return toast('글에 그 말이 없어요'); set({text:t}); toast(`${n}곳을 바꿨어요`,()=>set({text:old})); };

function fontButtons() {
  $('#fonts').replaceChildren(...[...FONTS,...(userFont?[['내 폰트','내 폰트']]:[])].map(([f,n]) => { const b = document.createElement('button'); b.textContent = n; b.dataset.f = f; b.style.fontFamily = `"${f}"`; b.onclick = () => set({font:f}); return b; }));
}
async function useFont(buf) { const f = new FontFace('내 폰트',buf); await f.load(); document.fonts.forEach(x=>{ if (x.family.replace(/"/g,'')==='내 폰트') document.fonts.delete(x) }); document.fonts.add(f); userFont = true; fontButtons(); }
$('#fontFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const b = await f.arrayBuffer(); await useFont(b.slice(0)); await db('readwrite',s=>s.put(b,'font')); set({font:'내 폰트'}); } catch { toast('이 폰트 파일은 열 수 없어요'); } };
$('#themes').append(...THEMES.map(([n,bg,ink,accent]) => { const b = document.createElement('button'); b.textContent = n; b.style.cssText = `background:${bg};color:${ink};border-bottom:5px solid ${accent}`; b.onclick = () => set({bg,ink,accent}); return b; }));

function usePhoto(url) { return new Promise((ok,no) => { const im = new Image(); im.onload = () => { bgImg = im; blurCache = {}; ok(); }; im.onerror = no; im.src = url; }); }
$('#bgFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; const u = URL.createObjectURL(f);
  try { await usePhoto(u); const k = Math.min(1,2200/Math.max(bgImg.width,bgImg.height)), c = document.createElement('canvas'); c.width = bgImg.width*k; c.height = bgImg.height*k; c.getContext('2d').drawImage(bgImg,0,0,c.width,c.height); const d = c.toDataURL('image/jpeg',.9); await usePhoto(d); sync(); render(); db('readwrite',s=>s.put(d,'photo')); }
  catch { toast('이 사진은 열 수 없어요'); } finally { URL.revokeObjectURL(u); }
};
$('#bgDel').onclick = () => { bgImg = null; blurCache = {}; db('readwrite',s=>s.delete('photo')); sync(); render(); };

function styleList() {
  $('#saved').replaceChildren(...styles.map((s,i) => { const d = document.createElement('div'), a = document.createElement('button'), x = document.createElement('button'); a.textContent = s.name; a.style.cssText = `background:${s.v.bg};color:${s.v.ink}`; a.onclick = () => { page = 0; set(s.v); }; x.textContent = '×'; x.setAttribute('aria-label',s.name+' 삭제'); x.onclick = () => { const old = styles; styles = styles.filter((_,j)=>j!==i); store(SKEY,styles); styleList(); toast('스타일을 지웠어요',()=>{ styles = old; store(SKEY,styles); styleList(); }); }; d.append(a,x); return d; }));
}
$('#saveStyle').onclick = () => { const v = {...S}; CONTENT.forEach(k=>delete v[k]); const n = Math.max(0,...styles.map(s=>+s.name.split(' ')[1]||0))+1; styles = [...styles,{name:'스타일 '+n,v}]; store(SKEY,styles); styleList(); };

/* ---------- 저장 ---------- */
let files = [], urls = [];
$('#save').onclick = async () => {
  const b = $('#save'); b.disabled = true; b.textContent = '만드는 중…';
  try {
    await fontsReady(); pages = layout(); files = []; urls.forEach(URL.revokeObjectURL); urls = [];
    const cv = document.createElement('canvas'), d = new Date(), p2 = n => String(n).padStart(2,'0'), stamp = `${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}${p2(d.getSeconds())}`;
    for (let i = 0; i < pages.length; i++) {
      draw(cv,i,2); const blob = await new Promise(r=>cv.toBlob(r,'image/png')); if (!blob) throw 0;
      files.push(new File([blob],`발췌-${stamp}${pages.length>1?'-'+(i+1):''}.png`,{type:'image/png'}));
    }
    cv.width = cv.height = 1;
    $('#shots').replaceChildren(...files.map((f,i) => { const im = new Image(), u = URL.createObjectURL(f); urls.push(u); im.src = u; im.alt = `${i+1}번째 이미지`; return im; }));
    const can = !!(navigator.canShare && navigator.canShare({files})), touch = matchMedia('(pointer:coarse)').matches;
    $('#share').hidden = !(can && touch); $('#down').hidden = can && touch;
    $('#sheetHint').textContent = (files.length>1?`모두 ${files.length}장이에요. `:'')+(touch?'이미지를 길게 눌러서 저장할 수도 있어요.':'');
    $('#sheet').showModal();
  } catch { toast('이미지를 만들지 못했어요. 글을 조금 줄여 다시 해보세요.'); }
  b.disabled = false; b.textContent = '이미지로 저장';
};
$('#share').onclick = async () => { try { await navigator.share({files}); } catch (e) { if (e.name!=='AbortError') toast('공유 창을 열 수 없어요. 이미지를 길게 눌러 저장해 주세요.'); } };
$('#down').onclick = () => files.forEach((f,i) => setTimeout(()=>{ const a = document.createElement('a'); a.href = urls[i]; a.download = f.name; a.click(); },i*250));
$('#closeSheet').onclick = () => $('#sheet').close();

fontButtons(); styleList(); sync(); render();
window.addEventListener('load', render);
(async () => {
  const [f,p] = [await db('readonly',s=>s.get('font')),await db('readonly',s=>s.get('photo'))];
  try { if (f) await useFont(f); } catch {} try { if (p) await usePhoto(p); } catch {}
  if (S.font==='내 폰트' && !userFont) S.font = DEF.font;
  sync(); render();
})();
