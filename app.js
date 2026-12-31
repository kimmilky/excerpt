'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const W = 1080, KEY = 'excerpt-v1', SKEY = 'excerpt-styles-v1';
const SAMPLE = '# 첫눈\n창밖으로 눈이 내리고 있었다. 아무도 밟지 않은 골목이 조금씩 하얗게 지워졌다.\n\n“이제 정말 겨울이네.”\n\n그가 창문에 이마를 대고 말했다. ==유리 위로 하얗게 번진 숨이== 천천히 사라졌다.';
const DEF = {po:{},text:SAMPLE,title:'',author:'',credit:'',credit2:'',font:'Noto Serif KR',size:34,lh:1.85,ls:0,para:.4,bg:'#f3f0ea',ink:'#2a2724',accent:'#94704a',pattern:'none',dim:55,blur:0,pos:50,ratio:'auto',margin:110,align:'justify',valign:'top',wrap:'word',frame:'none',indent:false,pageno:true,n1:'',n2:'',b1:'#ffffff',t1:'#222222',b2:'#3f6b5c',t2:'#ffffff',skin:'none',panel:'#fdf5f7',grad:false,bg2:'#e4e3f1',hl:'full',cen:'mosaic',cenP:100,room:'',status:'',ph:'',duo:false,showName:true,icon:'heart',emoji:'🐰',cap:'',sub:'',noteLines:false,peek:true,cA:'#d6556f',cB:'#4a7cc2',pw:100,pr:24,pshape:'orig',memoSeen:false,letterSeen:false,homeSeen:false,newsSeen:false,prTop:'SENTINEL · GUIDE CENTER',prNo:'No. 0412-S',prG1:'S급',prG2:'A급',prLabel:'매칭률',prMatch:'98%',prPhoto:true,prCode:true,mdSub:'정신 풍경 · 동조 98%',mdShape:'wolf',nvRec:'REC 02:14:07',nvBat:'BAT 64%',nvSub:'야간 정찰 기록',nvInfo:'N 312° · 240m',nvPos:'tr',nvHill:false,nvTitle:true,clText:'오늘의 뽑기',clArm:true,clDolls:'4',clCtrl:true,ltTo:'너에게',ltPics:'1',ltCap1:'우리',ltCap2:'첫눈',ltTilt:true,ltTape:true,ltDood:true,ltEnv:false,qsMark:'!',qsText:'그의 소원 들어주기',qsState:'진행 중',qsBox:true,qsLabel:'보상',qsR1:'설렘 +10',qsR2:'비밀 하나',qsBtn:'수락',muTitle:true,muArtist:'캐릭터 이름',muArt:true,muBar:true,muNow:'2:14',muEnd:'3:52',muCtrl:true,muState:'재생 중',npName:'DAILY LETTER',npIssue:'ISSUE, DECEMBER',npNo:'No. 27',npCols:'1',npPhoto:true,npGray:true,hmPhoto:true,hmName:'',hmLine:'눈이 오면 생각나는 사람',hmMood:'설렘',hmToday:'12',hmTotal:'1226',hmSong:'겨울 산책',hmBoard:'일기장',hmTabs:'홈, 일기, 사진',hTag:'기록 열람',hLoc:'구역 C-3 / 강우',hRec:'기록 중',hA:'#ffb37a',hB:'#7cc4ff',tz:100,az:100,cz:100};
const CONTENT = ['text','title','author','po']; // 프리셋에 넣지 않는 것
const CHAT = '[d] 12월 25일\n[1] 지금 어디야?\n[1] 눈 오는데 우산은 챙겼어?\n[-] (안 챙겼으면 데리러 갈게.)\n[2] 이제 막 나왔어!\n\n휴대폰을 쥔 손끝이 빨갛게 얼어 있었다. ==답장을 보내자마자 읽음 표시가 떴다.== 어쩐지 웃음이 났다.\n\n[1] 거기 있어. 금방 갈게';
const DOC = '아침부터 눈이 내렸다. 창틀에 쌓인 눈을 손가락으로 쓸어 보다가, 문득 네가 했던 말이 떠올랐다.\n\n겨울은 기다리는 계절이라고 했지. ==기다리는 동안에는 무엇이든 조금씩 다정해진다고.== 그때는 웃어넘겼는데, 오늘은 그 말이 이상하게 오래 남았다.\n\n주전자에서 물 끓는 소리가 났다. 컵을 두 개 꺼내 놓고 나서야, 아직 혼자라는 걸 알았다. 그래도 하나를 도로 넣지는 않았다.\n\n“금방 올 거니까.”';
const HUDT = '무전기 너머로 낮은 잡음이 깔렸다. 비는 두 시간째 그치지 않았다.\n\n[1] “거기 상황은 어때.”\n[2] “이상 없습니다. 조금 춥습니다.”\n\n짧은 침묵이 흘렀다. 그가 헛기침을 하고 나서야, 다시 목소리가 들렸다.\n\n[1] “……곧 데리러 간다. 버텨.”';
const HOMET = '아침부터 눈이 내렸다. 창틀에 쌓인 눈을 쓸어 보다가, 문득 네가 했던 말이 떠올랐다.\n\n[1] 오늘은 일찍 왔네.\n[2] 응, 보고 싶어서.\n\n그때는 웃어넘겼는데, 오늘은 그 말이 이상하게 오래 남았다.\n\n[1] 추운데 손 이리 줘. 따뜻한 거 마시러 가자.';
const NEWST = '창밖에는 비가 그치지 않았다. 그가 떠난 뒤로 이 방의 시계는 유난히 크게 갔다.\n\n“편지할게.” 그가 말했다.\n“기다릴게요. 늦어도 괜찮아요.”\n\n그 말을 믿고 오늘도 창가에 등불을 켜 두었다. 부디 길을 잃지 않기를, 비가 그치기 전에 돌아오기를 바랐다.\n\n자정이 지나서야 문 두드리는 소리가 들렸다. 젖은 외투를 걸친 그가 웃고 있었다.';
const SGT = '손끝이 닿는 순간, 귓속을 긁던 소음이 거짓말처럼 멎었다.\n\n[1] “……이제 좀 조용하네.”\n[2] “손 놓지 마세요. 아직 안정권 아니에요.”\n\n그는 대답 대신 손을 더 꽉 쥐었다. 맥박이 천천히, 같은 박자로 맞춰졌다.';
const NVT = '철모 위로 빗방울이 떨어졌다. 참호 안은 젖은 흙냄새로 가득했고, 무전기에서는 삼십 분째 잡음만 흘러나왔다.\n\n[1] “이번 임무만 끝나면, 같이 돌아가자.”\n\n그는 지도에서 눈을 떼지 않은 채 말했다. 너무 아무렇지 않은 목소리라, 하마터면 못 들은 척 넘길 뻔했다.\n\n[2] “명령입니까, 중대장님.”\n\n그가 처음으로 웃었다. 멀리서 헬기 소리가 가까워지고 있었다.';
const MUT = '이어폰 한쪽을 건네받았다. 같은 노래를 듣고 있다는 사실만으로 심장이 박자를 놓쳤다.\n\n[1] “이 노래, 너 생각나서 넣었어.”\n[2] “……그럼 한 번 더 들을래.”\n\n반복 재생 버튼을 누르는 손끝이 조금 떨렸다. 노래가 끝나지 않았으면 좋겠다고 생각했다.';
const CLT = '동전은 하나뿐이었다. 그가 내 손바닥 위에 그걸 올려놓고 웃었다.\n\n[1] “한 번에 뽑으면 소원 들어줄게.”\n[2] “못 뽑으면?”\n\n대답 대신 그는 내 어깨너머로 손을 뻗었다. 버튼 위에 손이 겹쳤다. 게임은 벌써 시작된 모양이었다.';
const LTT = '올해의 마지막 밤에 이 편지를 써. 창밖에는 눈이 오고, 네가 두고 간 찻잔은 아직 창가에 있어.\n\n[1] “봄이 오면 꼭 같이 걷자.”\n\n그 말을 몇 번이나 접었다 펴 보았는지 몰라. 종이 모서리가 닳을 만큼.\n\n답장은 늦어도 괜찮아. 나는 여기서, 꽃이 피는 쪽으로 창을 열어 둘게.';
const isPlay = (k = S.skin) => k==='claw'||k==='quest';
const isMu = (k = S.skin) => k==='player'||k==='mp3', isPM = () => ['pair','mind','night','player','mp3','claw','quest','post'].includes(S.skin);
const isChat = k => k==='im'||k==='dm', isDoc = k => ['memo','win','glass','retro','letter','hud','home','news','pair','mind','night','player','mp3','claw','quest','post'].includes(k), hasRule = () => S.noteLines && (S.skin==='memo'||S.skin==='letter'||S.skin==='post');
const PALS = [['분홍','#f7dfe3','#e3e3f2','#fdf5f7','#2b2226','#ee8f9b','#ffffff','#2b2226'],['딸기우유','#fbd3dd','#fdeef1','#ffffff','#33242a','#f2799a','#f3eff1','#2b2226'],['라벤더','#e4dcf4','#f6dfe9','#f9f7fd','#28233a','#a78bd8','#ffffff','#28233a'],['하늘','#d8e8f7','#ece4f5','#f5f9fd','#1f2a36','#6fa9e0','#ffffff','#1f2a36'],['밤 분홍','#3a2430','#1f2036','#17151a','#f3e8ec','#ee8199','#2d282f','#f3e8ec'],['버터','#fbeecb','#fbe3dc','#fffdf5','#3a3226','#eab04c','#fff3d2','#3a3226'],['민트','#d5ede3','#e3e8f5','#f7fcfa','#20332c','#62b598','#ffffff','#20332c'],['편지지','#c3dbee','#d3e4f2','#fbf6e3','#4a4543','#d982ae','#ffffff','#4a4543'],['회색 창','#f0ecee','#e2dfe4','#ffffff','#2b282b','#e0668c','#f1eef0','#2b282b'],['전술 청록','#0b1015','#101c22','#0f171d','#e6edf0','#6fd6c6','#22303a','#e6edf0','#ffb37a','#7cc4ff'],['전술 초록','#0b110c','#141f13','#101810','#e6eee2','#8fd07c','#243223','#e6eee2','#f0c26a','#86d8c0'],['전술 호박','#130f0a','#20180d','#19140d','#f3eadb','#f0b35a','#33291a','#f3eadb','#ff9b73','#a9cf8c'],['전술 적색','#130c0e','#211217','#191114','#f3e7e8','#f0707a','#35232a','#f3e7e8','#ffb98a','#9fc0f0'],['신문지','#d9d6cf','#e6e3dc','#eae8e3','#1d1c1b','#8f8b84','#ffffff','#1d1c1b'],['누런 신문','#cdb98f','#dccba5','#f0e4c8','#2c241a','#a58a5c','#fffaf0','#2c241a'],['센터 남색','#cdd7e6','#aab9d0','#f8fafd','#26324a','#2c4270','#ffffff','#26324a'],['센터 장미','#f3dde2','#e2c1cc','#fffafb','#3b2630','#96445e','#ffffff','#3b2630'],['고요한 밤','#1a1b46','#e9b9bd','#17173a','#f3f0ff','#b79bff','#2b2b58','#f3f0ff'],['새벽 바다','#0e2347','#a5d6d2','#0d1c36','#ecf6ff','#6fd0e0','#1f3558','#ecf6ff'],['장밋빛 밤','#2c1538','#f5bcae','#26122f','#fff0f3','#ff9fb8','#402449','#fff0f3'],['투시경 초록','#060f08','#12351b','#0a1a0e','#e9f5e9','#9fe8a8','#1b3a22','#e9f5e9','#ffd694','#8fe6cf'],['열화상 흑백','#0b0c0d','#2d3033','#131516','#f1f2f2','#d5dadd','#2c3033','#f1f2f2','#ffc98a','#a9d4f2'],['투시경 호박','#110b04','#3a2709','#1a1207','#f8efdf','#f2bd62','#39290f','#f8efdf','#ffb08f','#c3dc96'],['투시경 푸른 밤','#060b16','#15294c','#0c1424','#e8eefb','#8fb8f5','#1d2c49','#e8eefb','#ffcf9a','#9fe3df'],['뮤직 분홍','#ffe8ee','#fbe9f4','#ffffff','#44343b','#ee6f8e','#fff2f5','#44343b'],['뮤직 라벤더','#ebe5fb','#f4ebfa','#ffffff','#3b3450','#a083dc','#f7f3ff','#3b3450'],['뮤직 민트','#dff2ec','#ebf7ef','#ffffff','#2f403b','#57b39d','#f0faf6','#2f403b'],['뮤직 하늘','#e0ecfb','#ecf0fc','#ffffff','#313b4d','#6a9ce2','#f1f6ff','#313b4d'],['오락실 분홍','#ffe6ed','#ffeef3','#fffcfd','#44343b','#f07f9b','#fff0f4','#44343b'],['오락실 포도','#e9e1fa','#f2ecfc','#fefdff','#3a3350','#9b80dc','#f5f1ff','#3a3350'],['오락실 소다','#dceefa','#eaf5fc','#fcfeff','#2f3d4a','#58a3d6','#eef7fd','#2f3d4a'],['오락실 레몬','#fff1cf','#fff8e4','#fffefa','#4a3d2b','#dc9427','#fff7e3','#4a3d2b'],['편지 분홍','#fdf1f3','#fcf3f3','#fffefd','#46383c','#e08c9f','#fff2f4','#46383c'],['편지 하양','#f8f8f6','#f9f9f8','#fffefd','#3d3a38','#a09d98','#f3f3f1','#3d3a38'],['편지 하늘','#eef5fb','#f3f7fb','#fdfeff','#333e4a','#83acd0','#eff6fc','#333e4a'],['편지 크림','#f8f1e3','#faf5ea','#fffdf8','#463b2e','#c2a071','#faf3e4','#463b2e'],['쿠키','#ead9c8','#f3e3e0','#fdf9f4','#3b2d24','#b9835a','#f6eadd','#3b2d24']];
const FONTS = [['Noto Serif KR','본명조'],['Gowun Batang','고운바탕'],['Nanum Myeongjo','나눔명조'],['Hahmlet','함렛'],['Pretendard Variable','프리텐다드'],['Gowun Dodum','고운돋움'],['Nanum Pen Script','나눔손글씨 펜']];
const THEMES = [['종이','#f3f0ea','#2a2724','#94704a'],['백지','#ffffff','#1c1c1c','#7d7d7d'],['새벽','#dde5ee','#25303d','#54708f'],['이끼','#dde4d5','#273020','#607545'],['장미','#f5e4e4','#43272b','#ad5a68'],['와인','#38151e','#f2e0dd','#d39a99'],['잉크','#1a2843','#e6ebf5','#9fb6de'],['밤','#141619','#d9dce2','#8b9bb8']];
const UNIT = {size:v=>v,lh:v=>(+v).toFixed(2),ls:v=>v,para:v=>v,dim:v=>v+'%',blur:v=>v,pos:v=>v+'%',margin:v=>v,pw:v=>v+'%',pr:v=>v,tz:v=>v+'%',az:v=>v+'%',cz:v=>v+'%',cenP:v=>v+'%'};

const load = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const store = (k,v) => { try { localStorage.setItem(k,JSON.stringify(v)) } catch {} };
let picSel = ''; let S = {...DEF,...load(KEY,{})}, presets = [], fontBuf = null, page = 0, pages = [], bgImg = null, userFont = false;

/* 사진과 폰트는 이 기기의 IndexedDB에만 보관 */
let conn = null;
const openDb = () => conn || (conn = new Promise((ok,no) => {
  const o = indexedDB.open('excerpt',1);
  o.onupgradeneeded = () => o.result.createObjectStore('f');
  o.onerror = () => { conn = null; no(o.error); };
  o.onsuccess = () => { o.result.onclose = o.result.onversionchange = () => { conn = null; }; ok(o.result); };
}));
async function db(mode, fn, again = true) {
  try { const d = await openDb(); return await new Promise((ok,no) => { const t = d.transaction('f',mode), r = fn(t.objectStore('f')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); }
  catch (e) { if (again && !(e && e.name==='QuotaExceededError')) { conn = null; return db(mode,fn,false); } } // 아이폰이 연결을 끊었으면 한 번 더
}

/* ---------- 글 해석 ---------- */
// 표시를 켜고 끄는 방식으로 읽어서, 굵게와 대사 색 등이 어떤 순서로 겹쳐도 됨
const MK = {'**':'b','__':'u','~~':'s','==':'h','||':'m','*':'i'};
function inline(s, base = {}) {
  const T = [], re = /\*+|_+|~+|=+|\|+|\[\/?[AB]\]/gi; let m;
  while (m = re.exec(s)) {
    const t = m[0], n = t.length;
    if (t[0]==='[') T.push({at:m.index,n,c:t.toUpperCase()});
    else if (t[0]==='*' && n<=3) { if (n>1) T.push({at:m.index,n:2,k:'**'}); if (n!==2) T.push({at:m.index+(n>1?2:0),n:1,k:'*'}); }
    else if (t[0]!=='*' && n===2) T.push({at:m.index,n,k:t});
  }
  const open = {}; // 짝이 없는 기호는 글자 그대로 둠
  for (const t of T) if (t.k) { const o = open[t.k]; if (o) { o.on = t.on = 1; open[t.k] = null; } else if (/\S/.test(s[t.at+t.n]||' ')) open[t.k] = t; }
  const out = [], cs = [], f = {}; let p = 0, trim = false;
  const put = e => { let t = s.slice(p,e); if (trim && t) { t = t.replace(/^\s+/,''); trim = false; } if (!t) return; const st = {...base}; for (const k in f) if (f[k]) st[k] = 1; if (cs.length) st.c = cs[cs.length-1]; out.push({t,st}); };
  for (const t of T) {
    if (!t.c && !t.on) continue;
    put(t.at); p = t.at+t.n;
    if (t.k) f[MK[t.k]] = !f[MK[t.k]];
    else if (t.c[1]==='/') { const q = cs.lastIndexOf(t.c[2]); if (q>=0) cs.splice(q,1); }
    else { cs.push(t.c[1]); trim = true; }
  }
  put(s.length); return out;
}
const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ko',{granularity:'grapheme'}) : null;
const chars = s => seg ? [...seg.segment(s)].map(x=>x.segment) : [...s];
const CLOSE = /^[.,!?…:;)\]}”’」』》〉、。·~％%]/, OPEN = /^[(\[{“‘「『《〈]/;
const fontOf = (st,size) => `${st.i?'italic ':''}${st.b?700:400} ${size}px "${S.font}","Apple SD Gothic Neo","Hiragino Sans","Noto Sans CJK KR",sans-serif`;
const mc = document.createElement('canvas').getContext('2d');

function wrapText(s, width, size, base = {}, indent = 0) {
  const u = [];
  for (const r of inline(s,base)) { mc.font = fontOf(r.st,size); for (const c of chars(r.t)) u.push({t:c,st:r.st,w:mc.measureText(c).width+S.ls,sp:/^\s$/.test(c)}); }
  const lines = [], lim = typeof width==='function' ? width : () => width; let start = 0, x = indent, brk = -1;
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
    if (!u[i].sp && x + u[i].w - S.ls > lim(lines.length) && i > start) {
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

const who = k => { const q = S['c'+k]; return dark(S.skin==='none'?S.bg:S.panel) && dark(q) ? mix(q,'#ffffff',.38) : q; };
const deep = () => dark(S.panel) ? S.accent : '#'+[1,3,5].map(i=>Math.max(0,parseInt(S.accent.slice(i,i+2),16)-62).toString(16).padStart(2,'0')).join(''); // 글자로 써도 읽히는 포인트 색
/* 가리기: 글자를 아주 작은 캔버스에 그린 뒤 키워서 모자이크나 흐림으로 만듦. 아이폰에서도 똑같이 보임 */
const tiny = document.createElement('canvas');
function censor(c, L, pos, a, b, base, size, color) {
  const x0 = pos[a][0], x1 = pos[b-1][1]-S.ls, col = i => L.u[i].st.c?who(L.u[i].st.c):color, z = S.cenP/100;
  if (S.cen==='bar') { c.fillStyle = col(a); round(c,x0,base-size*.54,x1-x0,size*1.1,size*.12); c.fill(); return; }
  const blur = S.cen==='blur', q = Math.max(2,Math.round(size*(blur?.2:.3)*z)), pad = blur?2:0, X = Math.floor(x0)-pad*q, rows = Math.max(2,Math.round(size*1.2/q))+pad*2, Y = Math.round(base-rows*q/2), cols = Math.max(2,Math.ceil((x1-x0)/q))+pad*2;
  tiny.width = cols; tiny.height = rows; const t = tiny.getContext('2d'); t.setTransform(1/q,0,0,1/q,-X/q,-Y/q); t.textBaseline = 'middle'; t.textAlign = 'left';
  for (let i = a; i < b; i++) { t.font = fontOf(L.u[i].st,size); t.fillStyle = col(i); if (!blur && !L.u[i].sp) { t.globalAlpha = .16; t.fillRect(pos[i][0],base-size*.5,pos[i][1]-pos[i][0],size); t.globalAlpha = 1; } t.fillText(L.u[i].t,pos[i][0],base); }
  c.save(); if (!blur) { c.imageSmoothingEnabled = false; c.drawImage(tiny,X,Y,cols*q,rows*q); }
  else { c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; const d = q*.55; c.globalAlpha = .34; for (const [i,j] of [[-d,-d],[d,-d],[-d,d],[d,d]]) c.drawImage(tiny,X+i,Y+j,cols*q,rows*q); }
  c.restore();
}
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
  L.u.forEach((a,i) => { if (a.st.h) { c.fillStyle = rgba(S.accent,.3); const low = S.hl==='low'; c.fillRect(Math.floor(pos[i][0]),base+size*(low?.12:-.5),Math.floor(pos[i][1])-Math.floor(pos[i][0]),size*(low?.42:1.04)); } });
  c.textBaseline = 'middle'; c.textAlign = 'left';
  // 같은 모양이 이어지는 글자는 한 번에 그려 자연스러운 자간을 유지
  const joined = !S.ls && !extraA;
  for (let i = 0; i < L.u.length;) {
    if (L.u[i].st.m) { let j = i+1; while (j < L.u.length && L.u[j].st.m) j++; censor(c,L,pos,i,j,base,size,color); i = j; continue; }
    let j = i+1, t = L.u[i].t;
    if (joined && !L.u[i].sp) while (j < L.u.length && L.u[j].st===L.u[i].st && !L.u[j].sp) t += L.u[j++].t;
    c.font = fontOf(L.u[i].st,size); c.fillStyle = L.u[i].st.c?who(L.u[i].st.c):color; c.fillText(t,pos[i][0],base); i = j;
  }
  L.u.forEach((a,i) => { for (const [k,dy] of [['u',.56],['s',.02]]) if (a.st[k]) { c.fillStyle = k==='u'?S.accent:a.st.c?who(a.st.c):color; c.fillRect(pos[i][0],base+size*dy,pos[i][1]-pos[i][0]+.6,Math.max(2,size*.05)); } });
}

// 아래쪽 표기 두 칸을 하나로 이음. 한 칸만 쓰면 구분선 없이
const credit = () => [S.credit,S.credit2].map(x=>x.trim()).filter(Boolean).join(' │ ');

/* ---------- 배치 ---------- */
/* 글 속 사진: 한 줄에 여러 장이면 높이를 맞춰 나란히 */
const pics = {}, PIC = /\[사진(\d+)\]/g;
const picIds = s => [...s.matchAll(PIC)].map(m=>m[1]), picO = n => S.po && S.po[n] || {}; // 사진마다 따로 정한 값. 없으면 모든 사진 설정을 따름
const picW = s => (picO(picIds(s)[0]).w || S.pw)/100;
function photoBox(s, w, maxH) {
  const ids = picIds(s), g = S.size*.3, f = S.pshape==='orig' ? 0 : (([a,b])=>a/b)(S.pshape.split(':'));
  const as = ids.map(n=>(f||(pics[n]?pics[n].width/pics[n].height:1.6))*100/(picO(n).ht||100)), sum = as.reduce((a,b)=>a+b,0), gaps = g*(ids.length-1);
  const h = Math.min((w-gaps)/sum,maxH), tw = h*sum+gaps;
  return {w:tw,h,draw(c,x,y) { ids.forEach((n,i) => {
    const pw = h*as[i], im = pics[n], o = picO(n); c.save();
    if (im) {
      const z = (o.z||100)/100, q = Math.max(pw/im.width,h/im.height)*z, st = o.fit==='stretch', iw = st?pw*z:im.width*q, ih = st?h*z:im.height*q, ix = x+(pw-iw)*(o.px??50)/100, iy = y+(h-ih)*(o.py??50)/100;
      const l = Math.max(x,ix), t = Math.max(y,iy); round(c,l,t,Math.min(x+pw,ix+iw)-l,Math.min(y+h,iy+ih)-t,S.pr); c.clip(); c.imageSmoothingQuality = 'high'; c.drawImage(im,ix,iy,iw,ih);
    } else { round(c,x,y,pw,h,S.pr); c.clip(); c.fillStyle = rgba(S.accent,.16); c.fillRect(x,y,pw,h); c.fillStyle = rgba(S.ink,.6); c.font = fontOf({},S.size*.7); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`사진${n} 없음`,x+pw/2,y+h/2); }
    c.restore(); x += pw+g; }); }};
}
// 글과 섞인 [사진1]은 따로 떼어 한 줄로
function splitPics(l) {
  if (l.search(PIC)<0) return [l]; const p = /^\[[12]\]\s*/.exec(l), pre = p?p[0]:'';
  return l.slice(pre.length).split(/((?:\[사진\d+\]\s*)+)/).map(x=>x.trim()).filter(Boolean).map(x=>pre+x);
}
function flow(full, maxH) {
  const ruled = hasRule(), inset = isChat(S.skin) ? S.size*.5 : 0, width = full-inset*2;
  const out = [], z = S.size, lh = z*S.lh, gap = z*S.para; let who = 0;
  const lines = (s,x,w,size,h,color,align,base,indent) => wrapText(s,w,size,base,indent).forEach(L => out.push({h,draw:(c,X,y)=>drawLine(c,L,X+inset+x,y,w,size,h,color,align)}));
  const space = h => { if (ruled) h = h>=lh*.5?lh:0; if (h) out.push({h,gap:1}); };
  const isPics = t => /^(\[사진\d+\]\s*)+$/.test(t), top = [], bot = [], first = [], side = n => { const o = picO(n); return (o.al==='l'||o.al==='r') && o.side!==false; };
  const pull = l => { if (l.search(PIC)<0) return [l]; let hit = 0; const k = l.replace(PIC,(t,n)=>{ const v = picO(n).v; if (!v || !pics[n]) return t; hit = 1; if (v==='bottom') bot.push(t); else if (side(n)) first.push(t); else top.push(t); return ''; }).trim(); return hit && !k.replace(/^\[[12]\]/,'').trim() ? [] : [k]; };
  let num = 0; const src = S.text.replace(/\r/g,'').split('\n').map(x=>x.trim()).flatMap(pull).flatMap(splitPics).map(x=>x.replace(/^((?:\*{1,3}|__|~~|==|\|\||\[[AB]\])+)\s*(\[[12-]\]|#{1,2}(?=\s)|>)\s*/i,'$2 $1'));
  while (src.length && !src[0] && (first.length||top.length)) src.shift();
  src.unshift(...first); let li;
  const alone = (to,s) => { const b = photoBox(s,width*picW(s),maxH), al = picO(picIds(s)[0]).al, dx = al==='l'?inset:al==='r'?full-inset-b.w:(full-b.w)/2; to.push({h:b.h,draw:(c,X,y)=>b.draw(c,X+dx,y)}); };
  // 사진 한 장. 왼쪽이나 오른쪽에 두면 이어지는 글이 옆으로 흐름
  const figure = s => {
    const n = picIds(s)[0], o = picO(n), off = Math.max(0,(lh-z*1.12)/2), b = photoBox(s,width*picW(s),maxH-off), sw = b.w+z*.9, nw = width-sw;
    if (!ruled) space(z*.3);
    if (!side(n) || nw < z*5) { alone(out,s); space(ruled?lh:gap+z*.3); return; }
    const need = off+b.h, tx = inset+(o.al==='l'?sw:0), put = []; let y = 0, low = 0, rest = null;
    while (y < need-lh*.35 && li+1 < src.length) {
      let t = src[li+1], q; if (!t) { li++; if (put.length) y += ruled?lh:lh*.6; continue; }
      if (q = isPM() && /^\[([12])\]\s*(.*)$/.exec(t)) { if (isPics(q[2]) || S.skin==='night') break; const k = q[1]==='1'?'A':'B'; t = `[${k}]${q[2]}[/${k}]`; }
      else if (/^(-{3,}$|\*{3,}$|\[d\]|\[[12-]\]|#{1,2}\s|>)/i.test(t) || isPics(t)) break;
      const cnt = Math.min(Math.ceil((need-lh*.04-y)/lh),Math.floor((maxH-y)/lh+.001)); if (cnt < 1) break;
      const ind = S.indent?z:0, L = wrapText(t,i=>i<cnt?nw:width,z,{},ind); li++;
      L.slice(0,cnt).forEach((l,i)=>put.push({l,y:y+i*lh})); y += Math.min(cnt,L.length)*lh; low = y;
      if (L.length > cnt) { rest = L.slice(cnt); break; } if (!ruled) y += gap; else if (gap>=lh*.5) y += lh;
    }
    out.push({h:Math.max(need,low),draw:(c,X,Y)=>{ b.draw(c,X+(o.al==='l'?inset:full-inset-b.w),Y+off); for (const q of put) drawLine(c,q.l,X+tx,Y+q.y,nw,z,lh,S.ink,S.align); }});
    if (rest) rest.forEach(l=>out.push({h:lh,draw:(c,X,Y)=>drawLine(c,l,X+inset,Y,width,z,lh,S.ink,S.align)}));
    space(rest||low>need?gap:ruled?lh:gap+z*.3);
  };
  for (li = 0; li < src.length; li++) {
    const s = src[li]; let m;
    if (!s) { space(lh*.6); who = 0; continue; }
    if (/^(-{3,}|\*{3,})$/.test(s)) { const dh = ruled?lh:lh*1.4; out.push({h:dh,draw:(c,X,y)=>{ c.fillStyle=S.accent; for (const d of [-1,0,1]) { if (S.skin==='mind') { star(c,X+full/2+d*z*1.1,y+dh/2,z*(d?.36:.56),S.accent); continue; } if (S.skin==='news') { if (!d) c.fillRect(X+full/2-z*2,y+dh/2-1,z*4,2.5); continue; } if (isMu()||isPlay()||S.skin==='post') { c.fillStyle = S.accent; heart(c,X+full/2+d*z*1.05,y+dh/2,z*(d?.42:.62)); continue; } if (S.skin==='hud'||S.skin==='night') { if (d) c.fillRect(d<0?X:X+full/2+z*.6,y+dh/2-1,full/2-z*.6,2); else c.fillRect(X+full/2-z*.13,y+dh/2-z*.13,z*.26,z*.26); continue; } if (['glass','retro','home'].includes(S.skin)) { pixHeart(c,X+full/2+d*z*1.3,y+dh/2,z*.8); continue; } if (S.skin==='letter') { star(c,X+full/2+d*z*1.1,y+dh/2,z*.55,S.accent,d*.2); continue; } c.beginPath(); c.arc(X+full/2+d*z*.7,y+dh/2,z*.08,0,7); c.fill(); } }}); who = 0; continue; }
    if (m = /^\[d\]\s*(.*)$/i.exec(s)) {
      const L = wrapText(m[1]||' ',full*.8,z*.76)[0]; if (who) space(z*.3); who = 0;
      out.push({h:z*2.1,draw:(c,X,y)=>{ const bw = L.w+z*1.3; c.fillStyle = rgba(S.accent,.14); round(c,X+(full-bw)/2,y+z*.2,bw,z*1.5,z); c.fill(); drawLine(c,L,X+(full-L.w)/2,y+z*.2,L.w,z*.76,z*1.5,rgba(S.ink,.7),'left'); }}); space(z*.35); continue;
    }
    if ((m = /^\[([12-])\]\s*(.*)$/.exec(s)) && S.skin==='hud') {
      const k = m[1]==='-' ? (who||'1') : m[1], first = who!==k, pad = z*.75, bh = z*Math.min(S.lh,1.65), w = full-pad*2, nm = first && S.showName && S['n'+k];
      if (first && who) space(z*.3); who = k;
      const col = S[k==='1'?'hA':'hB'], ncol = dark(S.panel)?col:mix(col,S.ink,.45), nh = nm ? z*1.15 : 0, ph = m[1]!=='-' && /^(\[사진\d+\]\s*)+$/.test(m[2]);
      const frame = (h,fn) => { out.push({h,draw:(c,X,y)=>{ c.fillStyle = mix(S.panel,col,dark(S.panel)?.13:.2); c.fillRect(X,y,full,h); c.fillStyle = col; c.fillRect(X,y,5,h); fn(c,X+pad,y+pad*.5); }}); space(z*.3); };
      const name = (c,x,y) => { if (nm) drawLine(c,wrapText(nm,w,z*.74,{b:1})[0],x,y,w,z*.74,nh,ncol,'left'); };
      if (ph) { const b = photoBox(m[2],w*picW(m[2]),maxH-nh-pad*1.2); frame(nh+b.h+pad*1.1,(c,x,y)=>{ name(c,x,y); b.draw(c,x,y+nh); }); }
      const rows = ph||m[1]==='-' ? [] : wrapText(m[2]||' ',w,z).map(L=>({L,col:S.ink,size:z})); if (m[1]==='-') li--;
      while (/^\[-\]/.test(src[li+1]||'')) rows.push(...wrapText(src[++li].replace(/^\[-\]\s*/,'')||' ',w,z*.9).map(L=>({L,col:rgba(S.ink,.68),size:z*.9})));
      const per = Math.max(1,Math.floor((maxH-pad*1.1-nh)/bh));
      for (let i = 0; i < rows.length; i += per) { const part = rows.slice(i,i+per), top = i||ph ? 0 : nh; frame(top+part.length*bh+pad,(c,x,y)=>{ if (top) name(c,x,y); part.forEach((a,n)=>drawLine(c,a.L,x,y+top+n*bh,w,a.size,bh,a.col,'left')); }); }
      continue;
    }
    if ((m = /^\[([12-])\]\s*(.*)$/.exec(s)) && (S.skin==='news'||isPM())) {
      if (m[1]==='-') { lines(m[2]||' ',0,width,z*.9,lh*.95,rgba(S.ink,.68),S.align); space(gap); continue; }
      if (isPics(m[2])) { figure(m[2]); continue; }
      if (S.skin==='night') { const q = S[m[1]==='1'?'hA':'hB']; lines(m[2],0,width,z,lh,dark(S.panel)?q:mix(q,S.ink,.62),S.align); space(gap); continue; }
      if (isPM()) { const k = m[1]==='1'?'A':'B'; lines(`[${k}]${m[2]}[/${k}]`,0,width,z,lh,S.ink,S.align); space(gap); continue; } // 센티넬은 A, 가이드는 B 색
      const nm = S.showName && S['n'+m[1]]; lines((nm?`**${nm}**  `:'― ')+m[2],0,width,z,lh,S.ink,S.align); space(gap); continue;
    }
    if ((m = /^\[([12-])\]\s*(.*)$/.exec(s)) && S.skin==='home') {
      const k = m[1]==='-' ? (who||'1') : m[1], pad = z*.7, bh = z*Math.min(S.lh,1.6), top = z*1.5, fs = S.hmPhoto ? z*3 : 0, tx = pad+(fs?fs+z*.7:0), w = full-tx-pad, isPh = t => /^(\[사진\d+\]\s*)+$/.test(t);
      if (!who) space(z*.2); who = k; const no = ++num, rows = [], add = (t,q,col) => rows.push(...wrapText(t||' ',w,q).map(L=>({L,col,size:q}))), soft = rgba(S.ink,.68);
      const frame = (h,head,fn) => { out.push({h,draw:(c,X,y)=>{
        c.fillStyle = dark(S.panel)?mix(S.panel,'#ffffff',.04):mix(S.panel,'#ffffff',.6); round(c,X,y,full,h,14); c.fill();
        if (head) { c.save(); c.clip(); c.fillStyle = rgba(S.accent,.17); c.fillRect(X,y,full,top); c.restore(); const q = z*.72; if (S.showName && S['n'+k]) drawLine(c,wrapText(S['n'+k],full*.7,q,{b:1})[0],X+pad,y,full*.7,q,top,deep(),'left'); const L = wrapText('No.'+no,full*.3,q)[0]; drawLine(c,L,X+full-pad-L.w,y,L.w,q,top,soft,'left'); }
        c.strokeStyle = mix(S.accent,S.panel,.5); c.lineWidth = 2; round(c,X,y,full,h,14); c.stroke(); fn(c,X,y+(head?top:0));
      }}); space(z*.4); };
      if (isPh(m[2]) && m[1]!=='-') { const b = photoBox(m[2],w*picW(m[2]),maxH-top-pad*2), h = Math.max(fs,b.h); frame(top+h+pad*2,1,(c,x,y)=>{ if (fs) faceSq(c,k,x+pad,y+pad,fs); b.draw(c,x+tx,y+pad); }); continue; }
      if (m[1]==='-') li--; else add(m[2],z,S.ink);
      for (;;) { const nx = src[li+1]||''; let q; if (/^\[-\]/.test(nx)) add(nx.replace(/^\[-\]\s*/,''),z*.9,soft); else if ((q = /^\[([12])\]\s*(.*)$/.exec(nx)) && q[1]===k && !isPh(q[2])) add(q[2],z,S.ink); else break; li++; }
      const per = Math.max(1,Math.floor((maxH-top-pad*2)/bh));
      for (let i = 0; i < rows.length; i += per) { const part = rows.slice(i,i+per), th = part.length*bh, h = Math.max(i?0:fs,th), H1 = !i; frame((H1?top:0)+h+pad*2,H1,(c,x,y)=>{ if (H1 && fs) faceSq(c,k,x+pad,y+pad,fs); part.forEach((a,n)=>drawLine(c,a.L,x+tx,y+pad+(h-th)/2+n*bh,w,a.size,bh,a.col,'left')); }); }
      continue;
    }
    if (m = /^\[([12-])\]\s*(.*)$/.exec(s)) {
      const k = m[1]==='-' ? (who||'1') : m[1], right = k==='2', im = S.skin==='im', skin = S.skin!=='none';
      const pad = z*.72, bh = z*Math.min(S.lh,1.55), ax = !right && (av[1]||S.skin==='dm') ? z*2.3 : 0, max = (full-ax)*.8, first = who!==k;
      if (first && who) space(z*.45); who = k;
      const ph = m[1]!=='-' && /^(\[사진\d+\]\s*)+$/.test(m[2]);
      const row = (t,col,size) => wrapText(t||' ',max-pad*2,size).map(L=>({L,col,size}));
      const rows = m[1]==='-'||ph ? [] : row(m[2],S['t'+k],z); if (m[1]==='-') li--;
      while (/^\[-\]/.test(src[li+1]||'')) rows.push(...row(src[++li].replace(/^\[-\]\s*/,''),rgba(S['t'+k],.68),z*.92));
      const more = new RegExp('^\\['+k+'\\]').test(src[li+1]||''), nm = first && S.showName && S['n'+k], nh = nm ? z*1.35 : 0;
      if (ph) { const b = photoBox(m[2],Math.max(z*4,max*picW(m[2])),maxH-nh); out.push({h:nh+b.h,draw:(c,X,y)=>{
        if (nm) { const L = wrapText(nm,max,z*.8,{b:1})[0]; drawLine(c,L,right?X+full-L.w-pad*.3:X+ax+pad*.3,y,L.w,z*.8,nh,skin?S.accent:rgba(S.ink,.75),'left'); }
        if (ax && first) face(c,1,X,y,z*1.85); b.draw(c,right?X+full-b.w:X+ax,y+nh); }}); space(z*.22); }
      const per = Math.max(1,Math.floor((maxH-pad*1.3-nh)/bh));
      for (let i = 0; i < rows.length; i += per) {
        const part = rows.slice(i,i+per), top = i ? 0 : nh, bw = Math.max(...part.map(a=>a.L.w))+pad*2, bH = part.length*bh+pad*1.1, end = i+per>=rows.length && !more, start = first && !i;
        out.push({h:top+bH,draw:(c,X,y)=>{
          if (top) { const L = wrapText(nm,max,z*.8,{b:1})[0]; drawLine(c,L,right?X+full-L.w-pad*.3:X+ax+pad*.3,y,L.w,z*.8,nh,skin?S.accent:rgba(S.ink,.75),'left'); }
          if (ax && start) face(c,1,X,y,z*1.85);
          const bx = right?X+full-bw:X+ax, by = y+top; c.fillStyle = S['b'+k];
          if (S.skin==='dm' && right) { const g = c.createLinearGradient(bx,by,bx+bw,by+bH); g.addColorStop(0,S.b2); g.addColorStop(1,mix(S.b2,S.bg2,.35)); c.fillStyle = g; }
          round(c,bx,by,bw,bH,z*(im?.72:.8)); c.fill();
          if (im && end) { const e = right?bx+bw:bx, d = right?1:-1, b = by+bH; c.beginPath(); c.moveTo(e-d*z*.02,b-z*.75); c.quadraticCurveTo(e,b-z*.12,e+d*z*.3,b); c.quadraticCurveTo(e-d*z*.25,b+z*.04,e-d*z*.6,b-z*.18); c.closePath(); c.fill(); }
          part.forEach((a,n)=>drawLine(c,a.L,bx+pad,by+pad*.55+n*bh,bw-pad*2,a.size,bh,a.col,'left'));
        }});
        space(z*.22);
      }
      continue;
    }
    if (who) { space(z*.5); who = 0; }
    if (isPics(s)) { figure(s); continue; }
    if (m = /^(#{1,2})\s+(.*)$/.exec(s)) { const q = z*(m[1].length===1?(ruled?1.25:1.4):1.15); lines(m[2],0,width,q,ruled?lh:q*1.6,S.ink,S.align==='center'?'center':'left',{b:1}); space(z*.35); continue; }
    if (m = /^>\s*(.*)$/.exec(s)) { const at = out.length; lines(m[1]||' ',z*.9,width-z*.9,z,lh,rgba(S.ink,.82),S.align); for (const it of out.slice(at)) { const d = it.draw; it.draw = (c,X,y)=>{ c.fillStyle=S.accent; c.fillRect(X+inset,y,z*.09,lh+.6); d(c,X,y) } } space(gap); continue; }
    lines(s,0,width,z,lh,S.ink,S.align,{},S.indent?z:0); space(gap);
  }
  while (out.length && out[out.length-1].gap) out.pop();
  const res = ruled ? snapRuns(out,lh) : out, pack = (a,after) => { let o = []; for (const t of a) { if (o.length) o.push({h:z*.5,gap:1}); alone(o,t); } if (o.length && after) o.push({h:z*.9,gap:1}); return ruled ? snapRuns(o,lh) : o; };
  res.top = pack(top,1); res.bot = pack(bot); if (res.bot.length) { res.bot[0].pin = 1; res.bot.unshift({h:ruled?lh:z*.9,gap:1}); } return res;
}
// 말풍선처럼 높이가 다른 것 뒤에는 다음 줄까지 빈칸을 채움
function snapRuns(a, lh) { const o = []; for (const it of a) { o.push(it); const r = it.h/lh, miss = Math.ceil(r-.001)-r; if (miss>.001) o.push({h:miss*lh,gap:1}); } return o; }
function round(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath() }

const mix = (a,b,t) => '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const dark = h => parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5,7),16)*.11 < 128;
/* 채팅방 틀의 위치. 여백 슬라이더는 바깥 여백으로 쓰임 */
function geo(foot) {
  const cs = Math.max(1,S.cz/100);
  const M = S.margin; if (S.skin==='none') return {x:M,w:W-M*2,top:M,bot:M+(foot?S.size*1.5*cs:0)};
  if (S.skin==='post') {
    const flat = S.ratio==='16:9', sq = S.ratio==='1:1', n = flat?0:+S.ltPics, env = S.ltEnv&&!flat&&!sq, x0 = flat?70:Math.max(60,M*.42+42), y0 = flat?36:env?372:S.ltTape?(sq?84:118):(sq?66:92), low = flat?36:n?(sq?92:228):S.ltDood?(sq?100:150):84, pad = flat?56:84;
    const pw = (n===2?290:306)*(sq?.7:1), ph = pw*1.2, ov = n ? ph+(sq?22:44)+18-low : 0, pr = W-x0-pw+14, pl = n===2?pr-pw*.86:pr, any = credit()||S.pageno, ft = any ? 34+32*cs : 34;
    mc.font = fontOf({},22*S.cz/100); const up = n && any && mc.measureText(credit()+(S.pageno?'   10 / 10':'')).width > pl-x0-pad-34, bar = Math.max(ov,ft)+(up?ft:0)+14, x = x0+pad;
    return {flat,n,env,x0,y0,low,pw,ph,ov,pr,pl,ft,up,bar,x,w:W-x*2,top:y0+(flat?44:78),bot:low+bar+14};
  }
  if (S.skin==='claw') {
    const o = Math.max(24,M*.42), flat = S.ratio==='16:9', hd = S.clText.trim() ? (flat?66:86) : 32, bar = S.clCtrl&&!flat ? 104 : 32, arm = S.clArm&&!flat ? 136 : 0, ft = credit()||S.pageno ? 26+34*cs : 0, dl = flat||S.clDolls==='0' ? 0 : 118, gx = o+34, x = gx+50;
    return {o,flat,hd,bar,arm,ft,dl,gx,low:o+bar,x,w:W-x*2,top:o+hd+(arm||(flat?34:52)),bot:o+bar+Math.max(ft,dl)+20};
  }
  if (S.skin==='quest') {
    const o = Math.max(24,M*.42), flat = S.ratio==='16:9', t = k => S[k].trim(), hd = t('qsMark')||t('qsText')||t('qsState') ? (flat?92:128) : 0, box = S.qsBox&&!flat&&(t('qsLabel')||t('qsR1')||t('qsR2')||t('qsBtn')) ? 104 : 0, ft = credit()||S.pageno ? 34+36*cs : 0, x = o+54;
    return {o,flat,hd,box,ft,low:o,x,w:W-x*2,top:o+hd+(flat?36:52),bot:o+ft+(box?box+(ft?22:40)+42:ft?20:46)};
  }
  if (S.skin==='player') {
    const o = Math.max(24,M*.42), flat = S.ratio==='16:9', x = o+60, art = S.muArt&&!flat ? 158 : 0, t1 = S.muTitle?56:0, t2 = S.muArtist&&!flat?36:0, t3 = S.muBar?(flat?34:58):0, sum = t1+t2+t3, hh = Math.max(art,sum), oy = o+(flat?26:44), foot2 = !!(credit()||S.pageno), bar = S.muCtrl&&!flat ? 108 : foot2 ? 38+40*cs : 26;
    return {o,oy,flat,art,t1,t2,t3,sum,hh,bar,low:o,x,w:W-x*2,top:hh?oy+hh+(flat?34:58):o+56,bot:o+bar+(S.muCtrl&&!flat?14:22)};
  }
  if (S.skin==='mp3') {
    const o = Math.max(24,M*.42), flat = S.ratio==='16:9', wh = S.muCtrl, sx = o+32, sy = o+32, sr = W-o-32-(wh&&flat?196:0), under = wh&&!flat ? 218 : 32, hd = S.muTitle||S.muState ? (flat?54:68) : 0, ft = credit()||S.pageno ? 30+34*cs : 0, x = sx+46;
    return {o,flat,wh,sx,sy,sr,under,hd,ft,low:o+under,x,w:sr-46-x,top:sy+hd+(flat?20:34),bot:o+under+ft+22};
  }
  if (S.skin==='night') {
    const f = Math.max(24,M*.42)+12, flat = S.ratio==='16:9', st = S.nvRec||S.nvBat ? (flat?52:92) : 0, sub = S.nvSub&&!flat ? 42 : 0, ttl = S.nvTitle && (!S.cap||!!S.cap.trim()), th = ttl ? (flat?70:110) : sub ? 26 : flat||st ? 10 : 24, y0 = f+(flat?26:34)+st, x = f+58, low = flat?f+62:S.nvPos==='bc'?262:S.nvPos==='br'?f+216:f+66+46*cs;
    return {f,flat,st,sub,ttl,y0,low,x,w:W-x*2,top:y0+sub+th,bot:low+26};
  }
  if (S.skin==='pair') {
    const o = Math.max(24,M*.42), flat = S.ratio==='16:9', oy = o+(flat?0:46), hh = flat?80:132, row = flat?104:S.prPhoto?186:132, bar = flat?66:S.prCode?70+34*cs:34+42*cs, x = o+52;
    return {o,oy,flat,hh,row,bar,low:o,x,w:W-x*2,top:oy+hh+row+34,bot:o+bar+26};
  }
  if (S.skin==='mind') {
    const o = Math.max(24,M*.42), flat = S.ratio==='16:9', sh = S.mdShape==='none'?0:flat?110:250, tx = (S.mdSub?36:0)+56, by = o+(flat?Math.max(sh,tx)+14:tx+(sh?sh+34:20)), low = flat?78:64+44*cs, x = o+24+46;
    return {o,flat,sh,tx,by,low,x,w:W-x*2,top:by+42,bot:low+40};
  }
  if (S.skin==='news') { const x = Math.max(40,M*.72); return {o:0,x,w:W-x*2,top:0,bot:0}; }
  if (S.skin==='home') {
    const o = Math.max(24,M*.42), tabs = S.hmTabs.split(/[,，]/).map(t=>t.trim()).filter(Boolean).slice(0,5), tw = tabs.length?62:0, cw = W-o*2-tw, ix = o+34, iw = cw-68;
    const L = [[S.hmName||S.n1,48],[S.hmLine,40],[S.hmMood,54]].map(([t,h])=>t?h:0), lh = L.reduce((a,b)=>a+b,0), ph = S.ratio==='16:9' ? 0 : Math.max(S.hmPhoto?170:0,lh); // 납작한 비율에서는 글 자리를 위해 프로필을 뺌
    const r1 = S.hmToday||S.hmTotal||S.hmSong ? 48 : 0, py = o+32+r1+60, prof = ph?ph+40:0, by = py+(prof?prof+16:0), bh = S.hmBoard||S.sub ? 74 : 0, bar = 34+48*cs;
    return {o,oy:o,cw,tabs,ix,iw,r1,L,lh,ph,py,prof,by,bh,bar,low:o,x:ix+36,w:iw-72,top:by+bh+30,bot:o+bar+32};
  }
  if (S.skin==='hud') {
    const o = Math.max(24,M*.42), x = o+56, head = (S.hTag?158:112)+36, bar = S.hRec||foot ? 40+44*cs : 24;
    return {o,oy:o,head,bar,low:o,x,w:W-x*2,top:o+head+34,bot:o+bar+34};
  }
  if (['glass','retro','letter'].includes(S.skin)) {
    const o = Math.max(24,M*.42), low = o+(foot?40*cs:0), up = S.skin!=='letter'&&S.peek&&S.icon!=='none'?84:0, oy = o+up;
    if (S.skin==='glass') { const bar = S.sub?62:20, x = o+20+46; return {o,oy,head:82,bar,low,x,w:W-x*2,top:oy+82+46,bot:low+bar+46}; }
    if (S.skin==='retro') { const x = o+16+42; return {o,oy,head:134,bar:62,low,x,w:W-x-(o+62+42),top:oy+134+42,bot:low+62+42}; }
    const e = o+26, x = e+70; return {o:e,oy:o+30,head:0,bar:S.sub?128:58,low:low+22,x,w:W-x*2,top:o+30+(S.cap?146:88),bot:low+22+(S.sub?156:84)};
  }
  if (isDoc(S.skin)) {
    const o = Math.max(24,M*.42), up = S.peek&&S.icon!=='none'?84:0, memo = S.skin==='memo', head = memo?92:80, bar = memo?92:S.sub?62:0, low = o+(foot?40*cs:0), x = o+60;
    return {o,oy:o+up,head,bar,low,x,w:W-x*2,top:o+up+head+(memo?(S.sub?84:36):48),bot:low+bar+(memo?34:48)};
  }
  const o = Math.max(24,M*.42), head = S.skin==='im'?178:138, bar = 116, low = o+(foot?40*cs:0), x = o+42;
  return {o,head,bar,low,x,w:W-x*2,top:o+head+34,bot:low+bar+38};
}
const av = {};
function face(c, k, x, y, d) {
  c.save(); c.beginPath(); c.arc(x+d/2,y+d/2,d/2,0,7); c.clip();
  if (av[k]) { c.imageSmoothingQuality = 'high'; c.drawImage(av[k],x,y,d,d); }
  else { c.fillStyle = mix(S.accent,S.panel,.6); c.fillRect(x,y,d,d); c.fillStyle = mix(S.accent,'#ffffff',.92); c.beginPath(); c.arc(x+d/2,y+d*.4,d*.18,0,7); c.fill(); c.beginPath(); c.arc(x+d/2,y+d*.98,d*.36,0,7); c.fill(); }
  c.restore();
}
function heart(c,x,y,s) { c.beginPath(); c.moveTo(x,y+s*.45); c.bezierCurveTo(x-s*.75,y-s*.05,x-s*.5,y-s*.55,x-s*.22,y-s*.45); c.quadraticCurveTo(x-s*.06,y-s*.4,x,y-s*.22); c.quadraticCurveTo(x+s*.06,y-s*.4,x+s*.22,y-s*.45); c.bezierCurveTo(x+s*.5,y-s*.55,x+s*.75,y-s*.05,x,y+s*.45); c.fill(); }
/* 오른쪽 위 그림. s는 그림 칸의 한 변 */
let iconImg = null;
function badge(c, x, y, s) {
  const k = S.icon, hole = mix(S.panel,dark(S.panel)?'#ffffff':'#ffffff',dark(S.panel)?.05:.8);
  const oval = (dx,dy,rx,ry,a=0) => { c.beginPath(); c.ellipse(x+dx*s,y+dy*s,rx*s,ry*s,a,0,7); c.fill(); };
  const face2 = dy => { c.fillStyle = hole; oval(-.15,dy,.042,.055); oval(.15,dy,.042,.055); oval(0,dy+.11,.04,.028); };
  c.save(); c.fillStyle = S.accent;
  if (k==='heart') heart(c,x,y,s*.75);
  else if (k==='cat') {
    c.lineJoin = 'round'; c.strokeStyle = S.accent; c.lineWidth = s*.07;
    for (const d of [-1,1]) { c.beginPath(); c.moveTo(x+d*s*.37,y-s*.4); c.lineTo(x+d*s*.4,y+s*.05); c.lineTo(x+d*s*.06,y-s*.2); c.closePath(); c.fill(); c.stroke(); }
    oval(0,.1,.45,.36); face2(.07);
    c.strokeStyle = hole; c.lineWidth = s*.03; c.lineCap = 'round'; for (const d of [-1,1]) for (const e of [0,1]) { c.beginPath(); c.moveTo(x+d*s*.25,y+s*(.19+e*.07)); c.lineTo(x+d*s*.38,y+s*(.16+e*.11)); c.stroke(); }
  } else if (k==='rabbit') { oval(-.17,-.26,.1,.27,-.14); oval(.17,-.26,.1,.27,.14); c.fillStyle = hole; oval(-.17,-.27,.04,.17,-.14); oval(.17,-.27,.04,.17,.14); c.fillStyle = S.accent; oval(0,.2,.36,.31); face2(.17); }
  else if (k==='bear') { oval(-.3,-.26,.16,.16); oval(.3,-.26,.16,.16); oval(0,.06,.44,.4); c.fillStyle = hole; oval(-.16,-.02,.042,.052); oval(.16,-.02,.042,.052); oval(0,.18,.17,.125); c.fillStyle = S.accent; oval(0,.14,.055,.04); }
  else if (k==='paw') { oval(0,.2,.27,.22); oval(-.36,-.02,.1,.14,-.35); oval(.36,-.02,.1,.14,.35); oval(-.14,-.27,.105,.15,-.1); oval(.14,-.27,.105,.15,.1); }
  else if (k==='star') { c.lineJoin = 'round'; c.strokeStyle = S.accent; c.lineWidth = s*.12; c.beginPath(); for (let i=0;i<10;i++) { const a = -Math.PI/2+i*Math.PI/5, q = s*(i%2?.2:.41); c.lineTo(x+Math.cos(a)*q,y+s*.03+Math.sin(a)*q); } c.closePath(); c.fill(); c.stroke(); }
  else if (k==='moon') { const f = -.615, a = .933, b = 1.447; c.beginPath(); c.arc(x,y,s*.42,f+a,f-a+Math.PI*2); c.arc(x+s*.17,y-s*.12,s*.34,f-b,f+b,true); c.closePath(); c.fill(); }
  else if (k==='flower') { for (let i=0;i<5;i++) { const a = -Math.PI/2+i*Math.PI*.4; oval(Math.cos(a)*.25,Math.sin(a)*.25,.2,.2); } c.fillStyle = hole; oval(0,0,.12,.12); }
  else if (k==='emoji' && S.emoji.trim()) { c.textAlign = 'right'; c.textBaseline = 'middle'; c.font = fontOf({},s*.86); const t = chars(S.emoji.trim()).slice(0,3).join(''), n = c.measureText(t).width; if (n<=s*1.15) { c.textAlign = 'center'; c.fillText(t,x,y+s*.04); } else c.fillText(t,x+s*.5,y+s*.04); }
  else if (k==='img' && iconImg) { const b = s*1.45, q = Math.min(b/iconImg.width,b/iconImg.height), w = iconImg.width*q, h = iconImg.height*q; c.imageSmoothingQuality = 'high'; c.drawImage(iconImg,x-w/2,y-h/2,w,h); }
  c.restore();
}
function fit(c,t,w) { if (c.measureText(t).width<=w) return t; const a = chars(t); while (a.length && c.measureText(a.join('')+'…').width>w) a.pop(); return a.join('')+'…'; }
const HEART = ['.xx...xx.','xooxxxoox','xoooooosx','xoooooosx','.xoooosx.','..xoosx..','...xsx...','....x....'];
function pixHeart(c, x, y, s) { // 점으로 찍은 하트
  const u = Math.max(1,Math.round(s/9)), a = Math.round(x-u*4.5), b = Math.round(y-u*4), col = {x:mix(S.accent,'#5a1230',.3),o:mix(S.accent,'#ffffff',.22),s:S.accent};
  HEART.forEach((l,j)=>[...l].forEach((q,i)=>{ if (q!=='.') { c.fillStyle = col[q]; c.fillRect(a+i*u,b+j*u,u,u); } }));
  c.fillStyle = '#fff'; c.fillRect(a+u*2,b+u*2,u,u); c.fillRect(a+u,b+u*2,u,u);
}
function star(c, x, y, s, col, rot = 0, shadow) {
  c.save(); c.translate(x,y); c.rotate(rot); if (shadow) { const k = c.getTransform(), q = Math.hypot(k.a,k.b); c.shadowColor = 'rgba(60,50,70,.22)'; c.shadowBlur = 7*q; c.shadowOffsetY = 4*q; }
  c.beginPath(); for (let i=0;i<10;i++) { const a = -Math.PI/2+i*Math.PI/5, q = s*(i%2?.25:.5); c.lineTo(Math.cos(a)*q,Math.sin(a)*q); } c.closePath(); c.fillStyle = c.strokeStyle = col; c.lineJoin = 'round'; c.lineWidth = s*.07; c.fill(); c.shadowColor = 'transparent'; c.stroke(); c.restore();
}
function tape(c, x, y, w, h, rot, col) { c.save(); c.translate(x,y); c.rotate(rot); c.globalAlpha = .82; c.fillStyle = col; c.beginPath(); c.moveTo(-w/2,-h/2); c.lineTo(w/2,-h/2); for (let i=1;i<=6;i++) c.lineTo(w/2+(i%2?-5:0),-h/2+h*i/6); c.lineTo(-w/2,h/2); for (let i=5;i>=0;i--) c.lineTo(-w/2+(i%2?5:0),-h/2+h*i/6); c.fill(); c.restore(); }
function faceSq(c, k, x, y, d) {
  c.save(); round(c,x,y,d,d,Math.min(16,d*.12)); c.clip();
  if (av[k]) { c.imageSmoothingQuality = 'high'; c.drawImage(av[k],x,y,d,d); }
  else { const g = c.createLinearGradient(0,y,0,y+d); g.addColorStop(0,mix(S.accent,S.panel,.72)); g.addColorStop(1,mix(S.accent,S.panel,.45)); c.fillStyle = g; c.fillRect(x,y,d,d); c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.arc(x+d/2,y+d*.4,d*.17,0,7); c.fill(); c.beginPath(); c.arc(x+d/2,y+d,d*.35,0,7); c.fill(); }
  c.restore(); c.strokeStyle = mix(S.accent,S.panel,.45); c.lineWidth = 2; round(c,x,y,d,d,Math.min(16,d*.12)); c.stroke();
}
function homeRoom(c, H, n) {
  const G = geo(pages[0].foot), {o,cw,tabs,ix,iw,r1,L,lh,ph,py,prof,by,bh,bar} = G, h = H-o*2, A = S.accent, dk = dark(S.panel), k = c.getTransform().a, edge = mix(A,S.ink,.08), thin = mix(A,S.panel,.5), card = dk?mix(S.panel,A,.12):mix(A,'#ffffff',.9), soft = rgba(S.ink,.68), T = deep();
  c.textBaseline = 'middle';
  tabs.forEach((t,i) => { const y = o+120+i*64; c.fillStyle = i?mix(A,S.panel,dk?.45:.25):card; round(c,o+cw-16,y,80,54,13); c.fill(); c.strokeStyle = edge; c.lineWidth = 3; c.stroke(); c.textAlign = 'center'; c.font = fontOf({b:1},21); c.fillStyle = i?(dk?'#ffffff':mix(S.ink,A,.12)):T; c.fillText(fit(c,t,52),o+cw+32,y+28); });
  c.save(); c.shadowColor = `rgba(60,30,45,${dk?.4:.18})`; c.shadowBlur = 34*k; c.shadowOffsetY = 10*k; c.fillStyle = card; round(c,o,o,cw,h,30); c.fill(); c.restore();
  c.strokeStyle = edge; c.lineWidth = 4; round(c,o,o,cw,h,30); c.stroke();
  if (tabs.length) { c.fillStyle = card; c.fillRect(o+cw-4,o+122,28,50); }
  c.save(); c.setLineDash([9,7]); c.strokeStyle = thin; c.lineWidth = 2; round(c,o+17,o+17,cw-34,h-34,18); c.stroke(); c.restore();
  const y1 = o+32+22;
  if (r1) {
    c.textAlign = 'left'; let q = ix+4; const put = (t,b,col) => { c.font = fontOf(b?{b:1}:{},21); c.fillStyle = col; c.fillText(t,q,y1); q += c.measureText(t).width; };
    if (S.hmToday) { put('TODAY ',0,soft); put(fit(c,S.hmToday,130),1,T); } if (S.hmToday&&S.hmTotal) put('  │  ',0,rgba(S.ink,.35)); if (S.hmTotal) { put('TOTAL ',0,soft); put(fit(c,S.hmTotal,150),0,soft); }
    if (S.hmSong) { c.font = fontOf({},20); const t = fit(c,S.hmSong,300), w = c.measureText(t).width+64, x = ix+iw-w; c.fillStyle = S.panel; round(c,x,y1-20,w,40,20); c.fill(); c.strokeStyle = thin; c.lineWidth = 2; c.stroke(); c.fillStyle = c.strokeStyle = T; c.beginPath(); c.ellipse(x+23,y1+8,6,4.6,-.3,0,7); c.fill(); c.lineWidth = 2.6; c.beginPath(); c.moveTo(x+28,y1+7); c.lineTo(x+28,y1-11); c.quadraticCurveTo(x+31,y1-5,x+36,y1-3); c.stroke(); c.fillStyle = S.ink; c.fillText(t,x+46,y1+1); }
  }
  c.textAlign = 'center'; c.font = fontOf({b:1},36); c.fillStyle = T; c.fillText(fit(c,S.cap||'오늘의 문장',iw-40),ix+iw/2,py-32);
  const panel = (y,q) => { c.fillStyle = S.panel; round(c,ix,y,iw,q,18); c.fill(); c.strokeStyle = thin; c.lineWidth = 2.5; c.stroke(); };
  if (prof) {
    panel(py,prof); const on = S.hmPhoto; if (on) faceSq(c,1,ix+20,py+20+(ph-170)/2,170);
    const x = ix+(on?216:30), w = ix+iw-24-x; let y = py+20+(ph-lh)/2; c.textAlign = 'left';
    if (L[0]) { c.font = fontOf({b:1},32); c.fillStyle = T; c.fillText(fit(c,S.hmName||S.n1,w),x,y+22); y += L[0]; }
    if (L[1]) { c.font = fontOf({},25); c.fillStyle = S.ink; c.fillText(fit(c,S.hmLine,w),x,y+17); y += L[1]; }
    if (L[2]) { c.font = fontOf({},21); const a = '기분', aw = c.measureText(a).width; c.font = fontOf({b:1},21); const t = fit(c,S.hmMood,w-aw-90), tw = c.measureText(t).width; c.fillStyle = card; round(c,x,y+8,aw+tw+72,42,10); c.fill(); c.strokeStyle = thin; c.lineWidth = 2; c.stroke(); c.fillStyle = A; heart(c,x+aw+30,y+29,17); c.fillStyle = T; c.fillText(t,x+aw+48,y+30); c.font = fontOf({},21); c.fillStyle = soft; c.fillText(a,x+14,y+30); }
  }
  panel(by,H-o-bar-by);
  if (bh) { const y = by+44; c.textAlign = 'left'; c.font = fontOf({b:1},27); c.fillStyle = S.ink; c.fillText(fit(c,S.hmBoard,G.w*.55),G.x,y); c.textAlign = 'right'; c.font = fontOf({},21); c.fillStyle = soft; c.fillText(fit(c,S.sub,G.w*.42),G.x+G.w,y+1); c.fillStyle = thin; c.fillRect(G.x,by+bh,G.w,2.5); }
  const y = H-o-17-(bar-17)/2, q = 22*S.cz/100; let x = ix+iw-6; const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '';
  c.font = fontOf({},q); c.fillStyle = soft; if (num) { c.textAlign = 'right'; c.fillText(num,x,y); x -= c.measureText(num).width+24; }
  const many = S.icon==='emoji' && chars(S.emoji.trim()).length>1; if (S.icon!=='none') for (let i=0;i<(many?1:3);i++) { badge(c,x-14,y,26); x -= many?100:36; }
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = fontOf({},q); c.fillStyle = soft; c.fillText(fit(c,credit(),x-ix-24),ix+4,y);
}
function hudRoom(c, H, n) {
  const {o,head,bar,x,w} = geo(pages[0].foot), r = W-o, b = H-o, A = S.accent, soft = rgba(S.ink,.66), R = x+w;
  c.fillStyle = rgba(A,.055); if (S.pattern!=='grid' && S.pattern!=='check') { for (let q=60;q<W;q+=60) c.fillRect(q,0,1.5,H); for (let q=60;q<H;q+=60) c.fillRect(0,q,W,1.5); }
  c.fillStyle = rgba(S.panel,.94); c.fillRect(o,o,r-o,b-o); c.strokeStyle = rgba(A,.3); c.lineWidth = 1.5; c.strokeRect(o,o,r-o,b-o);
  c.strokeStyle = A; c.lineWidth = 6; c.lineCap = 'butt'; c.lineJoin = 'miter'; for (const [a,q,d,e] of [[o,o,1,1],[r,o,-1,1],[o,b,1,-1],[r,b,-1,-1]]) { c.beginPath(); c.moveTo(a+d*52,q); c.lineTo(a,q); c.lineTo(a,q+e*52); c.stroke(); }
  c.textBaseline = 'middle'; c.textAlign = 'left'; const line = o+head, ty = line-50;
  if (S.hTag) { c.font = fontOf({b:1},22); const t = fit(c,S.hTag,w*.5), tw = c.measureText(t).width+44, y = o+44; c.fillStyle = A; c.beginPath(); c.moveTo(x,y); c.lineTo(x+tw,y); c.lineTo(x+tw-14,y+40); c.lineTo(x,y+40); c.fill(); c.fillStyle = dark(A)?'#ffffff':dark(S.panel)?S.panel:mix(S.ink,'#000000',.3); c.fillText(t,x+15,y+21); }
  c.font = fontOf({},22); const sw = Math.min(w*.45,Math.max(c.measureText(S.sub).width,c.measureText(S.hLoc).width)); c.textAlign = 'right'; c.fillStyle = soft; const both = S.sub&&S.hLoc;
  if (S.sub) c.fillText(fit(c,S.sub,w*.45),R,both?ty-17:ty+4); if (S.hLoc) c.fillText(fit(c,S.hLoc,w*.45),R,both?ty+17:ty+4);
  c.textAlign = 'left'; c.font = fontOf({b:1},40); c.fillStyle = S.ink; c.fillText(fit(c,S.cap||'작전 기록',w-sw-40),x,ty);
  c.fillStyle = A; c.fillRect(x,line-3,w,3);
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '', q = 22*S.cz/100, y = b-bar/2-4; if (!S.hRec && !credit() && !num) return;
  c.fillStyle = rgba(A,.35); c.fillRect(x,b-bar-4,w,1.5); c.font = fontOf({},q); c.fillStyle = soft; c.textAlign = 'right';
  const rec = [S.hRec,num].filter(Boolean).join('   '), rw = c.measureText(rec).width; c.fillText(rec,R,y); if (S.hRec) { c.fillStyle = A; c.beginPath(); c.arc(R-rw-q*.8,y-1,q*.3,0,7); c.fill(); }
  c.textAlign = 'left'; c.fillStyle = soft; c.fillText(fit(c,credit(),w-rw-q*2.5),x,y);
}
function decoRoom(c, H) {
  const {o,oy,head,bar,low} = geo(pages[0].foot), x = o, y = oy, w = W-o*2, h = H-oy-low, dk = dark(S.panel), k = c.getTransform().a, A = S.accent, L = (t,b='#ffffff') => mix(A,b,t);
  const shade = (a,b,d) => { c.shadowColor = `rgba(60,30,45,${a})`; c.shadowBlur = b*k; c.shadowOffsetY = d*k; }, box = (a,b,q,d) => { c.fillRect(a,b,q,d); c.strokeRect(a,b,q,d); };
  c.textBaseline = 'middle'; c.lineCap = c.lineJoin = 'round';
  if (S.skin!=='letter' && S.peek && S.icon!=='none') badge(c,x+(S.icon==='emoji'?130:140),y-(S.icon==='rabbit'?42:30),136);
  const small = (bx,by,s) => S.skin==='retro' && S.icon==='heart' ? pixHeart(c,bx,by,s) : S.icon==='emoji' && chars(S.emoji.trim()).length>1 ? pixHeart(c,bx,by,s) : badge(c,bx,by,s);
  if (S.skin==='glass') {
    const edge = mix(A,'#3c3440',.72), light = dk?.25:.6;
    c.save(); shade(.2,40,12); c.fillStyle = L(.6); round(c,x,y,w,h,22); c.fill(); c.restore();
    c.save(); round(c,x,y,w,h,22); c.clip();
    let g = c.createLinearGradient(x,0,x+w,0); [[0,.72],[.3,.42],[.52,.34],[.56,.6],[1,.7]].forEach(([a,b])=>g.addColorStop(a,dk?mix(A,S.panel,b*.8):L(b))); c.fillStyle = g; c.fillRect(x,y,w,h);
    g = c.createLinearGradient(0,y,0,y+head); g.addColorStop(0,`rgba(255,255,255,${light})`); g.addColorStop(.48,'rgba(255,255,255,.12)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(255,255,255,.22)'); c.fillStyle = g; c.fillRect(x,y,w,head);
    g = c.createLinearGradient(0,y+head,0,y+h); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(.42,`rgba(255,255,255,${light})`); g.addColorStop(.43,'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x,y+head,w,h-head);
    c.restore();
    c.lineWidth = 3; c.strokeStyle = edge; round(c,x,y,w,h,22); c.stroke();
    c.fillStyle = S.panel; box(x+20,y+head,w-40,h-head-bar);
    // 창 버튼
    const bx = x+w-276, bh = 50; c.save(); c.beginPath(); c.moveTo(bx,y+1); c.lineTo(bx+252,y+1); c.lineTo(bx+252,y+bh-10); c.quadraticCurveTo(bx+252,y+bh,bx+242,y+bh); c.lineTo(bx+10,y+bh); c.quadraticCurveTo(bx,y+bh,bx,y+bh-10); c.closePath(); c.save(); c.clip();
    for (const [a,q,t,b] of [[0,74,L(.82),L(.5)],[74,74,L(.82),L(.5)],[148,104,'#ee9a94','#cf4f52']]) { g = c.createLinearGradient(0,y,0,y+bh); g.addColorStop(0,t); g.addColorStop(.5,mix(t,b,.45)); g.addColorStop(.51,b); g.addColorStop(1,mix(b,'#ffffff',.25)); c.fillStyle = g; c.fillRect(bx+a,y,q,bh); }
    c.restore(); c.stroke(); c.beginPath(); for (const a of [74,148]) { c.moveTo(bx+a,y+2); c.lineTo(bx+a,y+bh); } c.stroke(); c.restore();
    const cy = y+bh/2+1; c.fillStyle = '#fff'; c.lineWidth = 2.5; box(bx+24,cy+3,26,8); c.lineWidth = 9; c.strokeStyle = edge; c.strokeRect(bx+100,cy-9,22,17); c.lineWidth = 4.5; c.strokeStyle = '#fff'; c.strokeRect(bx+100,cy-9,22,17);
    for (const [q,col] of [[10,mix('#7c2028',edge,.3)],[5.5,'#fff']]) { c.lineWidth = q; c.strokeStyle = col; c.beginPath(); c.moveTo(bx+192,cy-8); c.lineTo(bx+208,cy+8); c.moveTo(bx+208,cy-8); c.lineTo(bx+192,cy+8); c.stroke(); }
    if (S.icon!=='none') { c.fillStyle = 'rgba(255,255,255,.72)'; c.beginPath(); c.arc(x+50,y+head/2,27,0,7); c.fill(); small(x+50,y+head/2,34); }
    c.textAlign = 'left'; c.font = fontOf({b:1},26); c.fillStyle = dk?S.ink:mix(S.ink,A,.12); const tx = x+(S.icon==='none'?34:92); c.fillText(fit(c,S.cap||'오늘의 문장',bx-24-tx),tx,y+head/2+2);
    if (S.sub) { c.textAlign = 'center'; c.font = fontOf({},22); c.fillText(fit(c,S.sub,w-120),W/2,y+h-bar/2+1); }
    return;
  }
  if (S.skin==='retro') {
    const line = dk?mix(S.panel,'#ffffff',.75):'#2b282b', face = dk?mix(S.panel,'#ffffff',.14):mix('#e9e7e8',A,.07), btn = dk?mix(S.panel,'#ffffff',.3):mix('#cfcccd',A,.14), tcol = dk?S.ink:'#2b282b';
    c.lineJoin = 'miter'; c.lineCap = 'butt'; c.fillStyle = dk?'rgba(0,0,0,.35)':rgba(A,.35); c.fillRect(x+10,y+10,w,h);
    c.strokeStyle = line; c.lineWidth = 4; c.fillStyle = face; box(x,y,w,h); c.beginPath(); c.moveTo(x,y+76); c.lineTo(x+w,y+76); c.stroke();
    if (S.icon!=='none') small(x+48,y+39,50);
    c.textAlign = 'left'; c.font = fontOf({b:1},26); c.fillStyle = tcol; const tx = x+(S.icon==='none'?24:90); c.fillText(fit(c,S.cap||'오늘의 문장',x+w-222-tx),tx,y+40);
    c.lineWidth = 3; for (let i=0;i<3;i++) { const a = x+w-204+i*66, b = y+12, m = a+26, n = b+26; c.fillStyle = btn; box(a,b,52,52); c.beginPath(); if (i===0) { c.moveTo(m-13,n); c.lineTo(m+13,n); } else if (i===1) c.rect(m-11,n-11,22,22); else { c.moveTo(m-11,n-11); c.lineTo(m+11,n+11); c.moveTo(m+11,n-11); c.lineTo(m-11,n+11); } c.stroke(); }
    c.font = '400 25px "Pretendard Variable",-apple-system,"Apple SD Gothic Neo",sans-serif'; c.fillStyle = tcol; let mx = x+30; for (const t of ['File','Edit','Search','Help']) { c.fillText(t,mx,y+105); mx += c.measureText(t).width+38; }
    const ix = x+16, iy = y+head, iw = w-16-62, ih = h-head-bar; c.strokeStyle = rgba(tcol==='#2b282b'?'#2b282b':S.ink,.4); c.lineWidth = 2; c.fillStyle = S.panel; box(ix,iy,iw,ih);
    // 스크롤 막대
    const trk = mix(face,dk?'#000000':'#ffffff',.4), sx = ix+iw+1, sy = iy+ih+1; c.fillStyle = trk; box(sx,iy,45,ih); box(ix,sy,iw,45); c.fillStyle = btn; box(sx,iy,45,45); box(sx,iy+ih-45,45,45); box(ix,sy,45,45); box(ix+iw-45,sy,45,45);
    c.fillStyle = tcol; const tri = (a,b,q) => { c.save(); c.translate(a,b); c.rotate(q); c.beginPath(); c.moveTo(0,-8); c.lineTo(9,6); c.lineTo(-9,6); c.fill(); c.restore(); }; tri(sx+22,iy+22,0); tri(sx+22,iy+ih-22,Math.PI); tri(ix+22,sy+23,-Math.PI/2); tri(ix+iw-22,sy+23,Math.PI/2);
    if (S.sub) { c.textAlign = 'center'; c.font = fontOf({},21); c.fillText(fit(c,S.sub,iw-130),ix+iw/2,sy+24); }
    else { c.fillStyle = btn; box(ix+70,sy,Math.min(260,iw*.3),45); }
    return;
  }
  // 편지지: 글이 있는 종이는 반듯하게, 뒤 종이만 살짝 기울임
  const mint = mix('#cfe3bf',S.bg,.12), cream = mix('#fdf3cf',S.panel,.2), lav = dk?mix(A,S.panel,.5):mix(A,'#ffffff',.58), rot = Math.min(.03,22/(h/2));
  c.save(); shade(.16,18,6); c.translate(W/2,y+h/2); c.rotate(rot); c.fillStyle = lav; c.fillRect(-w/2-6,-h/2+4,w+12,h-2); c.restore();
  c.save(); shade(.2,22,7); c.fillStyle = S.panel; c.fillRect(x,y,w,h); c.restore();
  // 클립
  c.save(); c.translate(x+62,y+16); c.rotate(-.1); const clip = q => { c.beginPath(); c.moveTo(13,-14); c.lineTo(13,38); c.arc(0,38,13,0,Math.PI); c.lineTo(-13,-22); c.arc(4.5,-22,17.5,Math.PI,0); c.lineTo(22,48); c.stroke(); }; c.lineWidth = 6; c.strokeStyle = 'rgba(70,80,100,.18)'; c.translate(2,3); clip(); c.translate(-2,-3); c.lineWidth = 5; c.strokeStyle = mix('#a9c6da',A,.08); clip(); c.restore();
  star(c,x+w*.36,y-4,66,lav,-.15,1); star(c,x+w-16,y+72,58,mint,.3,1); star(c,x-8,y+h*.42,42,'#ffffff',.15,1); star(c,x+w+6,y+h*.6,52,cream,-.2,1); star(c,x+w-10,y+h-14,72,mint,.2,1);
  if (S.cap) { c.textAlign = 'center'; c.font = fontOf({b:1},34); c.fillStyle = mix(A,S.ink,.35); const t = fit(c,S.cap,w-330), tw = c.measureText(t).width; c.fillText(t,W/2,y+88); star(c,W/2-tw/2-34,y+88,24,A,-.2); star(c,W/2+tw/2+34,y+88,24,A,.2); }
  if (S.icon!=='none') badge(c,x+w-94,y+h-52,50);
  if (S.sub) { // 찢어 붙인 쪽지
    c.font = fontOf({b:1},25); const t = fit(c,S.sub,w*.5), nw = Math.max(230,c.measureText(t).width+90), nh = 92, nx = x-16, ny = y+h-nh-6; c.save(); c.translate(nx+nw/2,ny+nh/2); c.rotate(-.025);
    c.save(); shade(.2,14,5); c.fillStyle = '#fffdfd'; c.beginPath(); const j = i => ((i*37)%11-5)*.55, n = Math.round(nw/13); for (let i=0;i<=n;i++) c.lineTo(-nw/2+nw*i/n,-nh/2+j(i)); for (let i=1;i<=7;i++) c.lineTo(nw/2+j(i+3),-nh/2+nh*i/7); for (let i=n;i>=0;i--) c.lineTo(-nw/2+nw*i/n,nh/2+j(i+5)); for (let i=6;i>0;i--) c.lineTo(-nw/2+j(i+8),-nh/2+nh*i/7); c.closePath(); c.fill(); c.restore();
    c.textAlign = 'center'; c.fillStyle = mix(A,'#4a2038',.38); c.fillText(t,0,3); tape(c,-nw/2+22,-nh/2+4,92,32,-.38,mint); tape(c,nw/2-18,nh/2-4,84,30,-.38,mint); c.restore();
  }
}
function docRoom(c, H) {
  const {o,oy,head,bar,low} = geo(pages[0].foot), x = o, y = oy, w = W-o*2, h = H-oy-low, R = S.skin==='memo'?40:30, dk = dark(S.panel), k = c.getTransform().a, peek = S.peek&&S.icon!=='none';
  if (peek) badge(c,x+w-(S.icon==='emoji'?125:135),y-(S.icon==='rabbit'?42:30),136);
  c.save(); c.shadowColor = `rgba(60,30,45,${dk?.4:.16})`; c.shadowBlur = 44*k; c.shadowOffsetY = 12*k; c.fillStyle = S.panel; round(c,x,y,w,h,R); c.fill(); c.restore();
  c.save(); round(c,x,y,w,h,R); c.clip(); c.fillStyle = S.skin==='win' ? rgba(S.accent,dk?.2:.16) : dk?'rgba(255,255,255,.05)':'rgba(255,255,255,.75)'; c.fillRect(x,y,w,head);
  if (bar) { c.fillStyle = S.skin==='win' ? rgba(S.accent,.08) : dk?'rgba(255,255,255,.05)':'rgba(255,255,255,.75)'; c.fillRect(x,y+h-bar,w,bar); }
  c.restore(); c.fillStyle = rgba(S.ink,.09); c.fillRect(x,y+head-1.5,w,1.5); if (bar) c.fillRect(x,y+h-bar,w,1.5);
  c.textBaseline = 'middle'; c.lineCap = c.lineJoin = 'round'; const cy = y+head/2;
  if (S.skin==='win') {
    ['#ff8d87','#ffcf70','#86d796'].forEach((q,i)=>{ c.fillStyle = q; c.beginPath(); c.arc(x+44+i*36,cy,12,0,7); c.fill(); });
    c.textAlign = 'center'; c.font = fontOf({b:1},25); c.fillStyle = rgba(S.ink,.72); c.fillText(fit(c,S.cap||'오늘의 문장',w-340),W/2,cy+1);
    if (!peek) badge(c,x+w-54,cy,42);
    if (S.sub) { c.font = fontOf({},21); c.fillStyle = rgba(S.ink,.55); c.fillText(fit(c,S.sub,w-100),W/2,y+h-bar/2+1); }
    return;
  }
  c.strokeStyle = S.accent; c.lineWidth = 5; c.beginPath(); c.moveTo(x+46,cy-15); c.lineTo(x+31,cy); c.lineTo(x+46,cy+15); c.stroke();
  c.textAlign = 'left'; c.font = fontOf({},29); c.fillStyle = S.accent; c.fillText(fit(c,S.cap||'메모',w-280),x+62,cy+1);
  if (!peek) badge(c,x+w-54,cy,44);
  else { c.lineWidth = 3; c.beginPath(); c.arc(x+w-54,cy,19,0,7); c.stroke(); for (const i of [-1,0,1]) { c.beginPath(); c.arc(x+w-54+i*8.5,cy,2.7,0,7); c.fill(); } }
  if (S.sub) { c.textAlign = 'center'; c.font = fontOf({},21); c.fillStyle = rgba(S.ink,.45); c.fillText(fit(c,S.sub,w-120),W/2,y+head+42); }
  // 아래 도구 막대: 체크, 사진기, 펜, 새 메모
  const by = y+h-bar/2, at = i => x+w*(.13+i*.2467); c.strokeStyle = S.accent; c.lineWidth = 3.4; let q = at(0);
  c.beginPath(); c.arc(q,by,17,0,7); c.stroke(); c.beginPath(); c.moveTo(q-7,by); c.lineTo(q-2,by+6); c.lineTo(q+8,by-6); c.stroke();
  q = at(1); round(c,q-21,by-12,42,29,7); c.stroke(); c.beginPath(); c.arc(q,by+2,8,0,7); c.stroke(); c.beginPath(); c.moveTo(q-8,by-13); c.lineTo(q-5,by-18); c.lineTo(q+5,by-18); c.lineTo(q+8,by-13); c.stroke();
  q = at(2); c.beginPath(); c.arc(q,by,18,0,7); c.stroke(); c.beginPath(); c.moveTo(q-7,by+16); c.lineTo(q-5,by-2); c.lineTo(q,by-11); c.lineTo(q+5,by-2); c.lineTo(q+7,by+16); c.stroke();
  q = at(3); c.beginPath(); c.moveTo(q+3,by-15); c.lineTo(q-11,by-15); c.quadraticCurveTo(q-17,by-15,q-17,by-9); c.lineTo(q-17,by+11); c.quadraticCurveTo(q-17,by+17,q-11,by+17); c.lineTo(q+9,by+17); c.quadraticCurveTo(q+15,by+17,q+15,by+11); c.lineTo(q+15,by-2); c.moveTo(q-4,by+4); c.lineTo(q+17,by-17); c.stroke();
}
function room(c, H, n) {
  if (S.skin==='news') return newsRoom(c,H,n);
  if (S.skin==='pair') return pairRoom(c,H,n);
  if (S.skin==='mind') return mindRoom(c,H,n);
  if (S.skin==='night') return nightRoom(c,H,n);
  if (S.skin==='post') return postRoom(c,H,n);
  if (S.skin==='claw') return clawRoom(c,H,n);
  if (S.skin==='quest') return questRoom(c,H,n);
  if (S.skin==='player') return playerRoom(c,H,n);
  if (S.skin==='mp3') return mp3Room(c,H,n);
  if (S.skin==='hud') return hudRoom(c,H,n);
  if (S.skin==='home') return homeRoom(c,H,n);
  if (['glass','retro','letter'].includes(S.skin)) return decoRoom(c,H);
  if (isDoc(S.skin)) return docRoom(c,H);
  const {o,head,bar,low} = geo(pages[0].foot), x = o, y = o, w = W-o*2, h = H-o-low, R = 40, dk = dark(S.panel), im = S.skin==='im';
  c.save(); c.shadowColor = `rgba(60,30,45,${dk?.4:.14})`; c.shadowBlur = 40*c.getTransform().a; c.shadowOffsetY = 10*c.getTransform().a; c.fillStyle = S.panel; round(c,x,y,w,h,R); c.fill(); c.restore();
  c.save(); round(c,x,y,w,h,R); c.clip();
  c.fillStyle = dk?'rgba(255,255,255,.05)':'rgba(255,255,255,.8)'; c.fillRect(x,y,w,head); c.fillRect(x,y+h-bar,w,bar);
  c.fillStyle = rgba(S.ink,.1); c.fillRect(x,y+head-1.5,w,1.5); c.fillRect(x,y+h-bar,w,1.5); c.restore();
  const name = S.room||S.n1||'이름', cy = y+(im?70:head/2), duo = S.duo; c.textBaseline = 'middle'; c.lineCap = c.lineJoin = 'round';
  c.strokeStyle = im?S.accent:S.ink; c.lineWidth = 5; c.beginPath(); c.moveTo(x+46,cy-17); c.lineTo(x+29,cy); c.lineTo(x+46,cy+17); c.stroke();
  const d = im?84:78, tw = duo?d*1.62:d, fx = im?W/2-tw/2:x+72, fy = im?y+20:cy-d/2;
  if (duo) { face(c,2,fx+d*.62,fy,d); c.fillStyle = dk?S.panel:'#fff'; c.beginPath(); c.arc(fx+d/2,fy+d/2,d/2+4,0,7); c.fill(); } face(c,1,fx,fy,d);
  if (im) {
    c.textAlign = 'center'; c.fillStyle = S.ink; c.font = fontOf({b:1},27); c.fillText(fit(c,name,w*.6),W/2,y+(S.status?124:136));
    if (S.status) { c.font = fontOf({},20); c.fillStyle = rgba(S.ink,.55); c.fillText(fit(c,S.status,w*.6),W/2,y+154); }
    c.fillStyle = S.accent; badge(c,x+w-50,cy,44);
  } else {
    const tx = fx+tw+22, mw = x+w-(S.icon==='none'?40:S.icon==='emoji'&&chars(S.emoji.trim()).length>1?200:100)-tx; c.textAlign = 'left'; c.fillStyle = S.ink; c.font = fontOf({b:1},30); c.fillText(fit(c,name,mw),tx,cy-(S.status?18:0));
    if (S.status) { c.fillStyle = '#6cc58a'; c.beginPath(); c.arc(tx+7,cy+22,6,0,7); c.fill(); c.font = fontOf({},22); c.fillStyle = rgba(S.ink,.55); c.fillText(fit(c,S.status,mw-24),tx+24,cy+22); }
    c.fillStyle = S.accent; badge(c,x+w-54,cy,48);
  }
  const by = y+h-bar/2, bx = x+92, bw = w-92-(im?28:96), ph = S.ph||'메시지 보내기…'; c.textAlign = 'left';
  c.fillStyle = rgba(S.ink,.07); c.beginPath(); c.arc(x+52,by,28,0,7); c.fill(); c.strokeStyle = rgba(S.ink,.55); c.lineWidth = 3; c.beginPath(); c.moveTo(x+42,by); c.lineTo(x+62,by); c.moveTo(x+52,by-10); c.lineTo(x+52,by+10); c.stroke();
  round(c,bx,by-31,bw,62,31); if (im) { c.strokeStyle = rgba(S.ink,.18); c.lineWidth = 2; c.stroke(); } else { c.fillStyle = rgba(S.ink,.06); c.fill(); }
  c.font = fontOf({},25); c.fillStyle = rgba(S.ink,.42); c.fillText(fit(c,ph,bw-(im?110:50)),bx+26,by+1);
  const sx = im?bx+bw-31:x+w-50, sr = im?24:30; c.fillStyle = S.accent; c.beginPath(); c.arc(sx,by,sr,0,7); c.fill();
  if (im) { c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx,by+11); c.lineTo(sx,by-11); c.moveTo(sx-9,by-2); c.lineTo(sx,by-11); c.lineTo(sx+9,by-2); c.stroke(); }
  else { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(sx+13,by-13); c.lineTo(sx+3,by+14); c.lineTo(sx-2,by+2); c.lineTo(sx-14,by-3); c.closePath(); c.fill(); }
}

/* 별자리: 점 좌표와 이은 선. x,y는 -1~1 */
const SKY = (() => {
  const ring = n => [...Array(n)].map((_,i)=>[i,(i+1)%n]), chain = (...a) => a.slice(1).map((v,i)=>[a[i],v]), mir = a => a.map(([x,y])=>[-x,y]);
  const hf = [[.3,-.88],[.7,-.9],[1.02,-.56],[.98,-.08],[.7,.34],[.36,.7]], heartP = [[0,-.5],...hf,[0,1],...mir(hf).reverse()];
  const arc = (cx,cy,r,a,b,n) => [...Array(n)].map((_,i)=>{ const t = a+(b-a)*i/(n-1); return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]; });
  const moonP = [...arc(-.1,0,1.04,-.88,-5.4,11),...arc(.56,0,.8,1.57,4.71,7).slice(1,-1)];
  const starP = [...Array(10)].map((_,i)=>{ const a = -Math.PI/2+i*Math.PI/5, q = i%2?.44:1.04; return [Math.cos(a)*q,Math.sin(a)*q+.06]; });
  const flP = [...Array(20)].map((_,i)=>{ const a = -Math.PI/2+i*Math.PI/10, q = [1,.93,.5,.93][i%4]; return [Math.cos(a)*q,Math.sin(a)*q]; }), flC = [...Array(5)].map((_,i)=>{ const a = -Math.PI/2+Math.PI/5+i*Math.PI*.4; return [Math.cos(a)*.24,Math.sin(a)*.24]; });
  const snP = [[0,0]], snL = []; for (let i=0;i<6;i++) { const a = -Math.PI/2+i*Math.PI/3, at = (r,t)=>[Math.cos(a+t)*r,Math.sin(a+t)*r], n = snP.length; snP.push(at(.55,0),at(1.05,0),at(.82,.3),at(.82,-.3)); snL.push([0,n],[n,n+1],[n,n+2],[n,n+3]); }
  const bw = [[-.5,-.85],[-1.08,-.72],[-1,-.1],[-.36,.06],[-.85,.36],[-.62,.92],[-.2,.66]], an = [[-.3,-.38],[-.78,-.5],[-.56,-.88],[-.24,-1.08],[-.98,-.86]];
  return {
    rabbit:{n:'토끼',p:[[-.14,-.2],[-.17,-.9],[-.38,-1.12],[-.54,-.82],[-.42,-.14],[-.68,.26],[-.5,.76],[0,1],[.5,.76],[.68,.26],[.42,-.14],[.54,-.82],[.38,-1.12],[.17,-.9],[.14,-.2],[0,.44],[-.13,.6],[.13,.6]],l:[...ring(15),[15,16],[15,17]],e:[.3,.2,0]},
    cat:{n:'고양이',p:[[-.3,-.5],[-.72,-.98],[-.82,-.2],[-.78,.32],[-.45,.76],[0,.92],[.45,.76],[.78,.32],[.82,-.2],[.72,-.98],[.3,-.5],[0,.3],[-.17,.47],[.17,.47],[-1.18,.12],[-1.16,.46],[1.18,.12],[1.16,.46],[-.5,.34],[.5,.34]],l:[...ring(11),[11,12],[11,13],[14,18],[15,18],[16,19],[17,19]],e:[.36,0,0]},
    fox:{n:'여우',p:[[-.26,-.32],[-.86,-1.02],[-.96,-.06],[-.46,.44],[0,1],[.46,.44],[.96,-.06],[.86,-1.02],[.26,-.32],[-.12,.36],[.12,.36]],l:[...ring(9),[2,9],[9,4],[6,10],[10,4],[0,9],[8,10]],e:[.36,.02,.09]},
    wolf:{n:'늑대',p:[[-.28,-.42],[-.66,-1],[-.81,-.11],[-.66,.42],[-.25,.81],[0,1],[.25,.81],[.66,.42],[.81,-.11],[.66,-1],[.28,-.42],[0,.58]],l:[...ring(11),[2,0],[8,10],[0,11],[11,10],[4,11],[11,6],[11,5]],e:[.38,.04,.1]},
    deer:{n:'사슴',p:[[-.22,0],[-.64,-.14],[-.32,.22],[-.2,.72],[0,.98],[.2,.72],[.32,.22],[.64,-.14],[.22,0],...an,...mir(an)],l:[...ring(9),[0,9],[9,10],[9,11],[11,12],[10,13],[8,14],[14,15],[14,16],[16,17],[15,18]],e:[.17,.26,0]},
    whale:{n:'고래',p:[[-1.15,.06],[-.82,-.34],[-.22,-.5],[.36,-.32],[.8,-.14],[.98,-.46],[.74,-.84],[1.08,-.66],[1.42,-.78],[1.24,-.36],[1,.08],[.52,.42],[-.1,.6],[-.76,.46],[-.3,.2],[.16,.98],[-.52,-.76],[-.76,-1.02],[-.28,-1.04]],l:[...ring(14),[0,14],[12,15],[15,11],[1,16],[16,17],[16,18]],d:[[-.68,-.04]]},
    butterfly:{n:'나비',p:[[0,-.34],[0,.52],...bw,...mir(bw),[-.24,-1],[.24,-1]],l:[...chain(0,2,3,4,5,0),...chain(5,6,7,8,1),[5,1],...chain(0,9,10,11,12,0),...chain(12,13,14,15,1),[12,1],[0,1],[0,16],[0,17]]},
    heart:{n:'하트',p:heartP,l:ring(14)},
    flower:{n:'꽃',p:[...flP,...flC],l:[...ring(20),...[2,6,10,14,18].map((v,i)=>[v,20+i]),...ring(5).map(([a,b])=>[a+20,b+20])]},
    snow:{n:'눈꽃',p:snP,l:snL},
    moon:{n:'초승달',p:moonP,l:ring(moonP.length)},
    star:{n:'별',p:starP,l:[...ring(10),...chain(1,3,5,7,9,1)]},
    crown:{n:'왕관',p:[[-.94,.5],[-1.1,-.46],[-.5,.02],[0,-.86],[.5,.02],[1.1,-.46],[.94,.5],[-.9,.84],[.9,.84],[0,.5]],l:[...ring(7).slice(0,6),[0,9],[9,6],[0,7],[7,8],[8,6]]}
  };
})();
function sky(c, key, cx, cy, q, line, glow) {
  const g = SKY[key]; if (!g) return; const at = ([x,y]) => [cx+x*q,cy+y*q], k = q/115; c.save(); c.lineCap = c.lineJoin = 'round';
  c.strokeStyle = rgba(line,.72); c.lineWidth = 2.4*Math.max(.7,k); c.beginPath(); for (const [a,b] of g.l) { c.moveTo(...at(g.p[a])); c.lineTo(...at(g.p[b])); } c.stroke();
  g.p.forEach((p,i) => { const [x,y] = at(p), big = i%3===0, z = (big?6:4.4)*Math.max(.6,k), h = c.createRadialGradient(x,y,0,x,y,z*(big?4.2:3)); h.addColorStop(0,rgba(glow,.6)); h.addColorStop(1,rgba(glow,0)); c.fillStyle = h; c.beginPath(); c.arc(x,y,z*(big?4.2:3),0,7); c.fill(); c.fillStyle = line; c.beginPath(); c.arc(x,y,z,0,7); c.fill(); });
  if (g.e) { const [ex,ey,t] = g.e; c.strokeStyle = c.fillStyle = glow; for (const d of [-1,1]) { if (t) { c.lineWidth = 6*k; c.beginPath(); c.moveTo(...at([d*(ex+.1),ey-t/2])); c.lineTo(...at([d*(ex-.1),ey+t/2])); c.stroke(); } else { c.beginPath(); c.arc(...at([d*ex,ey]),5.6*k,0,7); c.fill(); } } }
  if (g.d) { c.fillStyle = glow; for (const p of g.d) { c.beginPath(); c.arc(...at(p),5.6*k,0,7); c.fill(); } } c.restore();
}
/* 음악: 머리가 하트인 음표 */
let albumImg = null;
function note(c, x, y, s, col, two) {
  c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle = c.strokeStyle = col; c.lineJoin = c.lineCap = 'round'; const head = (a,b) => { c.save(); c.translate(a,b); c.rotate(-.24); heart(c,0,0,24); c.restore(); };
  head(0,0); if (two) { head(36,-6); c.lineWidth = 3.6; c.beginPath(); c.moveTo(10,-3); c.lineTo(10,-42); c.lineTo(46,-49); c.lineTo(46,-9); c.stroke(); c.beginPath(); c.moveTo(10,-42); c.lineTo(46,-49); c.lineTo(46,-38); c.lineTo(10,-31); c.fill(); }
  else { c.lineWidth = 3.4; c.beginPath(); c.moveTo(10,-4); c.lineTo(10,-46); c.bezierCurveTo(12,-34,27,-33,24,-17); c.bezierCurveTo(22,-25,15,-27,10,-27); c.stroke(); c.fill(); } c.restore();
}
function skips(c, x, y, d, s, col) { c.save(); c.translate(x,y); c.scale(d*s,s); c.fillStyle = c.strokeStyle = col; c.lineWidth = 4; c.lineJoin = 'round'; for (const a of [-14,3]) { c.beginPath(); c.moveTo(a,-11); c.lineTo(a+15,0); c.lineTo(a,11); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
const pauseBar = (c,x,y,h,g,lw,col) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(x-g,y-h); c.lineTo(x-g,y+h); c.moveTo(x+g,y-h); c.lineTo(x+g,y+h); c.stroke(); };
const secs = t => { const m = /^\s*(?:(\d+):)?(\d+):(\d{1,2})\s*$/.exec(t); return m ? (+m[1]||0)*3600+m[2]*60+ +m[3] : NaN; };
const played = () => { const a = secs(S.muNow), b = secs(S.muEnd); return b>0 && a>=0 ? Math.min(1,a/b) : .55; };
const mark1 = (c,x,y,s) => S.icon==='emoji' && chars(S.emoji.trim()).length>1 || S.icon==='none' ? (c.fillStyle = S.accent, heart(c,x,y,s*.75)) : badge(c,x,y,s);
function plain(c, H) { if (bgImg) return; const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,S.bg); g.addColorStop(1,S.grad?S.bg2:S.bg); c.fillStyle = g; c.fillRect(0,0,W,H); }
/* 폴라로이드 편지: 연필 낙서는 pencil.png(먹 농도만 있는 그림)를 포인트 색으로 물들여 씀 */
const pola = {}, pencil = new Image(), PEN = {flower:0,ostar:1,spark:2,oheart:3,dots:4,star:5,leaf:6}; pencil.onload = () => { if (S.skin==='post') render(); }; pencil.src = 'pencil.png?v=26';
let penC = null, penK = '';
function doodle(c, k, x, y, s, rot = 0) {
  if (!pencil.complete || !pencil.width) return; const col = dark(S.bg)?mix(S.accent,'#ffffff',.25):mix(S.accent,'#8a8a8a',.12);
  if (penK!==col) { penC = penC || document.createElement('canvas'); penC.width = pencil.width; penC.height = pencil.height; const t = penC.getContext('2d'); t.drawImage(pencil,0,0); t.globalCompositeOperation = 'source-in'; t.fillStyle = col; t.fillRect(0,0,penC.width,penC.height); penK = col; }
  c.save(); c.translate(x,y); c.rotate(rot); c.globalAlpha = .72; c.imageSmoothingQuality = 'high'; c.drawImage(penC,PEN[k]*200,0,200,200,-s/2,-s/2,s,s); c.restore();
}
function tilt(c, H, G) { if (!S.ltTilt) return; const h = H-G.low-G.y0, a = Math.min(.026,44/(h/2)), y = G.y0+h/2; c.translate(W/2,y); c.rotate(a); c.translate(-W/2,-y); } // 긴 글에서는 덜 기울여 종이가 밖으로 나가지 않게
function polaroid(c, k, x, y, w, rot) {
  const h = w*1.2, m = w*.075, q = w-m*2, im = pola[k], u = c.getTransform().a, cap = S['ltCap'+k].trim(); c.save(); c.translate(x+w/2,y+h/2); c.rotate(rot); c.translate(-w/2,-h/2);
  c.save(); c.shadowColor = 'rgba(50,35,40,.26)'; c.shadowBlur = 24*u; c.shadowOffsetY = 9*u; c.fillStyle = '#fefdfb'; round(c,0,0,w,h,4); c.fill(); c.restore();
  c.save(); c.beginPath(); c.rect(m,m,q,q); c.clip(); if (im) { const z = Math.max(q/im.width,q/im.height); c.imageSmoothingQuality = 'high'; c.drawImage(im,m+(q-im.width*z)/2,m+(q-im.height*z)/2,im.width*z,im.height*z); } else { c.fillStyle = mix(S.accent,'#f7f6f5',.86); c.fillRect(m,m,q,q); c.fillStyle = mix(S.accent,'#f7f6f5',.62); heart(c,w/2,m+q/2,q*.2); } c.restore();
  c.strokeStyle = 'rgba(0,0,0,.09)'; c.lineWidth = 2; c.strokeRect(m,m,q,q);
  if (cap) { c.font = fontOf({},w*.082); c.fillStyle = '#6f6966'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(fit(c,cap,q),w/2,h-(h-m-q)/2+1); } c.restore();
}
function envelope(c, x, y, w, rot) {
  const h = w*.66, f = w*.46, E = mix(S.accent,'#fdfdfb',.78), hi = mix(E,'#ffffff',.5), lo = mix(E,S.accent,.16), u = c.getTransform().a, P = (col,...q) => { c.beginPath(); q.forEach((a,i)=>i?a.length>2?c.quadraticCurveTo(...a):c.lineTo(...a):c.moveTo(...a)); c.closePath(); c.fillStyle = col; c.fill(); };
  c.save(); c.translate(x,y); c.rotate(rot); c.save(); c.shadowColor = 'rgba(60,40,45,.2)'; c.shadowBlur = 32*u; c.shadowOffsetY = 9*u; P(E,[0,0],[w*.44,-f+10],[w*.5,-f-14,w*.56,-f+10],[w,0],[w,h],[0,h]); c.restore();
  const g = c.createLinearGradient(0,-f,0,0); g.addColorStop(0,mix(E,'#ffffff',.25)); g.addColorStop(1,mix(E,S.accent,.2)); P(g,[w*.07,-5],[w*.455,-f+44],[w*.5,-f+20,w*.545,-f+44],[w*.93,-5]);
  P(hi,[0,0],[w,0],[w,h],[0,h]); P(E,[0,0],[w*.47,h*.56],[0,h]); P(lo,[w,0],[w*.53,h*.56],[w,h]); c.strokeStyle = mix(E,S.accent,.35); c.lineWidth = 2; c.beginPath(); c.moveTo(0,0); c.lineTo(w,0); c.stroke(); c.restore();
}
function postRoom(c, H, n) {
  const G = geo(pages[0].foot), {flat,n:cnt,env,x0,y0,low,pw,ph,ov,pr,pl,ft,up,x} = G, dk = dark(S.panel), u = c.getTransform().a, b = H-low; plain(c,H);
  if (!bgImg) { const R = i => { const q = Math.sin(i*127.1+3.7)*43758.5; return q-Math.floor(q); }, col = mix(S.accent,'#8c8c8c',.55); for (let i = 0; i < Math.ceil(H/190); i++) { const px = R(i)*W, py = (i+R(i+50))*190, q = 130+R(i+90)*190, g = c.createRadialGradient(px,py,0,px,py,q); g.addColorStop(0,rgba(col,.13)); g.addColorStop(.5,rgba(col,.07)); g.addColorStop(1,rgba(col,0)); c.fillStyle = g; c.fillRect(px-q,py-q,q*2,q*2); } }
  if (S.ltDood) {
    const top = flat ? [] : env ? [['flower',95,165,124,-.2],['ostar',985,150,132,.2],['spark',905,68,76],['dots',190,70,104],['spark',62,318,84],['oheart',1020,318,82,-.24]] : [['ostar',122,62,88,-.17],['spark',318,54,64],['oheart',556,56,68,.14],['dots',778,58,96],['flower',966,64,98,.24]];
    const k = low<110?.72:1, bot = flat ? [] : cnt ? [['leaf',104,-low*.62,146*k,.24],['oheart',240,-low*.38,92*k,-.17],...(cnt<2?[['spark',392,-low*.56,72*k],['dots',545,-low*.34,100*k]]:[]),['star',1036,-40,62,.17]] : [['leaf',92,-low*.5,118*k,.9],['oheart',250,-low*.48,78*k,-.17],['spark',410,-low*.5,66*k],['dots',586,-low*.44,98*k],['flower',800,-low*.5,96*k,.2],['star',980,-low*.48,78*k,.17]];
    for (const q of top) doodle(c,...q); for (const [t,a,y,...q] of bot) doodle(c,t,a,H+y,...q);
    const K = [['spark',74],['oheart',62],['star',66],['spark',66],['dots',92],['ostar',62]]; for (let y = flat?120:y0+170, i = 0; y < b-(cnt?170:70); y += flat?150:225, i++) { const [t,q] = K[i%6]; doodle(c,t,i%2?W-x0*.42:x0*.42,y,q,(i%3-1)*.2); }
  }
  if (env) envelope(c,212,268,650,-.07);
  c.save(); tilt(c,H,G); c.save(); c.shadowColor = `rgba(60,40,45,${dk?.5:.2})`; c.shadowBlur = 34*u; c.shadowOffsetY = 11*u; c.fillStyle = S.panel; c.fillRect(x0,y0,W-x0*2,b-y0); c.restore();
  if (S.ltTape && !env && !flat) tape(c,W/2+4,y0-2,172,48,-.04,mix(S.accent,'#ffffff',.52));
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '', cr = [credit(),num].filter(Boolean).join('   ');
  if (cr) { c.font = fontOf({},22*S.cz/100); c.textBaseline = 'middle'; c.fillStyle = rgba(S.ink,.62); c.textAlign = cnt?'left':'center'; c.fillText(fit(c,cr,cnt&&!up?pl-x-24:G.w),cnt?x:W/2,up?b-ov-ft/2:b-ft/2-8); }
  c.restore();
  const y = b-ov+9; if (cnt===2) polaroid(c,2,pl,y+(low>110?26:8),pw*.93,-.12); if (cnt) polaroid(c,1,pr,y,pw,cnt===2?.12:-.13);
}
/* 오락실: 인형뽑기, 퀘스트 창 */
const onCol = h => parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5,7),16)*.11 > 196 ? '#3d3036' : '#ffffff'; // 색 위에 얹는 글자
function doll(c, x, y, s, kind, col) {
  c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle = c.strokeStyle = col; c.lineJoin = c.lineCap = 'round'; const el = (a,b,p,q) => { c.beginPath(); c.ellipse(a,b,p,q,0,0,7); c.fill(); };
  if (kind==='rabbit') { el(-13,-36,8,21); el(13,-36,8,21); }
  else if (kind==='bear') { el(-21,-21,11,11); el(21,-21,11,11); }
  else for (const d of [-1,1]) { c.lineWidth = 4; c.beginPath(); c.moveTo(d*28,-8); c.lineTo(d*25,-37); c.lineTo(d*4,-24); c.closePath(); c.fill(); c.stroke(); }
  el(0,0,31,28); c.fillStyle = c.strokeStyle = '#5a3f49'; el(-11,-2,3.2,3.2); el(11,-2,3.2,3.2); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-4,5); c.quadraticCurveTo(0,9,4,5); c.stroke(); c.restore();
}
function clawRoom(c, H, n) {
  const {o,hd,bar,arm,ft,dl,gx} = geo(pages[0].foot), dk = dark(S.panel), k = c.getTransform().a, body = dk?mix(S.accent,S.panel,.35):mix(S.accent,'#ffffff',.3), deepC = mix(body,'#5a2438',.16), gy = o+hd, gb = H-o-bar, gw = W-gx*2, on = onCol(body); plain(c,H);
  c.save(); c.shadowColor = `rgba(90,40,70,${dk?.45:.16})`; c.shadowBlur = 40*k; c.shadowOffsetY = 12*k; c.fillStyle = body; round(c,o,o,W-o*2,H-o*2,58); c.fill(); c.restore();
  c.fillStyle = S.panel; round(c,gx,gy,gw,gb-gy,34); c.fill(); c.textBaseline = 'middle';
  if (S.clText.trim()) { c.font = fontOf({b:1},hd>70?36:32); c.fillStyle = on; c.textAlign = 'center'; c.fillText(fit(c,S.clText,gw-60),W/2,o+hd/2+3); }
  if (arm) { const x = W/2, pole = mix(S.accent,dk?S.panel:'#cfc3c8',.6); c.strokeStyle = pole; c.lineCap = 'round'; c.lineWidth = 8; c.beginPath(); c.moveTo(x,gy+4); c.lineTo(x,gy+46); c.moveTo(x,gy+70); c.lineTo(x,gy+96); c.moveTo(x-20,gy+70); c.quadraticCurveTo(x-46,gy+86,x-28,gy+110); c.moveTo(x+20,gy+70); c.quadraticCurveTo(x+46,gy+86,x+28,gy+110); c.stroke(); c.fillStyle = S.accent; round(c,x-32,gy+42,64,30,12); c.fill(); }
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '', cr = [credit(),num].filter(Boolean).join('   '); let q = 22*S.cz/100, two = S.clDolls==='4'; c.font = fontOf({},q); const cw = c.measureText(cr).width;
  if (dl) { if (two && cw > gw-452) two = false; const L = mix(S.accent,'#ffffff',.6), Y = gb-24, z = 1.35; c.save(); round(c,gx,gy,gw,gb-gy,34); c.clip(); if (two) { doll(c,gx+166,Y+9,z,'bear','#ffeec2'); doll(c,W-gx-166,Y+9,z,'cat','#e2d7f7'); } doll(c,gx+72,Y,z,'rabbit',L); doll(c,W-gx-72,Y,z,S.clDolls==='2'||!two?'cat':'rabbit',S.clDolls==='2'||!two?'#e2d7f7':mix(S.accent,'#ffffff',.48)); c.restore(); }
  if (cr) { const room = gw-(dl?(two?440:256):90); if (cw>room) { q *= Math.max(.75,room/cw); c.font = fontOf({},q); } c.fillStyle = rgba(S.ink,.65); c.textAlign = 'center'; c.fillText(fit(c,cr,room),W/2,gb-(dl?Math.max(38,ft/2):ft/2)); }
  if (bar>40) { const y = H-o-bar/2-1; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(gx+82,y,29,0,7); c.fill(); mark1(c,gx+82,y+1,38); c.fillStyle = deepC; round(c,W/2-102,y-14,204,28,14); c.fill(); c.fillStyle = '#fff1bd'; c.beginPath(); c.arc(W-gx-138,y,21,0,7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(W-gx-80,y,21,0,7); c.fill(); }
}
function questRoom(c, H, n) {
  const {o,flat,hd,box,ft,x,w} = geo(pages[0].foot), dk = dark(S.panel), T = deep(), k = c.getTransform().a, head = dk?mix(S.accent,S.panel,.3):mix(S.accent,'#ffffff',.08), on = onCol(head), R = x+w; plain(c,H);
  c.save(); c.shadowColor = `rgba(90,40,70,${dk?.45:.15})`; c.shadowBlur = 40*k; c.shadowOffsetY = 12*k; c.fillStyle = S.panel; round(c,o,o,W-o*2,H-o*2,42); c.fill(); c.restore(); c.textBaseline = 'middle';
  if (hd) {
    c.save(); round(c,o,o,W-o*2,H-o*2,42); c.clip(); c.fillStyle = head; c.fillRect(o,o,W-o*2,hd); c.restore(); const y = o+hd/2+1; let l = x, rr = R;
    if (S.qsMark.trim()) { const q = flat?27:33; c.fillStyle = dk?S.panel:'#ffffff'; c.beginPath(); c.arc(l+q-6,y,q,0,7); c.fill(); c.fillStyle = S.accent; c.textAlign = 'center'; c.font = fontOf({b:1},q*1.25); c.fillText(chars(S.qsMark.trim()).slice(0,2).join(''),l+q-6,y+2); l += q*2+14; }
    if (S.qsState.trim()) { c.font = fontOf({b:1},25); c.fillStyle = rgba(on,.88); c.textAlign = 'right'; const t = fit(c,S.qsState,w*.3); c.fillText(t,R,y+1); rr -= c.measureText(t).width+28; }
    if (S.qsText.trim()) { c.font = fontOf({b:1},flat?33:37); c.fillStyle = on; c.textAlign = 'left'; c.fillText(fit(c,S.qsText,rr-l),l,y+1); }
  }
  if (box) {
    const top = H-o-(ft||18)-22-box, y = top+box/2; c.fillStyle = mix(S.accent,S.panel,dk?.8:.89); round(c,x-6,top,w+12,box,28); c.fill(); let l = x+30, rr = R-16;
    if (S.qsBtn.trim()) { c.font = fontOf({b:1},27); const t = fit(c,S.qsBtn,w*.25), bw = Math.max(150,c.measureText(t).width+64); c.fillStyle = head; round(c,rr-bw,y-32,bw,64,32); c.fill(); c.fillStyle = on; c.textAlign = 'center'; c.fillText(t,rr-bw/2,y+2); rr -= bw+24; }
    c.font = fontOf({b:1},27); c.textAlign = 'left'; if (S.qsLabel.trim()) { const t = fit(c,S.qsLabel,w*.18); c.fillStyle = T; c.fillText(t,l,y+2); l += c.measureText(t).width+30; }
    const it = [[S.qsR1,S.accent],[S.qsR2,mix('#b9a3ea',S.accent,.15)]].filter(a=>a[0].trim()), full = it.map(a=>c.measureText(a[0]).width+44), all = full.reduce((a,b)=>a+b,0)+34*(it.length-1), each = (rr-l-34*(it.length-1))/Math.max(1,it.length);
    it.forEach(([t,col],i)=>{ const m = (all<=rr-l?full[i]:each)-44, v = fit(c,t,m+1); c.fillStyle = col; heart(c,l+15,y+1,32); c.fillStyle = S.ink; c.fillText(v,l+42,y+2); l += c.measureText(v).width+44+34; });
  }
  if (ft) { const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : ''; c.font = fontOf({},22*S.cz/100); c.fillStyle = rgba(S.ink,.65); c.textAlign = 'center'; c.fillText(fit(c,[credit(),num].filter(Boolean).join('   '),w),W/2,H-o-ft/2-5); }
}
function playerRoom(c, H, n) {
  const {o,oy,flat,art,t1,t2,t3,sum,hh,bar,x,w} = geo(pages[0].foot), dk = dark(S.panel), T = deep(), soft = rgba(S.ink,.62), pale = mix(S.accent,S.panel,dk?.7:.78), k = c.getTransform().a, R = x+w; plain(c,H);
  c.save(); c.shadowColor = `rgba(90,40,70,${dk?.4:.13})`; c.shadowBlur = 38*k; c.shadowOffsetY = 12*k; c.fillStyle = S.panel; round(c,o,o,W-o*2,H-o*2,52); c.fill(); c.restore(); c.textBaseline = 'middle';
  if (art) { const y = oy+(hh-art)/2; c.save(); round(c,x,y,art,art,26); c.clip(); if (albumImg) { const q = Math.max(art/albumImg.width,art/albumImg.height); c.imageSmoothingQuality = 'high'; c.drawImage(albumImg,x+(art-albumImg.width*q)/2,y+(art-albumImg.height*q)/2,albumImg.width*q,albumImg.height*q); } else { c.fillStyle = pale; c.fillRect(x,y,art,art); c.fillStyle = rgba(S.panel,.6); c.beginPath(); c.arc(x+art/2,y+art/2,art*.34,0,7); c.fill(); note(c,x+art/2-24,y+art/2+24,1.35,S.accent,1); } c.restore(); }
  if (hh) {
    const X = x+(art?art+32:0), tw = R-X; let y = oy+(hh-sum)/2; c.textAlign = 'left';
    if (t1) { c.font = fontOf({b:1},flat?33:37); c.fillStyle = S.ink; c.fillText(fit(c,S.cap||'너에게 맞춘 박자',tw-64),X,y+t1/2-2); }
    if (t1 || t2) mark1(c,R-22,y+(t1?t1/2-2:t2/2),t1?48:36); y += t1;
    if (t2) { c.font = fontOf({},23); c.fillStyle = soft; c.fillText(fit(c,S.muArtist,tw-(t1?0:60)),X,y+t2/2-3); y += t2; }
    if (t3) { const p = played(), by = y+(flat?16:18), tm = flat?74:0; c.fillStyle = pale; round(c,X+tm,by-4.5,tw-tm*2,9,4.5); c.fill(); c.fillStyle = S.accent; if (p>.01) { round(c,X+tm,by-4.5,(tw-tm*2)*p,9,4.5); c.fill(); } const hx = X+tm+(tw-tm*2)*Math.max(.015,Math.min(.985,p)); c.fillStyle = S.panel; heart(c,hx,by,38); c.fillStyle = S.accent; heart(c,hx,by,27); c.font = fontOf({},19); c.fillStyle = soft; c.fillText(S.muNow,X,flat?by:by+28); c.textAlign = 'right'; c.fillText(S.muEnd,R,flat?by:by+28); }
    c.fillStyle = pale; c.fillRect(x,oy+hh+(flat?14:26),w,2.5);
  }
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '', cr = [credit(),num].filter(Boolean).join('   '), ctl = S.muCtrl&&!flat, y = H-o-bar/2-(ctl?4:6); c.font = fontOf({},22*S.cz/100); const cw = c.measureText(cr).width, mid = !cr || cw < w/2-150; // 표기가 길면 버튼을 오른쪽으로 비킴
  if (ctl) { const px = mid?W/2:R-104; skips(c,px-76,y,-1,1,mix(S.accent,S.panel,.35)); skips(c,px+76,y,1,1,mix(S.accent,S.panel,.35)); c.fillStyle = S.accent; c.beginPath(); c.arc(px,y,32,0,7); c.fill(); pauseBar(c,px,y,12,8,7.5,'#ffffff'); }
  c.fillStyle = soft; if (ctl) { c.textAlign = 'left'; c.fillText(fit(c,cr,mid?w/2-140:w-240),x,y+1); } else { c.textAlign = 'center'; c.fillText(fit(c,cr,w),W/2,y+1); }
}
function mp3Room(c, H, n) {
  const {o,flat,wh,sx,sy,sr,under,hd,ft,x,w} = geo(pages[0].foot), dk = dark(S.panel), T = deep(), soft = rgba(S.ink,.62), k = c.getTransform().a, body = dk?mix(S.accent,S.panel,.42):mix(S.accent,'#ffffff',.52), edge = mix(S.accent,body,.45), sb = H-o-under, sw = sr-sx; plain(c,H);
  c.save(); c.shadowColor = `rgba(90,40,70,${dk?.45:.18})`; c.shadowBlur = 40*k; c.shadowOffsetY = 14*k; c.fillStyle = body; round(c,o,o,W-o*2,H-o*2,70); c.fill(); c.restore(); c.strokeStyle = 'rgba(255,255,255,.62)'; c.lineWidth = 4; round(c,o+11,o+11,W-o*2-22,H-o*2-22,60); c.stroke();
  c.fillStyle = S.panel; round(c,sx,sy,sw,sb-sy,38); c.fill(); c.strokeStyle = edge; c.lineWidth = 4; c.stroke(); c.textBaseline = 'middle';
  if (hd) { const y = sy+hd/2+1, l = sx+36, r = sr-36; c.font = fontOf({b:1},22); let sl = 0; if (S.muState) { const t = fit(c,S.muState,sw*.24); sl = c.measureText(t).width+34; c.textAlign = 'left'; c.fillStyle = T; c.fillText(t,l+32,y); note(c,l+9,y+10,.62,S.accent); }
    c.strokeStyle = soft; c.lineWidth = 3; round(c,r-52,y-13,46,26,7); c.stroke(); c.fillStyle = S.accent; round(c,r-47,y-8,29,16,3); c.fill(); c.fillStyle = soft; c.fillRect(r-4,y-5,4,10);
    if (S.muTitle) { c.font = fontOf({b:1},25); c.fillStyle = S.ink; c.textAlign = 'center'; c.fillText(fit(c,S.cap||'너에게 맞춘 박자',sw-2*Math.max(sl,60)-110),(sx+sr)/2,y); }
    c.fillStyle = mix(S.accent,S.panel,.76); c.fillRect(sx+3,sy+hd,sw-6,2.5); }
  if (ft) { const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : ''; c.font = fontOf({},21*S.cz/100); c.fillStyle = soft; c.textAlign = 'center'; c.fillText(fit(c,[credit(),num].filter(Boolean).join('   '),w),(sx+sr)/2,sb-ft/2-6); }
  if (wh) { const r = flat?78:84, cx = flat?W-o-32-88:W/2, cy = flat?H/2:H-o-under/2-4, q = mix(S.accent,S.panel,.25); c.fillStyle = dk?mix(S.panel,'#ffffff',.1):'#ffffff'; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); c.strokeStyle = edge; c.lineWidth = 4; c.stroke(); c.fillStyle = body; c.beginPath(); c.arc(cx,cy,r*.41,0,7); c.fill(); mark1(c,cx,cy+1,r*.52); skips(c,cx-r*.71,cy,-1,.66,q); skips(c,cx+r*.71,cy,1,.66,q); pauseBar(c,cx,cy-r*.71,7,5,4.5,q); c.lineWidth = 4; c.beginPath(); for (const d of [-4,5]) { c.moveTo(cx-9,cy+r*.71+d); c.lineTo(cx+9,cy+r*.71+d); } c.stroke(); }
}
function reticle(c, x, y, r, col, a, tail = 1.16) {
  c.save(); c.translate(x,y); c.globalAlpha = a; c.strokeStyle = c.fillStyle = col; c.lineCap = 'butt'; const ln = Math.max(2,r*.016);
  c.lineWidth = ln; c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); c.globalAlpha = a*.62; c.beginPath(); c.arc(0,0,r*.42,0,7); c.stroke();
  for (let i=0;i<36;i++) if (i%9) { const big = i%3===0; c.save(); c.rotate(i*Math.PI/18); c.globalAlpha = a*(big?.85:.5); c.lineWidth = big?ln:ln*.65; c.beginPath(); c.moveTo(0,-r*.93); c.lineTo(0,-r*(big?.7:.8)); c.stroke(); c.restore(); }
  c.globalAlpha = a; c.beginPath(); for (let i=0;i<4;i++) { const t = i*Math.PI/2, u = Math.cos(t), v = Math.sin(t); c.moveTo(u*r*.2,v*r*.2); c.lineTo(u*r*tail,v*r*tail); } c.stroke(); c.beginPath(); c.arc(0,0,ln*1.5,0,7); c.fill(); c.restore();
}
function nightRoom(c, H, n) {
  const {f,flat,st,sub,ttl,y0,low,x,w,top} = geo(pages[0].foot), dk = dark(S.bg), A = dk?S.accent:deep(), pos = S.nvPos, soft = rgba(S.ink,.78), R = x+w, mono = q => `700 ${q}px ui-monospace,Menlo,"SF Mono",Consolas,"Liberation Mono","Apple SD Gothic Neo","Noto Sans CJK KR",monospace`;
  if (!bgImg) { let g; if (pos==='tr'||pos==='none') { g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,mix(S.bg,S.bg2,.72)); g.addColorStop(.48,S.bg); g.addColorStop(1,S.bg); } else { g = c.createRadialGradient(W/2,pos==='bc'?H:H*.42,0,W/2,pos==='bc'?H:H*.42,Math.max(W*.8,H*.62)); g.addColorStop(0,mix(S.bg,S.bg2,pos==='bc'?1:.7)); g.addColorStop(1,S.bg); } c.fillStyle = g; c.fillRect(0,0,W,H); }
  if (S.nvHill && !flat) { const b = H-Math.max(low,190)-10; c.fillStyle = rgba(S.accent,dk?.1:.2); c.beginPath(); c.moveTo(0,H); [[0,92],[132,8],[250,72],[394,-44],[554,62],[686,-10],[843,72],[964,10],[1080,62]].forEach(([a,q])=>c.lineTo(a,b+q)); c.lineTo(W,H); c.fill(); c.fillStyle = rgba(S.bg,.62); c.beginPath(); c.moveTo(0,b+168); c.bezierCurveTo(200,b+110,340,b+186,540,b+140); c.bezierCurveTo(740,b+94,900,b+122,W,b+172); c.lineTo(W,H); c.lineTo(0,H); c.fill(); }
  if (pos==='tr') { const r = flat?150:Math.max(150,Math.min(296,top-26-60)); // 제목이 없으면 위로 더 잘려서 글을 피함
    reticle(c,W-f-58,top-16-r,r,A,dk?.32:.3,1.04); }
  if (pos==='br') { const r = flat?46:78; reticle(c,W-f-(flat?60:120),H-f-(flat?52:112),r,A,.95); }
  if (pos==='bc' && !flat) reticle(c,W/2,H,168,A,.8);
  const fb = pos==='bc'&&!flat ? H-low : H-f, l = 54; c.strokeStyle = A; c.lineWidth = 5; c.lineCap = 'butt'; c.lineJoin = 'miter'; c.globalAlpha = .92;
  for (const [a,b,d,e] of [[f,f,1,1],[W-f,f,-1,1],[f,fb,1,-1],[W-f,fb,-1,-1]]) { c.beginPath(); c.moveTo(a+d*l,b); c.lineTo(a,b); c.lineTo(a,b+e*l); c.stroke(); } c.globalAlpha = 1;
  c.textBaseline = 'middle'; const line = y => { c.fillStyle = rgba(A,.42); c.fillRect(x,y,w,2); };
  if (st) { const y = f+(flat?40:56); c.font = mono(25); c.fillStyle = A; c.textAlign = 'left'; if (S.nvRec) { c.fillText(fit(c,S.nvRec,w*.6-30),x+30,y); c.fillStyle = '#ff7466'; c.beginPath(); c.arc(x+9,y,8.5,0,7); c.fill(); } c.fillStyle = A; c.textAlign = 'right'; c.fillText(fit(c,S.nvBat,w*.36),R,y); if (!flat) line(f+104); }
  c.textAlign = 'left'; if (sub) { c.font = fontOf({},24); c.fillStyle = A; c.fillText(fit(c,S.nvSub,w*.7),x,y0+30); } if (ttl) c.font = fontOf({b:1},flat?36:44), c.fillStyle = S.ink, c.fillText(fit(c,S.cap||'비 내리는 고지',w*(pos==='tr'?.72:1)),x,y0+sub+(flat?30:44));
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '', cr = [credit(),num].filter(Boolean).join('   '), q = 22*S.cz/100;
  if (pos==='br'&&!flat) { const y = H-f-(S.nvInfo?92:66); c.font = fontOf({},q); c.fillStyle = soft; c.fillText(fit(c,cr,w-250),x,y); if (S.nvInfo) { c.font = mono(21); c.fillStyle = A; c.fillText(fit(c,S.nvInfo,w-250),x,y+20+q*.7); } return; }
  const bc = pos==='bc'&&!flat, y = bc?H-62:H-f-(flat?34:18+22*Math.max(1,S.cz/100)), lx = bc?f+20:x, rx = bc?W-f-20:flat&&pos==='br'?R-120:R, half = bc?W/2-210-lx:0; if (!cr && !S.nvInfo) return; if (!bc && !flat) line(H-low+6);
  c.font = mono(22); const iw = S.nvInfo?Math.min(half||w*.45,c.measureText(S.nvInfo).width):0; c.textAlign = 'right'; c.fillStyle = A; c.fillText(fit(c,S.nvInfo,half||w*.45),rx,y); c.textAlign = 'left'; c.font = fontOf({},q); c.fillStyle = soft; c.fillText(fit(c,cr,half||rx-lx-iw-30),lx,y);
}
function mindRoom(c, H, n) {
  const {o,flat,sh,tx,by,low,x,w} = geo(pages[0].foot), nd = dark(S.bg), line = nd?'#ffffff':mix(S.accent,'#201a3a',.45), glow = nd?mix(S.accent,'#ffffff',.35):S.accent, foot = H-low;
  if (!bgImg) { const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,S.bg); g.addColorStop(.4,mix(S.bg,mix(S.accent,S.bg2,.3),.42)); g.addColorStop(.72,mix(S.bg,S.bg2,.68)); g.addColorStop(.92,S.bg2); c.fillStyle = g; c.fillRect(0,0,W,H); }
  c.save(); c.lineCap = 'round'; const at = o+tx+(flat?20:80); // 오로라: 옅은 선을 겹쳐 번지게
  for (const [dy,col] of [[0,mix(S.accent,'#5fe8d2',.6)],[95,S.accent]]) for (let i=12;i>0;i--) { c.strokeStyle = rgba(col,nd?.026:.02); c.lineWidth = i*15; c.beginPath(); c.moveTo(-120,at+dy); c.bezierCurveTo(W*.25,at+dy-150,W*.4,at+dy+150,W*.68,at+dy-20); c.bezierCurveTo(W*.82,at+dy-105,W*.95,at+dy-60,W+120,at+dy+20); c.stroke(); } c.restore();
  let q = 97; const rnd = () => (q = q*16807%2147483647)/2147483647; for (let i=0,N=Math.round(H*.17);i<N;i++) { const a = rnd()*W, b = rnd()*H, e = rnd(), v = rnd(); if (b < by && (flat ? a < W*.62 : Math.abs(a-W/2) < 235)) continue; // 제목과 별자리 자리는 비움
    c.fillStyle = rgba(line,(.25+e*.7)*(b>H*.7?.55:1)); c.beginPath(); c.arc(a,b,v<.06?3.2:v<.3?2:1.3,0,7); c.fill(); }
  const hill = mix(S.bg,S.bg2,.24), hy = foot+(flat?16:22); c.fillStyle = rgba(hill,.85); c.beginPath(); c.moveTo(0,hy+14); c.bezierCurveTo(W*.18,hy-34,W*.34,hy+32,W*.52,hy+4); c.bezierCurveTo(W*.7,hy-24,W*.86,hy-20,W,hy+20); c.lineTo(W,H); c.lineTo(0,H); c.fill();
  c.textBaseline = 'middle'; const title = S.cap||'고요해진 밤', wd = W-o*2-40; c.fillStyle = nd?'#ffffff':S.ink;
  if (flat) { const s0 = sh?sh+34:0; c.textAlign = 'left'; const hx = o+34+s0, my = o+(by-14-o)/2; if (S.mdSub) { c.font = fontOf({},22); c.globalAlpha = .85; c.fillText(fit(c,S.mdSub,wd-s0),hx,my-24); c.globalAlpha = 1; } c.font = fontOf({b:1},37); c.fillText(fit(c,title,wd-s0),hx,my+(S.mdSub?18:0)); if (sh) sky(c,S.mdShape,o+34+sh/2,my+2,sh*.42,line,glow); }
  else { c.textAlign = 'center'; if (S.mdSub) { c.font = fontOf({},23); c.globalAlpha = .85; c.fillText(fit(c,S.mdSub,wd),W/2,o+20); c.globalAlpha = 1; } c.font = fontOf({b:1},40); c.fillText(fit(c,title,wd),W/2,o+(S.mdSub?36:0)+30); if (sh) sky(c,S.mdShape,W/2,o+tx+20+sh/2,sh*.45,line,glow); }
  const bh = foot-by-2; c.save(); const k = c.getTransform().a; c.shadowColor = 'rgba(20,10,40,.28)'; c.shadowBlur = 30*k; c.shadowOffsetY = 8*k; c.fillStyle = S.panel; c.globalAlpha = .95; round(c,x-46,by,w+92,bh,34); c.fill(); c.restore(); c.strokeStyle = rgba(dark(S.panel)?'#ffffff':S.accent,.3); c.lineWidth = 2; round(c,x-46,by,w+92,bh,34); c.stroke();
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : '', y = H-(flat?24:30+12*S.cz/100); c.font = fontOf({},22*S.cz/100); c.fillStyle = dark(hill)?'#ffffff':S.ink; const cr = [credit(),num].filter(Boolean).join('   '); c.textAlign = 'center'; c.fillText(fit(c,cr,wd),W/2,y);
}
function pairRoom(c, H, n) {
  const {o,oy,flat,hh,row,bar} = geo(pages[0].foot), w = W-o*2, h = H-o-oy, k = c.getTransform().a, dk = dark(S.panel), rgb = i => parseInt(S.accent.slice(i,i+2),16), lum = rgb(1)*.3+rgb(3)*.59+rgb(5)*.11, A = lum>135 ? mix(S.accent,'#2a1a2a',Math.min(.6,(lum-60)/300)) : S.accent, soft = rgba(S.ink,.68), T = dk?mix(S.accent,'#ffffff',.45):A;
  c.textBaseline = 'middle'; if (!flat) { c.fillStyle = A; c.fillRect(W/2-64,0,128,oy+26); c.fillStyle = 'rgba(255,255,255,.13)'; c.fillRect(W/2-50,0,4,oy+20); c.fillRect(W/2+46,0,4,oy+20); }
  c.save(); c.shadowColor = `rgba(30,30,60,${dk?.45:.24})`; c.shadowBlur = 40*k; c.shadowOffsetY = 14*k; c.fillStyle = S.panel; round(c,o,oy,w,h,36); c.fill(); c.restore();
  c.save(); round(c,o,oy,w,h,36); c.clip(); c.fillStyle = A; c.fillRect(o,oy,w,hh); c.restore();
  if (!flat) { c.fillStyle = mix(S.bg,S.bg2,.3); round(c,W/2-66,oy+16,132,24,12); c.fill(); c.fillStyle = 'rgba(0,0,0,.2)'; round(c,W/2-66,oy+16,132,7,4); c.fill(); }
  const lx = o+44, rx = o+w-44; c.textAlign = 'left'; c.fillStyle = '#ffffff';
  if (flat) { c.font = fontOf({b:1},33); c.fillText(fit(c,S.cap||'페어 등록증',w*.6),lx,oy+hh/2+1); }
  else { if (S.prTop) { c.font = fontOf({},20); c.globalAlpha = .78; c.fillText(fit(c,S.prTop,w*.6),lx,oy+60); c.globalAlpha = 1; } c.font = fontOf({b:1},37); c.fillText(fit(c,S.cap||'페어 등록증',w*.6),lx,oy+(S.prTop?97:88)); }
  c.textAlign = 'right'; c.font = fontOf({},22); c.globalAlpha = .88; c.fillText(fit(c,S.prNo,w*.32),rx,oy+(flat?hh/2+1:100)); c.globalAlpha = 1;
  const pw = 112, ph = 138, on = S.prPhoto && !flat, cy = oy+hh+row/2, off = on?pw+22:0, cen = S.prMatch||S.prLabel, tw = w/2-44-off-(cen?96:16);
  [['1','센티넬',S.prG1,'A'],['2','가이드',S.prG2,'B']].forEach(([i,role,gr,q],j) => {
    const X = j?rx-off:lx+off; if (on) { const px = j?rx-pw:lx, py = cy-ph/2; c.save(); round(c,px,py,pw,ph,12); c.clip(); const im = av[i]; if (im) { c.imageSmoothingQuality = 'high'; c.drawImage(im,px+pw/2-ph/2,py,ph,ph); } else { c.fillStyle = mix(S.accent,S.panel,.82); c.fillRect(px,py,pw,ph); c.fillStyle = dk?'rgba(255,255,255,.5)':'#ffffff'; c.beginPath(); c.arc(px+pw/2,py+ph*.37,pw*.18,0,7); c.fill(); c.beginPath(); c.arc(px+pw/2,py+ph*.97,pw*.38,0,7); c.fill(); } c.restore(); c.strokeStyle = mix(S.accent,S.panel,.6); c.lineWidth = 2.5; round(c,px,py,pw,ph,12); c.stroke(); }
    c.textAlign = j?'right':'left'; const g = gr?34:0; c.font = fontOf({},21); c.fillStyle = soft; c.fillText(role,X,cy-20-g/2); c.font = fontOf({b:1},29); c.fillStyle = S.ink; c.fillText(fit(c,S['n'+i]||'이름',tw),X,cy+14-g/2); if (g) { c.font = fontOf({b:1},24); c.fillStyle = who(q); c.fillText(fit(c,gr,tw),X,cy+50-g/2); }
  });
  c.textAlign = 'center'; if (S.prLabel) { c.font = fontOf({},20); c.fillStyle = soft; c.fillText(fit(c,S.prLabel,170),W/2,cy-(S.prMatch?26:0)); } if (S.prMatch) { c.font = fontOf({b:1},44); c.fillStyle = T; c.fillText(fit(c,S.prMatch,176),W/2,cy+(S.prLabel?13:2)); }
  c.save(); c.setLineDash([11,8]); c.strokeStyle = mix(S.accent,S.panel,.62); c.lineWidth = 2.5; c.beginPath(); c.moveTo(o,oy+hh+row); c.lineTo(o+w,oy+hh+row); c.stroke(); c.restore();
  const by = H-o-bar/2-(flat?6:10); let left = lx+8; if (S.prCode && !flat) { let q = 53, x = left; c.fillStyle = S.ink; while (x < left+286) { q = q*16807%2147483647; const b = [2,2,3,5][q%4]; c.fillRect(x,by-28,b,56); x += b+[2,3,5][(q>>5)%3]; } left += 320; }
  const num = S.pageno && pages.length>1 ? `${n+1} / ${pages.length}` : ''; c.font = fontOf({},22*S.cz/100); c.fillStyle = soft; c.textAlign = 'right'; c.fillText(fit(c,[credit(),num].filter(Boolean).join('   '),rx-left),rx,by+1);
}
/* 신문: 제호, 기사 제목, 사진, 1단 또는 2단 */
const NF = '"Playfair Display","Noto Serif KR","Apple SD Gothic Neo",serif';
let newsImg = null, newsGray = null, grain = null;
function setNews(im) { newsImg = im; newsGray = null; if (!im) return; try { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im,0,0); const d = x.getImageData(0,0,c.width,c.height), a = d.data; for (let i=0;i<a.length;i+=4) { const v = Math.max(0,Math.min(255,((a[i]*.3+a[i+1]*.59+a[i+2]*.11)-128)*1.12+132)); a[i] = a[i+1] = a[i+2] = v; } x.putImageData(d,0,0); newsGray = c; } catch {} }
function newsLayout(auto, fixed) {
  const {x,w} = geo(), z = S.size, two = S.npCols==='2', gap = 44, cw = two?(w-gap)/2:w, lh = z*S.lh, cs = Math.max(1,S.cz/100), foot = credit() || S.pageno ? 60+34*cs : 36, small = !auto && fixed<800, end = (auto?7000:fixed)-foot-(small?14:30), top0 = small?26:44, bar = S.npIssue||S.npNo ? 46 : 0;
  mc.font = `700 100px ${NF}`; const nw = S.npName ? mc.measureText(S.npName).width : 0, ns = nw ? Math.min(w/nw*100,small?88:170) : 0, y1 = top0+bar+(ns?ns*1.06+42:0), y2 = top0+58; // 첫 장과 이어지는 장의 본문 시작
  const img = S.npPhoto && newsImg, side = img && two, title = S.title||S.cap||'오늘의 문장', hz = z*(side?1.4:1.75)*S.tz/100, bz = z*.74*S.az/100, by = [S.sub,S.author].filter(Boolean).join(' · ');
  const HL = wrapText(title,side?cw:w,hz,{b:1}), BL = by ? wrapText(by,side?cw:w,bz,{b:1}) : [], hh = HL.length*hz*1.4+(BL.length?BL.length*bz*1.6+z*.2:0)+z*.5;
  const full = end-y2, fl = flow(cw,Math.max(z*3,Math.min(full,end-y1-hh-60))), its = [...fl.top,...fl,...fl.bot], ps = []; let k = 0;
  const fill = (i,boxes) => { const out = []; for (const b of boxes) { let y = b.y; while (i < its.length) { const it = its[i]; if (it.gap && y===b.y) { i++; continue; } if (y+it.h > b.end+.5 && !(y===b.y && b.end-b.y > full-2)) break; if (it.draw) out.push({it,x:b.x,y}); y += it.h; i++; } } while (i < its.length && its[i].gap) i++; return {i,out,low:out.reduce((a,q)=>Math.max(a,q.y+q.it.h),0)}; };
  const cols = (y,e) => two ? [{x,y,end:e},{x:x+cw+gap,y,end:e}] : [{x,y,end:e}];
  // 남은 글이 다 들어가면 두 단의 길이를 비슷하게 맞춤
  const even = (i,y,e) => { let r = fill(i,cols(y,e)); if (two && r.i >= its.length && its.slice(i).filter(q=>q.draw).length > 3) for (let q = y+lh; q < e; q += 8) { const t = fill(i,cols(y,q)); if (t.i >= its.length) { r = t; break; } } return r; };
  const page = first => {
    const p = {items:[],h:0,avail:0,foot:0,first,rules:[],place:[],np:{x,w,top0,bar,ns,y1,foot}}; let y = first?y1+26:y2+22;
    if (first) {
      p.head = {HL,BL,hz,bz,x,y,w:side?cw:w,mid:!side};
      if (side) {
        let ph = Math.min(end-y,Math.max(cw*(small?.7:1.3),hh+lh*2)); if (!auto) ph = Math.min(end-y,Math.max(hh+lh*2,Math.min(ph,(end-y)*.56))); if (end-y-ph-56 < lh*3) ph = end-y;
        p.photo = {x:x+cw+gap,y:y+4,w:cw,h:ph-4}; const a = fill(k,[{x,y:y+hh,end:y+ph}]); k = a.i; p.place.push(...a.out); let low = y+ph;
        if (k < its.length && end-low-56 >= lh) { p.rules.push(low+28); const b = even(k,low+56,end); k = b.i; p.place.push(...b.out); low = Math.max(low,b.low); } p.low = low; return p;
      }
      y += hh; if (img) { const h = Math.min(w*.56,(end-y)*.55); p.photo = {x,y,w,h}; y += h+30; } else { p.rules.push(y+4); y += 34; }
    }
    const b = even(k,y,end); if (b.i===k && k < its.length && !first) b.i++; k = b.i; p.place.push(...b.out); p.low = Math.max(y,b.low); return p;
  };
  do ps.push(page(!ps.length)); while (k < its.length && ps.length < 60);
  ps.forEach(p => { p.H = auto ? Math.max(420,Math.ceil(p.low+30+foot)) : fixed; }); return ps;
}
function newsRoom(c, H, n) {
  const p = pages[n], {x,w,top0,bar,ns,y1,foot} = p.np, ink = S.ink, line = mix(ink,S.panel,.52), dk = dark(S.panel), rule = (y,h=3) => { c.fillStyle = line; c.fillRect(x,y,w,h); };
  c.fillStyle = S.panel; c.fillRect(0,0,W,H);
  if (!grain) { // 종이 결: 옅은 얼룩을 여러 크기로 겹침
    grain = document.createElement('canvas'); grain.width = grain.height = 540; const g = grain.getContext('2d'); let q = 7; const rnd = () => (q = q*16807%2147483647)/2147483647; g.imageSmoothingQuality = 'high';
    for (const [m,a] of [[14,.5],[34,.45],[90,.35],[270,.22]]) { const t = document.createElement('canvas'); t.width = t.height = m; const u = t.getContext('2d'), d = u.createImageData(m,m); for (let i=0;i<d.data.length;i+=4) { d.data[i] = 90; d.data[i+1] = 84; d.data[i+2] = 74; d.data[i+3] = rnd()*255*a*.32; } u.putImageData(d,0,0); g.drawImage(t,0,0,540,540); }
  }
  c.save(); c.globalAlpha = dk?.16:.3; for (let j=0;j*1080<H;j++) { c.save(); if (j%2) { c.translate(0,(j+1)*1080); c.scale(1,-1); c.drawImage(grain,0,0,1080,1080); } else c.drawImage(grain,0,j*1080,1080,1080); c.restore(); } c.restore();
  c.textBaseline = 'middle';
  const sides = (y,q) => { c.font = `700 ${q}px ${NF}`; c.fillStyle = ink; c.textAlign = 'left'; c.fillText(fit(c,S.npIssue,w*.46),x+2,y); c.textAlign = 'right'; c.fillText(fit(c,S.npNo,w*.46),x+w-2,y); };
  if (p.first) {
    if (bar) { rule(top0); sides(top0+25,24); rule(top0+46); }
    if (ns) { c.font = `700 ${ns}px ${NF}`; c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(S.npName,W/2,top0+bar+20+ns*.9); c.textBaseline = 'middle'; }
    rule(y1);
    const h = p.head, al = h.mid?'center':'left'; let y = h.y; for (const L of h.HL) { drawLine(c,L,h.x,y,h.w,h.hz,h.hz*1.4,ink,al); y += h.hz*1.4; } y += S.size*.2; for (const L of h.BL) { drawLine(c,L,h.x,y,h.w,h.bz,h.bz*1.6,rgba(ink,.8),al); y += h.bz*1.6; }
  } else { rule(top0); sides(top0+29,20); c.font = `700 28px ${NF}`; c.textAlign = 'center'; c.fillText(fit(c,S.npName,w*.42),W/2,top0+30); rule(top0+56); }
  if (p.photo) { const f = p.photo, im = S.npGray&&newsGray||newsImg, q = Math.max(f.w/im.width,f.h/im.height), sw = f.w/q, sh = f.h/q; c.imageSmoothingQuality = 'high'; c.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,f.x,f.y,f.w,f.h); c.strokeStyle = rgba(ink,.35); c.lineWidth = 1.5; c.strokeRect(f.x,f.y,f.w,f.h); }
  p.rules.forEach(y=>rule(y));
  const num = S.pageno ? `${n+1}면` : '', q = 22*S.cz/100, y = H-foot/2-6; if (!credit() && !num) return;
  rule(H-foot,2.5); c.font = fontOf({},q); c.fillStyle = rgba(ink,.68); c.textAlign = 'right'; c.fillText(num,x+w,y); c.textAlign = 'left'; c.fillText(fit(c,credit(),w-c.measureText(num).width-30),x,y);
}
function layout() {
  const foot = !!(credit() || (S.pageno && S.ratio!=='auto')), G = geo(foot), w = G.w, z = S.size, auto = S.ratio==='auto';
  const fixed = auto ? 0 : (([a,b]) => Math.round(W*b/a))(S.ratio.split(':').map(Number));
  if (S.skin==='news') return newsLayout(auto,fixed);
  const head = [], ruled = hasRule(), RL = z*S.lh, doc = isDoc(S.skin), tz = z*(ruled?1.4:doc?1.45:1.6)*S.tz/100, th = ruled?Math.ceil(tz*1.15/RL)*RL:tz*1.375, sz = z*.8*S.az/100, sh = ruled?Math.ceil(sz*1.15/RL)*RL:sz*1.625;
  if (S.skin==='post' && S.ltTo.trim()) { const q = z*1.25, qh = ruled?RL:q*1.5; wrapText(S.ltTo,w,q,{b:1}).forEach(L=>head.push({h:qh,draw:(c,X,y)=>drawLine(c,L,X,y,w,q,qh,S.ink,'left')})); if (S.title||S.author) head.push({h:ruled?RL:z*.5,gap:1}); }
  if (S.title) wrapText(S.title,w,tz,{b:1}).forEach(L=>head.push({h:th,draw:(c,X,y)=>drawLine(c,L,X,y,w,tz,th,S.ink,S.align==='center'?'center':'left')}));
  if (S.author) wrapText(S.author,w,sz).forEach(L=>head.push({h:sh,draw:(c,X,y)=>drawLine(c,L,X,y,w,sz,sh,rgba(S.ink,.7),S.align==='center'?'center':'left')}));
  if (head.length) head.push({h:ruled?RL:z*(doc?.8:1.3),gap:1,keep:1});
  const avail = Math.max(z*3,(auto?7000:fixed)-G.top-G.bot);
  const fl = flow(w,avail), list = [...fl.top,...head,...fl,...fl.bot], ps = []; let cur = [], h = 0;
  for (const it of list) {
    if (h+it.h > avail+.5 && cur.length) { if (it.gap) continue; while (cur.length && cur[cur.length-1].gap) h -= cur.pop().h; ps.push({items:cur,h}); cur = []; h = 0; }
    if (it.gap && !cur.length) continue;
    cur.push(it); h += it.h;
  }
  if (cur.length || !ps.length) ps.push({items:cur,h});
  { const p = ps[ps.length-1], i = p.items.findIndex(q=>q.pin); if (i>=0 && !auto && S.valign!=='center' && p.h < avail) { p.items.splice(i,0,{h:avail-p.h}); p.h = avail; } } // 맨 아래 사진은 마지막 장 바닥에 붙임
  ps.forEach(p => { p.H = auto ? Math.max(420,Math.ceil(p.h+G.top+G.bot)) : fixed; p.foot = foot; p.avail = p.H-G.top-G.bot; });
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
  const p = pages[i], c = cv.getContext('2d'), H = p.H, G = geo(p.foot), skin = S.skin!=='none', M = skin?G.o+14:S.margin;
  cv.width = Math.round(W*scale); cv.height = Math.round(H*scale); c.setTransform(scale,0,0,scale,0,0);
  c.fillStyle = S.bg; if (S.grad) { const g = c.createLinearGradient(0,0,W,H); g.addColorStop(0,S.bg); g.addColorStop(1,S.bg2); c.fillStyle = g; } c.fillRect(0,0,W,H);
  const im = photo();
  if (im) {
    const r = Math.max(W/im.width,H/im.height), iw = im.width*r, ih = im.height*r;
    c.imageSmoothingQuality = 'high'; c.drawImage(im,(W-iw)*S.pos/100,(H-ih)*S.pos/100,iw,ih);
    c.fillStyle = rgba(S.bg,S.dim/100); c.fillRect(0,0,W,H);
  }
  if (S.pattern!=='none') {
    c.fillStyle = S.grad ? `rgba(255,255,255,${dark(S.bg)?.12:.6})` : rgba(S.accent,.22); const g = S.grad?24:45;
    if (S.pattern==='check') { const q = 48; c.fillStyle = S.grad ? `rgba(255,255,255,${dark(S.bg)?.06:.42})` : rgba(S.accent,skin?.16:.07); for (let y=0;y<H;y+=q*2) c.fillRect(0,y,W,q); for (let x=0;x<W;x+=q*2) c.fillRect(x,0,q,H); }
    else if (S.pattern==='dots') for (let y=g/2;y<H;y+=g) for (let x=g/2;x<W;x+=g) { c.beginPath(); c.arc(x,y,S.grad?1.7:2.6,0,7); c.fill(); }
    else { for (let y=g;y<H;y+=g) c.fillRect(0,y,W,1.5); if (S.pattern==='grid') for (let x=g;x<W;x+=g) c.fillRect(x,0,1.5,H); }
  }
  if (skin) room(c,H,i); else {
  const f = Math.max(18,M*.42); c.strokeStyle = S.accent; c.lineWidth = 2;
  if (S.frame==='line'||S.frame==='double') c.strokeRect(f,f,W-f*2,H-f*2);
  if (S.frame==='double') c.strokeRect(f+10,f+10,W-f*2-20,H-f*2-20);
  if (S.frame==='corner') { c.lineWidth = 3; for (const [x,y,a,b] of [[f,f,1,1],[W-f,f,-1,1],[f,H-f,1,-1],[W-f,H-f,-1,-1]]) { c.beginPath(); c.moveTo(x+a*48,y); c.lineTo(x,y); c.lineTo(x,y+b*48); c.stroke(); } }
  }
  c.save(); if (S.skin==='post') tilt(c,H,G);
  let y = G.top + (S.valign==='center' ? Math.max(0,(p.avail-p.h)/2) : 0);
  if (hasRule()) { const L = S.size*S.lh, end = H-G.low-G.bar-6; let q = y; while (q-L > G.top-1) q -= L; c.fillStyle = rgba(S.accent,.24); for (q += L; q < end; q += L) c.fillRect(G.x,Math.round(q-S.size*.12),G.w,1.5); }
  if (p.place) for (const q of p.place) q.it.draw(c,q.x,q.y);
  for (const it of p.items) { it.draw && it.draw(c,G.x,y); y += it.h; }
  c.restore();
  if (p.foot && !isPM() && S.skin!=='hud' && S.skin!=='home') {
    const q = (skin?22:Math.max(22,S.size*.62))*S.cz/100, fy = skin?H-G.low/2+q*.3:H-M; c.font = fontOf({},q); c.fillStyle = rgba(S.ink,.65); c.textBaseline = 'alphabetic';
    const num = S.pageno && pages.length>1;
    if (skin && S.pattern==='check') { // 체크무늬 위에서도 표기가 잘 읽히게 바탕을 깔아 줌
      const back = (t,x,al) => { if (!t) return; const tw = c.measureText(t).width+q*1.3; c.save(); c.fillStyle = rgba(S.panel,.86); round(c,al==='left'?x-q*.65:al==='right'?x-tw+q*.65:x-tw/2,fy-q*1.12,tw,q*1.6,q*.8); c.fill(); c.restore(); }, cr = fit(c,credit(),W-M*2-(num?160*Math.max(1,S.cz/100):0));
      back(cr,num?M:S.align==='center'?W/2:W-M,num?'left':S.align==='center'?'center':'right'); if (num) back(`${i+1} / ${pages.length}`,cr?W-M:W/2,cr?'right':'center');
    } 
    if (credit()) { c.textAlign = num?'left':S.align==='center'?'center':'right'; c.fillText(fit(c,credit(),W-M*2-(num?160*Math.max(1,S.cz/100):0)),num?M:S.align==='center'?W/2:W-M,fy); }
    if (num) { c.textAlign = credit()?'right':'center'; c.fillText(`${i+1} / ${pages.length}`,credit()?W-M:W/2,fy); }
  }
}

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
  const t = S.text+S.title+S.author+credit()+S.n1+S.n2+S.room+S.cap+S.sub+S.hmName+S.hmLine+S.hmMood+S.hmToday+S.hmTotal+S.hmSong+S.hmBoard+S.hmTabs+'TODAY TOTAL No. 기분 │'+S.ltTo+S.ltCap1+S.ltCap2+S.clText+S.qsMark+S.qsText+S.qsState+S.qsLabel+S.qsR1+S.qsR2+S.qsBtn+S.muArtist+S.muNow+S.muEnd+S.muState+'너에게 맞춘 박자'+S.nvRec+S.nvBat+S.nvSub+S.nvInfo+'비 내리는 고지'+S.prTop+S.prNo+S.prG1+S.prG2+S.prLabel+S.prMatch+S.mdSub+'센티넬가이드이름페어등록증고요해진밤'+S.hTag+S.hLoc+S.hRec+'작전 기록'+'오늘의 문장메모'+S.emoji+S.status+S.ph+'메시지 보내기…0123456789/ 가';
  try { await Promise.race([Promise.all([400,700].map(w=>document.fonts.load(`${w} 40px "${S.font}"`,t))),new Promise(r=>setTimeout(r,6000))]); } catch {}
  if (S.skin==='post' && !pencil.complete) try { await Promise.race([pencil.decode(),new Promise(r=>setTimeout(r,6000))]); } catch {}
  if (S.skin==='news') try { const n = S.npName+S.npIssue+S.npNo+'0'; await Promise.race([Promise.all(['Playfair Display','Noto Serif KR'].map(f=>document.fonts.load(`700 40px "${f}"`,n))),new Promise(r=>setTimeout(r,6000))]); } catch {}
}
let raf = 0, tick = 0, saveT = 0;
function render() {
  cancelAnimationFrame(raf); raf = requestAnimationFrame(async () => {
  presets = ((await db('readonly',s=>s.getAll(IDBKeyRange.bound('p:','p:\uffff')))) || []).sort((a,b)=>a.at-b.at);
  const olds = load(SKEY,[]); // 예전 '내 스타일'을 프리셋으로 옮김
  if (olds.length) { let ok = true; for (const [n,o] of olds.entries()) { const p = {...clean(o),id:'old'+n,at:n}; if (presets.some(q=>q.id===p.id)) continue; if (await putP(p)) presets.push(p); else ok = false; } if (ok) try { localStorage.removeItem(SKEY); } catch {} }
  presetList();
    pages = layout(); preview();
    $('#count').textContent = `${chars(S.text.replace(/\n|\[사진\d+\]|\[\/?[ABab]\]|\|\|/g,'')).length.toLocaleString()}자`;
    const id = ++tick; await fontsReady(); if (id===tick) { pages = layout(); preview(); }
  });
  clearTimeout(saveT); saveT = setTimeout(flush,300);
}
function flush() { clearTimeout(saveT); store(KEY,S); }
addEventListener('pagehide',flush); document.addEventListener('visibilitychange',()=>{ if (document.hidden) flush(); });
document.addEventListener('click',e=>{ if (e.target.type==='file') flush(); },true); // 사진을 고르는 동안 페이지가 새로 열려도 남게

/* ---------- 조작 ---------- */
function sync() {
  $$('[data-k]').forEach(e => { const v = S[e.dataset.k]; if (e.type==='checkbox') e.checked = v; else if (e.value !== String(v)) e.value = v; const o = e.parentElement.querySelector('output'); if (o) o.textContent = UNIT[e.dataset.k](v); });
  syncPic(); $$('[data-seg]').forEach(g => [...g.children].forEach(b => b.setAttribute('aria-pressed',b.dataset.v===S[g.dataset.seg])));
  $$('#fonts button').forEach(b => b.setAttribute('aria-pressed',b.dataset.f===S.font));
  $('#avDel1').hidden = !av[1]; $('#avDel2').hidden = !av[2]; $$('[data-skin]').forEach(e=>e.hidden=S.skin==='none'); $$('[data-plain]').forEach(e=>e.hidden=S.skin!=='none');
  const lab = (k,v) => { const b = $(`[data-seg=${k}] [data-v="${v}"]`); return b?b.textContent:''; }, put = (i,t) => { $('#'+i).textContent = t; };
  $('#dotA').style.background = S.cA; $('#dotB').style.background = S.cB;
  put('vTitle',[S.title,S.author,credit()].filter(Boolean).join(' · ')); put('vFont',`${(FONTS.find(f=>f[0]===S.font)||['','내 폰트'])[1]} · ${S.size}`); put('vLay',`${lab('ratio',S.ratio)} · ${lab('align',S.align)}`);
  put('vCen',lab('cen',S.cen)); $('#cenRange').hidden = S.cen==='bar'; put('vSkin',lab('skin',S.skin)); put('vName',[S.n1,S.n2].filter(Boolean).join(', ')); put('vBg',bgImg?'내 사진':lab('pattern',S.pattern));
  const th = S.skin==='none' ? THEMES.find(t=>t[1]===S.bg&&t[2]===S.ink) : PALS.find(t=>t[1]===S.bg&&t[5]===S.accent); put('vCol',th?th[0]:'직접 고른 색'); $$('[data-chat]').forEach(e=>e.hidden=!isChat(S.skin)); $$('[data-doc]').forEach(e=>e.hidden=!isDoc(S.skin)); $$('[data-memo]').forEach(e=>e.hidden=S.skin!=='memo'&&S.skin!=='letter'&&S.skin!=='post'); const hud = S.skin==='hud', news = S.skin==='news'; const pm = isPM(); $('#docText').hidden = !isDoc(S.skin)||news||pm; $$('[data-pair]').forEach(e=>e.hidden=S.skin!=='pair'); $$('[data-mind]').forEach(e=>e.hidden=S.skin!=='mind'); $$('[data-night]').forEach(e=>e.hidden=S.skin!=='night'); $$('[data-mu]').forEach(e=>e.hidden=e.dataset.mu?S.skin!==e.dataset.mu:!isMu()); $('#albumDel').hidden = !albumImg; $$('[data-post]').forEach(e=>e.hidden=S.skin!=='post'); for (const k of [1,2]) { $('#polRow'+k).hidden = +S.ltPics<k; $('#polDel'+k).hidden = !pola[k]; } $$('[data-claw]').forEach(e=>e.hidden=S.skin!=='claw'); $$('[data-quest]').forEach(e=>e.hidden=S.skin!=='quest'); $$('[data-news]').forEach(e=>e.hidden=!news); $('#newsDel').hidden = !news||!newsImg; $('#peekBox').hidden = !isDoc(S.skin)||S.skin==='letter'||hud||news||pm||S.skin==='home'; $$('[data-home]').forEach(e=>e.hidden=S.skin!=='home'); $$('[data-av]').forEach(e=>e.hidden=S.skin!=='home'&&S.skin!=='pair'&&!isChat(S.skin)); $('#iconField').hidden = S.skin==='none'||hud||news||(pm&&!isMu()&&S.skin!=='claw'); $$('[data-hud]').forEach(e=>e.hidden=!hud); $('#hColors').hidden = !hud&&S.skin!=='night'; $$('[data-bub]').forEach(e=>e.hidden=!hud&&!news&&!pm&&S.skin!=='home'&&!isChat(S.skin)); $$('#pals [data-tac="1"]').forEach(e=>e.style.order=hud||S.skin==='night'?-1:0);
  $('#emojiBox').hidden = S.icon!=='emoji'; $('#iconBox').hidden = S.icon!=='img';
  for (const [k,on] of [['av1',av[1]],['av2',av[2]],['news',newsImg],['album',albumImg],['pol1',pola[1]],['pol2',pola[2]],['icon',iconImg],['bg',bgImg]]) $(`[data-crop=${k}]`).hidden = !on;
  $('#photoOpts').hidden = $('#bgDel').hidden = !bgImg;
}
const set = o => { Object.assign(S,o); sync(); render(); };
const setPic = (n,o) => { const q = {...picO(n),...o}; for (const k in q) if (q[k]===undefined) delete q[k]; set({po:{...S.po,[n]:q}}); };
const forAllPics = k => { const po = {}; for (const n in S.po) { po[n] = {...S.po[n]}; delete po[n][k]; } S.po = po; }; // 모든 사진 설정을 바꾸면 따로 정한 값은 비움
function syncPic() {
  const ns = Object.keys(pics), n = picSel in pics ? picSel : picSel = ns[0]||''; $('#picEdit').hidden = !n; if (!n) return; const o = picO(n), al = o.al||'c';
  $('#peName').textContent = `사진${n} 조절`; $$('#thumbs .im').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));
  const v = {v:o.v||'mid',al,fit:o.fit||'crop',w:o.w||S.pw,ht:o.ht||100,z:o.z||100,px:o.px??50,py:o.py??50};
  $$('[data-ps]').forEach(g=>[...g.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v[g.dataset.ps])));
  $$('[data-pr]').forEach(e=>{ e.value = v[e.dataset.pr]; e.nextElementSibling.textContent = v[e.dataset.pr]+'%'; });
  $('#peSide').checked = o.side!==false; $('#peSideL').hidden = al==='c' || o.v==='bottom';
  const move = v.z!==100 || (v.fit==='crop' && (v.ht!==100 || S.pshape!=='orig')); $$('[data-move]').forEach(e=>e.hidden=!move);
  $('#peMiss').hidden = S.text.includes(`[사진${n}]`);
}
document.addEventListener('input', e => { const k = e.target.dataset.k; if (k==='pw') forAllPics('w'); if (k) set({[k]:e.target.type==='checkbox'?e.target.checked:e.target.type==='range'?+e.target.value:e.target.value}); });
$$('[data-seg]:not(#skins)').forEach(g => g.onclick = e => { if (e.target.dataset.v) { page = 0; if (g.dataset.seg==='pshape') forAllPics('ht'); set({[g.dataset.seg]:e.target.dataset.v}); } });
$$('[data-ps]').forEach(g => g.onclick = e => { const k = g.dataset.ps, v = e.target.dataset.v; if (!v) return; const o = picO(picSel);
  if (k==='v') setPic(picSel,{v:v==='mid'?undefined:v});
  else if (k==='al') setPic(picSel,{al:v==='c'?undefined:v,...(v!=='c' && (o.w||S.pw)>60 ? {w:45,auto:1} : v==='c' && o.auto ? {w:undefined,auto:undefined} : {})}); // 옆에 글이 들어갈 만큼 줄이고, 가운데로 돌리면 되돌림
  else setPic(picSel,{fit:v==='crop'?undefined:v}); });
$$('[data-pr]').forEach(e => e.oninput = () => setPic(picSel,{[e.dataset.pr]:+e.value,...(e.dataset.pr==='w'?{auto:undefined}:{})}));
$('#peSide').onchange = e => setPic(picSel,{side:e.target.checked?undefined:false});
$('#peReset').onclick = () => { const old = S.po, po = {...old}; delete po[picSel]; set({po}); toast('처음 모습으로 돌렸어요',()=>set({po:old})); };
$('#peIns').onclick = () => insertPic(`[사진${picSel}]`);
$$('[data-tab]').forEach(b => b.onclick = () => { $$('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b)); $$('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==b.dataset.tab); $('.body').scrollTop = 0; });
$('#prev').onclick = () => { page--; preview(); }; $('#next').onclick = () => { page++; preview(); };

const ta = $('#text');
let typingT; // 누르는 도중 화면이 움직여 버튼이 빗나가지 않게, 조금 늦게 되돌림
ta.onfocus = () => { clearTimeout(typingT); document.body.classList.add('typing'); }; ta.onblur = () => { typingT = setTimeout(()=>document.body.classList.remove('typing'),300); };
new ResizeObserver(() => pages.length && preview()).observe($('.stage'));
function edit(a,b,s,sa,sb) { ta.value = ta.value.slice(0,a)+s+ta.value.slice(b); ta.setSelectionRange(sa,sb); set({text:ta.value}); }
$('#tools').onpointerdown = e => e.preventDefault(); // 선택 영역 유지
$('#tools').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; ta.focus();
  const {selectionStart:a,selectionEnd:z,value:v} = ta, k = b.dataset.wrap;
  if (k) mark(k,k);
  else if (b.dataset.line==='---') { const r = '\n---\n'; edit(z,z,r,z+r.length,z+r.length); }
  else prefix(b.dataset.line);
};
// 고른 글에 표시를 붙이고, 이미 있으면 뗌. 줄 앞의 말풍선, 소제목, 인용 표시는 밖에 둠
const HEAD = /^\s*(?:\[[12-]\]\s*|#{1,2}\s+|>\s*)?/, LAY = /^(?:\*\*|\*|__|~~|==|\|\||\[[AB]\])/i, LAYE = /(?:\*\*|\*|__|~~|==|\|\||\[\/[AB]\])$/i;
function mark(o, c) {
  let {selectionStart:a,selectionEnd:z,value:v} = ta; const who = o[0]==='[';
  if (a===z) { const r = o+c; return edit(a,z,r,a+o.length,a+o.length); }
  const run = (t,ch) => { let n = 0; while (t[t.length-1-n]===ch) n++; return n; }, l = v.slice(0,a), rt = v.slice(z);
  if (l.endsWith(o) && rt.startsWith(c) && (o!=='*' || run(l,'*')!==2)) return edit(a-o.length,z+c.length,v.slice(a,z),a-o.length,z-o.length);
  const peel = b => { const L = [], R = []; let m; while (m = LAY.exec(b)) { L.push(m[0]); b = b.slice(m[0].length); } while (m = LAYE.exec(b)) { R.unshift(m[0]); b = b.slice(0,-m[0].length); } return {L,R,b}; };
  const lines = v.slice(a,z).split('\n').map(x => { const h = HEAD.exec(x)[0], e = /\s*$/.exec(x.slice(h.length))[0]; return {h,e,...peel(x.slice(h.length,x.length-e.length))}; });
  const real = lines.filter(q=>q.b), has = q => q.L.includes(o) && (q.R.includes(c)||who), off = real.length && real.every(has);
  const t = lines.map(q => {
    if (!q.b) return q.h+q.L.join('')+q.R.join('')+q.e;
    if (who) { q.L = q.L.filter(x=>x[0]!=='['); q.R = q.R.filter(x=>x[0]!=='['); q.b = q.b.replace(/\[\/?[AB]\]/gi,'').trim(); }
    else if (has(q)) { q.L.splice(q.L.indexOf(o),1); q.R.splice(q.R.lastIndexOf(c),1); }
    const w = off ? [q.L.join(''),q.R.join('')] : [o+q.L.join(''),q.R.join('')+c];
    return q.h+w[0]+q.b+w[1]+q.e;
  }).join('\n');
  edit(a,z,t,a,a+t.length);
}
function prefix(p) { const {selectionStart:a,value:v} = ta, s = v.lastIndexOf('\n',a-1)+1, old = /^(\[[12d-]\] ?|\[[AB]\] ?(?!.*\[\/)|#{1,2} |> ?)/.exec(v.slice(s)), n = old?old[0].length:0, add = old&&old[0]===p?'':p, c = Math.max(s,a-n)+add.length; edit(s,s+n,add,c,c); }
$$('[data-bubble]').forEach(b => b.onclick = () => prefix(b.dataset.bubble));
const pal = ([,bg,bg2,panel,ink,accent,b1,t1,hA,hB]) => ({bg,bg2,panel,ink,accent,b1,t1,b2:hA?mix(accent,panel,.5):accent,t2:'#ffffff',grad:true,...(hA?{hA,hB}:{})});
$('#pals').append(...PALS.map(p => { const b = document.createElement('button'); b.textContent = p[0]; b.style.cssText = `background:linear-gradient(135deg,${p[1]},${p[2]});color:${p[4]};border-bottom:5px solid ${p[5]}`; b.dataset.tac = p[8]?1:''; b.onclick = () => set(pal(p)); return b; }));
$('#skins').onclick = e => { const v = e.target.dataset.v; if (!v) return; const was = S.skin; page = 0;
  if (v===was) return;
  // 디자인만 바꿈. 글꼴, 크기, 간격, 배치와 직접 고른 색은 절대 건드리지 않음
  const o = {skin:v};
  if (v!=='none' && ['bg','ink','accent'].every(k=>S[k]===DEF[k])) Object.assign(o,pal(PALS.find(q=>q[0]===(v==='post'?'편지 분홍':isPlay(v)?'오락실 분홍':isMu(v)?'뮤직 분홍':v==='night'?'투시경 초록':v==='pair'?'센터 남색':v==='mind'?'고요한 밤':v==='news'?'신문지':v==='hud'?'전술 청록':v==='letter'?'편지지':v==='retro'?'회색 창':'분홍'))),S.pattern==='none'?{pattern:'dots'}:{});
  if (v==='news' && !S.newsSeen) { o.newsSeen = true; o.npCols = S.size<=26?'2':'1'; if (!S.sub) { const d = new Date(); o.sub = `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`; } }
  if (v==='letter' && !S.letterSeen) { o.letterSeen = true; if (['none','dots'].includes(S.pattern)) o.pattern = 'check'; }
  if (v==='home' && !S.homeSeen) { o.homeSeen = true; if (!S.sub) { const d = new Date(); o.sub = `${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()} ${'일월화수목금토'[d.getDay()]}`; } }
  if (v==='memo' && !S.memoSeen) { o.memoSeen = true; if (!S.sub) { const d = new Date(); o.sub = `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`; } }
  if (v!=='none' && [SAMPLE,CHAT,DOC,HUDT,HOMET,NEWST,SGT,NVT,MUT,CLT,LTT].includes(S.text)) o.text = v==='post'?LTT:isPlay(v)?CLT:isMu(v)?MUT:v==='night'?NVT:v==='pair'||v==='mind'?SGT:v==='news'?NEWST:v==='hud'?HUDT:v==='home'?HOMET:isDoc(v)?DOC:CHAT; set(o);
  if (v==='post' && !PALS.some(q=>/^편지 /.test(q[0])&&q[5]===S.accent)) toast('편지 분홍으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='편지 분홍'))),'바꾸기');
  if (isPlay(v) && !PALS.some(q=>/^오락실/.test(q[0])&&q[5]===S.accent)) toast('오락실 분홍으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='오락실 분홍'))),'바꾸기');
  if (isMu(v) && !PALS.some(q=>/^뮤직/.test(q[0])&&q[5]===S.accent)) toast('뮤직 분홍으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='뮤직 분홍'))),'바꾸기');
  if (v==='night' && S.accent!=='#9fe8a8') toast('투시경 초록으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='투시경 초록'))),'바꾸기');
  if (v==='mind' && !dark(S.bg)) toast('밤하늘 색으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='고요한 밤'))),'바꾸기');
  if (v==='pair' && !['센터 남색','센터 장미'].some(n=>PALS.find(q=>q[0]===n)[3]===S.panel)) toast('센터 남색으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='센터 남색'))),'바꾸기');
  const paper = PALS.find(q=>q[0]==='신문지'); if (v==='news' && !['신문지','누런 신문'].some(n=>PALS.find(q=>q[0]===n)[3]===S.panel)) toast('신문지 색으로 바꿀까요?',()=>set(pal(paper)),'바꾸기');
  if (v==='hud' && !dark(S.panel)) toast('어두운 전술 색으로 바꿀까요?',()=>set(pal(PALS.find(q=>q[0]==='전술 청록'))),'바꾸기');
  if (isChat(v) && !/^\[[12]\]/m.test(S.text)) toast('대사 줄 앞에 [1]이나 [2]를 붙이면 말풍선이 돼요'); };
for (const k of [1,2]) $('#polDel'+k).onclick = () => { const im = pola[k]; delete pola[k]; db('readwrite',s=>s.delete('pol'+k)); sync(); render(); toast('사진을 뺐어요',()=>{ pola[k] = im; db('readwrite',s=>s.put(im.src,'pol'+k)); sync(); render(); }); };
$('#albumDel').onclick = () => { albumImg = null; db('readwrite',s=>s.delete('album')); sync(); render(); };
$('#newsDel').onclick = () => { setNews(null); db('readwrite',s=>s.delete('news')); sync(); render(); };
const pic = u => new Promise((ok,no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
for (const k of [1,2]) {
  $('#avDel'+k).onclick = () => { delete av[k]; db('readwrite',s=>s.delete('av'+k)); sync(); render(); };
}

$('#tools2').onpointerdown = e => { if (!e.target.closest('label')) e.preventDefault(); };
$$('[data-who]').forEach(b => b.onclick = () => {
  ta.focus(); const w = b.dataset.who, v = ta.value;
  if (ta.selectionStart===ta.selectionEnd) { // 고르지 않았으면 커서가 있는 줄 전체
    const a = ta.selectionStart, s = v.lastIndexOf('\n',a-1)+1, e = v.indexOf('\n',a)<0?v.length:v.indexOf('\n',a);
    if (!v.slice(s,e).replace(HEAD,'').trim()) return edit(a,a,`[${w}][/${w}]`,a+3,a+3);
    ta.setSelectionRange(s,e); mark(`[${w}]`,`[/${w}]`); ta.setSelectionRange(ta.selectionEnd,ta.selectionEnd); return;
  }
  mark(`[${w}]`,`[/${w}]`);
});
const savePics = () => db('readwrite',s=>s.put(Object.fromEntries(Object.entries(pics).map(([n,i])=>[n,i.src])),'pics'));
function insertPic(t) { const a = ta.selectionEnd, v = ta.value, pre = a && v[a-1]!=='\n' ? '\n':'', post = v[a]==='\n' ? '':'\n', r = pre+t+post; edit(a,a,r,a+r.length,a+r.length); }
function thumbs() {
  const ns = Object.keys(pics); $('#picSec').hidden = !ns.length; $('#vPic').textContent = ns.length+'장';
  $('#thumbs').replaceChildren(...ns.map(n => { const d = document.createElement('div'), b = document.createElement('button'), x = document.createElement('button');
    b.className = 'im'; b.style.backgroundImage = `url("${pics[n].src}")`; b.dataset.n = n; b.setAttribute('aria-label',`사진${n} 고르기`); b.onclick = () => { picSel = n; syncPic(); };
    const ad = document.createElement('button'); ad.className = 'link'; ad.textContent = '글에 넣기'; ad.setAttribute('aria-label',`사진${n} 글에 넣기`); ad.onclick = () => { picSel = n; insertPic(`[사진${n}]`); };
    const cr = document.createElement('button'), nm = document.createElement('span'); nm.textContent = `사진${n}`; cr.className = 'link'; cr.textContent = '자르기'; cr.setAttribute('aria-label',`사진${n} 자르기`); cr.onclick = () => openCrop('pic'+n);
    x.className = 'link'; x.textContent = '삭제'; x.setAttribute('aria-label',`사진${n} 삭제`); x.onclick = () => { const im = pics[n], old = S.text, po = S.po, np = {...po}; delete np[n]; delete pics[n]; savePics(); thumbs(); set({po:np,text:old.split('\n').flatMap(l=>{ if (!l.includes(`[사진${n}]`)) return [l]; const k = l.split(`[사진${n}]`).join(''); return k.replace(/^\[[12]\]/,'').trim()?[k]:[]; }).join('\n')}); toast(`사진${n}을 지웠어요`,()=>{ pics[n] = im; savePics(); thumbs(); set({text:old,po}); }); };
    d.append(b,nm,ad,cr,x); return d; })); syncPic();
}
$('#picFile').onchange = async e => {
  const fs = [...e.target.files]; e.target.value = ''; const add = []; let bad = 0;
  for (const f of fs) { const u = URL.createObjectURL(f); try {
    const i = await pic(u), q = Math.min(1,1600/Math.max(i.width,i.height)), c = document.createElement('canvas'); c.width = Math.max(1,Math.round(i.width*q)); c.height = Math.max(1,Math.round(i.height*q)); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i,0,0,c.width,c.height);
    let d = /png|webp|gif/.test(f.type) ? c.toDataURL('image/png') : ''; if (!d || d.length>4e6) { x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#fff'; x.fillRect(0,0,c.width,c.height); d = c.toDataURL('image/jpeg',.9); }
    const n = Math.max(0,...Object.keys(pics).map(Number))+1; pics[n] = await pic(d); add.push(`[사진${n}]`);
  } catch { bad++; } finally { URL.revokeObjectURL(u); } }
  if (add.length) { picSel = add[add.length-1].match(/\d+/)[0]; thumbs(); insertPic(add.join('\n')); if (!await savePics()) toast('사진은 넣었지만 저장 공간이 부족해, 닫으면 사라질 수 있어요'); }
  if (bad) toast('열 수 없는 사진이 있어요');
};

let toastT; function toast(msg,undo,label = '되돌리기') { const t = $('#toast'); t.firstElementChild.textContent = msg; const b = t.lastElementChild; b.hidden = !undo; b.textContent = label; b.onclick = () => { undo(); t.hidden = true; }; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(()=>t.hidden=true,undo?7000:3000); }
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
async function useFont(buf) { const f = new FontFace('내 폰트',buf.slice(0)); await f.load(); document.fonts.forEach(x=>{ if (x.family.replace(/"/g,'')==='내 폰트') document.fonts.delete(x) }); document.fonts.add(f); userFont = true; fontBuf = buf; fontButtons(); }
$('#fontFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const b = await f.arrayBuffer(); await useFont(b.slice(0)); await db('readwrite',s=>s.put(b,'font')); set({font:'내 폰트'}); } catch { toast('이 폰트 파일은 열 수 없어요'); } };
$('#themes').append(...THEMES.map(([n,bg,ink,accent]) => { const b = document.createElement('button'); b.textContent = n; b.style.cssText = `background:${bg};color:${ink};border-bottom:5px solid ${accent}`; b.onclick = () => set({bg,ink,accent}); return b; }));

function usePhoto(url) { return new Promise((ok,no) => { const im = new Image(); im.onload = () => { bgImg = im; blurCache = {}; ok(); }; im.onerror = no; im.src = url; }); }
$('#bgDel').onclick = () => { bgImg = null; blurCache = {}; db('readwrite',s=>s.delete('photo')); sync(); render(); };

/* ---------- 사진 자르기 ---------- */
// 원본은 따로 보관해서, 나중에 다시 열어도 처음 사진에서 이어서 조절할 수 있음
const FREE = [['orig','원본',0],['1:1','1:1',1],['4:3','4:3',4/3],['3:4','3:4',3/4],['16:9','16:9',16/9]];
const cropTarget = key => {
  const a = /^av([12])$/.exec(key), n = /^pic(\d+)$/.exec(key), save = (k,d) => db('readwrite',s=>s.put(d,k));
  if (a) return {max:480,ratios:[['1:1','1:1',1]],now:()=>av[a[1]],put:async(d,fresh)=>{ av[a[1]] = await pic(d); save(key,d); if (fresh && a[1]==='2') S.duo = true; }};
  if (n) return {max:1600,ratios:FREE,first:S.pshape,now:()=>pics[n[1]],put:async d=>{ pics[n[1]] = await pic(d); savePics(); thumbs(); }};
  if (key==='icon') return {max:480,png:1,ratios:FREE.slice(0,4),now:()=>iconImg,put:async(d,fresh)=>{ iconImg = await pic(d); save(key,d); if (fresh) S.icon = 'img'; }};
  if (/^pol[12]$/.test(key)) return {max:900,ratios:[['1:1','1:1',1]],now:()=>pola[key[3]],put:async d=>{ pola[key[3]] = await pic(d); save(key,d); }};
  if (key==='album') return {max:640,ratios:[['1:1','1:1',1]],now:()=>albumImg,put:async(d,fresh)=>{ albumImg = await pic(d); save(key,d); if (fresh) S.muArt = true; }};
  if (key==='news') { const f = pages[0] && pages[0].photo; return {max:1600,ratios:[...(f?[['fit','지면에 맞게',f.w/f.h]]:[]),...FREE],now:()=>newsImg,put:async(d,fresh)=>{ setNews(await pic(d)); save(key,d); if (fresh) S.npPhoto = true; }}; }
  return {max:2200,ratios:[['fit','이미지에 맞게',W/pages[Math.min(page,pages.length-1)].H],...FREE],now:()=>bgImg,put:async d=>{ await usePhoto(d); save('photo',d); }};
};
let crop = null;
function shrink(im, max, png, turn = 0) {
  const q = Math.min(1,max/Math.max(im.width,im.height)), w = Math.max(1,Math.round(im.width*q)), h = Math.max(1,Math.round(im.height*q)), c = document.createElement('canvas'), odd = turn%2; c.width = odd?h:w; c.height = odd?w:h;
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; if (!png) { x.fillStyle = '#fff'; x.fillRect(0,0,c.width,c.height); } x.translate(c.width/2,c.height/2); x.rotate(turn*Math.PI/2); x.drawImage(im,-w/2,-h/2,w,h); return c;
}
const isPng = u => /^data:image\/png/.test(u);
async function openCrop(key, file) {
  const t = cropTarget(key); let src, st = null, png;
  if (file) { const u = URL.createObjectURL(file); try { png = !!t.png || (/^pic/.test(key) && /png|webp|gif/.test(file.type)); src = shrink(await pic(u),2400,png).toDataURL(png?'image/png':'image/jpeg',.92); } catch { return toast('이 사진은 열 수 없어요'); } finally { URL.revokeObjectURL(u); } }
  else { const cur = t.now(); if (!cur) return; const o = await db('readonly',s=>s.get('orig:'+key)); if (o && o.out===cur.src) { src = o.src; st = o.st; } else src = cur.src; png = !!t.png || isPng(src); }
  const im = await pic(src), rs = t.ratios, first = st && rs.some(q=>q[0]===st.r) ? st.r : t.first && rs.some(q=>q[0]===t.first) ? t.first : rs[0][0];
  crop = {key,t,src,im,png,fresh:!!file,turn:st?st.turn:0,r:first,x:st?st.x:.5,y:st?st.y:.5,k:st?st.k:1};
  $('#cropRatio').hidden = rs.length<2; $('#cropRatio').replaceChildren(...rs.map(([v,n]) => { const b = document.createElement('button'); b.textContent = n; b.dataset.v = v; b.onclick = () => { crop.r = v; crop.k = 1; crop.x = crop.y = .5; cropDraw(); }; return b; }));
  crop.view = shrink(im,1600,png,crop.turn); $('#cropBox').showModal(); cropDraw();
}
// 틀은 가운데 고정이고 사진이 움직임. k는 틀을 꽉 채우는 크기를 1로 한 배율, x·y는 틀 가운데에 놓인 사진 위치(0~1)
function cropGeo() {
  const el = $('#cropCv'), vw = el.clientWidth, vh = el.clientHeight, v = crop.view, r = crop.t.ratios.find(q=>q[0]===crop.r)[2] || v.width/v.height, fw = Math.min(vw-32,(vh-32)*r), fh = fw/r, cover = Math.max(fw/v.width,fh/v.height), low = Math.min(fw/v.width,fh/v.height)/cover;
  crop.low = low; crop.k = Math.max(low,Math.min(8,crop.k)); const z = cover*crop.k, hx = fw/z/v.width/2, hy = fh/z/v.height/2;
  crop.x = hx>=.5 ? .5 : Math.max(hx,Math.min(1-hx,crop.x)); crop.y = hy>=.5 ? .5 : Math.max(hy,Math.min(1-hy,crop.y));
  return {el,vw,vh,v,fw,fh,z,r};
}
function cropDraw() {
  if (!crop) return; const {el,vw,vh,v,fw,fh,z} = cropGeo(), d = Math.min(3,devicePixelRatio||1), c = el.getContext('2d'); el.width = Math.round(vw*d); el.height = Math.round(vh*d); c.setTransform(d,0,0,d,0,0);
  const fx = (vw-fw)/2, fy = (vh-fh)/2; c.fillStyle = '#1b2021'; c.fillRect(0,0,vw,vh);
  c.fillStyle = '#fff'; c.fillRect(fx,fy,fw,fh); if (crop.png) { c.fillStyle = '#d5dadb'; c.save(); c.beginPath(); c.rect(fx,fy,fw,fh); c.clip(); for (let y=0;y<fh;y+=12) for (let x=(y/12%2)*12;x<fw;x+=24) c.fillRect(fx+x,fy+y,12,12); c.restore(); }
  c.imageSmoothingQuality = 'high'; c.drawImage(v,vw/2-crop.x*v.width*z,vh/2-crop.y*v.height*z,v.width*z,v.height*z);
  c.fillStyle = 'rgba(15,20,21,.66)'; c.beginPath(); c.rect(0,0,vw,vh); c.rect(fx,fy,fw,fh); c.fill('evenodd');
  c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 1; c.beginPath(); for (const i of [1,2]) { c.moveTo(fx+fw*i/3,fy); c.lineTo(fx+fw*i/3,fy+fh); c.moveTo(fx,fy+fh*i/3); c.lineTo(fx+fw,fy+fh*i/3); } c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(fx,fy,fw,fh);
  const g = $('#cropZoom'); g.min = Math.log(crop.low).toFixed(4); g.value = Math.log(crop.k); $('#cropPct').textContent = Math.round(crop.k*100)+'%';
  [...$('#cropRatio').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===crop.r));
}
// 화면의 한 점(px,py)을 붙잡은 채 배율을 바꿈
function cropZoomTo(k, px, py) { const {el,v,z} = cropGeo(), dx = px===undefined?0:px-el.clientWidth/2, dy = py===undefined?0:py-el.clientHeight/2, nk = Math.max(crop.low,Math.min(8,k)), nz = z*nk/crop.k; crop.x += dx/v.width*(1/z-1/nz); crop.y += dy/v.height*(1/z-1/nz); crop.k = nk; cropDraw(); }
function cropMove(dx, dy) { const {v,z} = cropGeo(); crop.x -= dx/z/v.width; crop.y -= dy/z/v.height; cropDraw(); }
{
  const el = $('#cropCv'), on = new Map(), at = e => { const b = el.getBoundingClientRect(); return [e.clientX-b.left,e.clientY-b.top]; };
  el.onpointerdown = e => { try { el.setPointerCapture(e.pointerId); } catch {} on.set(e.pointerId,at(e)); };
  el.onpointermove = e => {
    if (!on.has(e.pointerId) || !crop) return; const b0 = [...on.values()], me = on.get(e.pointerId), now = at(e); on.set(e.pointerId,now);
    if (on.size===1) return cropMove(now[0]-me[0],now[1]-me[1]);
    const a = [...on.values()], mid = q => [(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2], len = q => Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])||1, m0 = mid(b0), m1 = mid(a);
    cropMove(m1[0]-m0[0],m1[1]-m0[1]); cropZoomTo(crop.k*len(a)/len(b0),m1[0],m1[1]);
  };
  el.onpointerup = el.onpointercancel = e => on.delete(e.pointerId);
  el.addEventListener('wheel',e=>{ e.preventDefault(); cropZoomTo(crop.k*Math.exp(-e.deltaY*.0022),...at(e)); },{passive:false});
  el.onkeydown = e => { const m = {ArrowLeft:[14,0],ArrowRight:[-14,0],ArrowUp:[0,14],ArrowDown:[0,-14]}[e.key]; if (m) { e.preventDefault(); cropMove(...m); } else if (e.key==='+'||e.key==='=') cropZoomTo(crop.k*1.1); else if (e.key==='-') cropZoomTo(crop.k/1.1); };
  $('#cropZoom').oninput = e => cropZoomTo(Math.exp(+e.target.value));
  $('#cropOut').onclick = () => cropZoomTo(crop.k/1.15); $('#cropIn').onclick = () => cropZoomTo(crop.k*1.15);
  $('#cropTurn').onclick = () => { crop.turn = (crop.turn+1)%4; [crop.x,crop.y] = [1-crop.y,crop.x]; crop.view = shrink(crop.im,1600,crop.png,crop.turn); cropDraw(); };
  $('#cropReset').onclick = () => { crop.turn = 0; crop.k = 1; crop.x = crop.y = .5; crop.view = shrink(crop.im,1600,crop.png); cropDraw(); };
  $('#cropNo').onclick = () => $('#cropBox').close(); $('#cropBox').onclose = () => { crop = null; on.clear(); };
  $('#cropYes').onclick = async () => {
    const {v,fw,fh,z,r} = cropGeo(), {key,t,src,png,fresh,im} = crop, st = {turn:crop.turn,r:crop.r,x:crop.x,y:crop.y,k:crop.k}, full = shrink(im,2400,png,crop.turn), s = full.width/v.width, sw = fw/z*s, sh = fh/z*s, q = Math.min(1,t.max/Math.max(sw,sh)), c = document.createElement('canvas');
    c.width = Math.max(1,Math.round(sw*q)); c.height = Math.max(1,Math.round(sh*q)); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; if (!png) { x.fillStyle = '#fff'; x.fillRect(0,0,c.width,c.height); }
    x.drawImage(full,c.width/2-st.x*full.width*q,c.height/2-st.y*full.height*q,full.width*q,full.height*q);
    let out = c.toDataURL(png?'image/png':'image/jpeg',.92); if (png && out.length>5e6) { x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#fff'; x.fillRect(0,0,c.width,c.height); out = c.toDataURL('image/jpeg',.92); }
    $('#cropBox').close(); try { await t.put(out,fresh); db('readwrite',s=>s.put({src,st,out},'orig:'+key)); sync(); render(); } catch { toast('사진을 저장하지 못했어요'); }
  };
  addEventListener('resize',()=>cropDraw());
}
for (const [id,key] of [['av1','av1'],['av2','av2'],['newsFile','news'],['albumFile','album'],['polFile1','pol1'],['polFile2','pol2'],['iconFile','icon'],['bgFile','bg']]) $('#'+id).onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) openCrop(key,f); };
$$('[data-crop]').forEach(b => b.onclick = () => openCrop(b.dataset.crop));
for (const [id,key] of [['avDel1','av1'],['avDel2','av2'],['newsDel','news'],['albumDel','album'],['polDel1','pol1'],['polDel2','pol2'],['bgDel','bg']]) $('#'+id).addEventListener('click',()=>db('readwrite',s=>s.delete('orig:'+key)));

/* ---------- 프리셋 ---------- */
// 하나당 IndexedDB 기록 하나. 사진과 내 폰트도 함께 넣어 두어 나중에 바꿔도 프리셋은 그대로
const snap = () => { const v = {...S}; CONTENT.forEach(k=>delete v[k]); return {v,photo:bgImg&&bgImg.src,av1:av[1]&&av[1].src,av2:av[2]&&av[2].src,icon:iconImg&&iconImg.src,news:newsImg&&newsImg.src,album:albumImg&&albumImg.src,pol1:pola[1]&&pola[1].src,pol2:pola[2]&&pola[2].src,font:S.font==='내 폰트'?fontBuf:null}; };
async function apply(p) {
  const keep = (k,d) => db('readwrite',s=>d?s.put(d,k):s.delete(k));
  try { bgImg = p.photo ? await pic(p.photo) : null; } catch { bgImg = null; } blurCache = {}; keep('photo',bgImg&&p.photo);
  for (const k of [1,2]) { try { const d = p['av'+k]; if (d) av[k] = await pic(d); else delete av[k]; } catch { delete av[k]; } keep('av'+k,av[k]&&p['av'+k]); }
  for (const k of [1,2]) if (p['pol'+k]) try { pola[k] = await pic(p['pol'+k]); keep('pol'+k,p['pol'+k]); } catch {}
  if (p.album) try { albumImg = await pic(p.album); keep('album',p.album); } catch {}
  if (p.news) try { setNews(await pic(p.news)); keep('news',p.news); } catch {}
  if (p.icon) try { iconImg = await pic(p.icon); keep('icon',p.icon); } catch {}
  const v = {...p.v};
  if (v.font==='내 폰트') { try { if (p.font && p.font!==fontBuf) { await useFont(p.font); keep('font',p.font); } } catch {} if (!userFont) v.font = DEF.font; }
  page = 0; set({...DEF,...v,...Object.fromEntries(CONTENT.map(k=>[k,S[k]]))});
}
const putP = async p => { const ok = await db('readwrite',s=>s.put(p,'p:'+p.id)); if (!ok) toast('저장 공간이 부족하거나 막혀 있어 저장하지 못했어요'); return !!ok; };
const newId = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function presetList() {
  const box = $('#presets'); $('#vPre').textContent = presets.length?presets.length+'개':'';
  if (!presets.length) { const e = document.createElement('p'); e.className = 'hint'; e.textContent = '아직 저장한 프리셋이 없어요.'; return box.replaceChildren(e); }
  const el = (t,c,x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  box.replaceChildren(...presets.map(p => {
    const d = el('div','preset'), o = el('button','open'), sw = el('span','sw','가'), a = el('div','acts');
    sw.style.background = p.v.grad ? `linear-gradient(135deg,${p.v.bg},${p.v.bg2})` : p.v.bg; if (p.photo) { sw.style.backgroundImage = `url("${p.photo}")`; sw.style.backgroundSize = 'cover'; }
    sw.style.color = p.v.ink; sw.style.borderBottom = `5px solid ${p.v.accent}`; sw.setAttribute('aria-hidden','true');
    o.append(sw,el('span','',p.name)); o.onclick = async () => { const old = snap(); await apply(p); toast(`‘${p.name}’을 불러왔어요`.replace('을 ',jong(p.name)===0?'를 ':'을 '),()=>apply(old)); };
    const act = (t,fn) => { const b = el('button','',t); b.setAttribute('aria-label',`${p.name} ${t}`); b.onclick = fn; a.append(b); };
    act('지금 설정으로 덮어쓰기',() => overwrite(p));
    act('이름 바꾸기',async () => { const n = (prompt('새 이름',p.name)||'').trim().slice(0,30); if (!n || n===p.name) return; if (presets.some(q=>q.name===n)) return toast('같은 이름의 프리셋이 있어요'); const q = {...p,name:n}; if (await putP(q)) { presets = presets.map(x=>x.id===p.id?q:x); presetList(); } });
    act('삭제',async () => { await db('readwrite',s=>s.delete('p:'+p.id)); presets = presets.filter(q=>q.id!==p.id); presetList(); toast('프리셋을 지웠어요',async()=>{ if (await putP(p)) { presets = [...presets,p].sort((a,b)=>a.at-b.at); presetList(); } }); });
    d.append(o,a); return d;
  }));
}
async function overwrite(p) { const put = async q => { if (!await putP(q)) return false; presets = presets.map(x=>x.id===q.id?q:x); presetList(); return true; }; if (await put({...p,font:null,...snap()})) toast('지금 설정으로 덮어썼어요',()=>put(p)); }
$('#newPreset').onsubmit = async e => {
  e.preventDefault(); const i = $('#presetName'), name = i.value.trim(); if (!name) { i.focus(); return toast('이름을 적어 주세요'); }
  const same = presets.find(p=>p.name===name); if (same) { await overwrite(same); i.value = ''; i.blur(); return; }
  const p = {id:newId(),at:Date.now(),name,...snap()}; if (!await putP(p)) return;
  presets.push(p); presetList(); i.value = ''; i.blur(); toast('프리셋을 저장했어요'); try { navigator.storage.persist(); } catch {}
};
const b64 = buf => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(new Blob([buf])); });
$('#expP').onclick = async () => {
  if (!presets.length) return toast('내보낼 프리셋이 없어요');
  const list = await Promise.all(presets.map(async p => ({...p,font:p.font?await b64(p.font):null}))), f = new File([JSON.stringify({excerptPresets:1,list})],'excerpt-presets.json',{type:'application/json'});
  const u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; a.click(); setTimeout(()=>URL.revokeObjectURL(u),60000);
};
// 가져온 파일은 아는 항목과 올바른 형식만 받음
function clean(p) {
  const v = {}; for (const k in DEF) { const x = p.v && p.v[k]; if (CONTENT.includes(k) || typeof x!==typeof DEF[k]) continue; if (/^#/.test(DEF[k]) && !/^#[0-9a-f]{6}$/i.test(x)) continue; if (typeof x==='number' && !isFinite(x)) continue; v[k] = x; }
  const img = x => typeof x==='string' && /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(x) ? x : null;
  if (v.ratio && !['auto','1:1','4:5','3:4','9:16','16:9'].includes(v.ratio)) delete v.ratio;
  if (v.mdShape && v.mdShape!=='none' && !Object.hasOwn(SKY,v.mdShape)) delete v.mdShape;
  if (v.ltPics && !['0','1','2'].includes(v.ltPics)) delete v.ltPics;
  if (v.clDolls && !['4','2','0'].includes(v.clDolls)) delete v.clDolls;
  if (v.cen && !['mosaic','blur','bar'].includes(v.cen)) delete v.cen;
  if (v.nvPos && !['tr','br','bc','none'].includes(v.nvPos)) delete v.nvPos;
  if (v.npCols && !['1','2'].includes(v.npCols)) delete v.npCols;
  if (v.pshape && !['orig','1:1','4:3','3:4','16:9'].includes(v.pshape)) delete v.pshape;
  let font = null; if (typeof p.font==='string') try { font = Uint8Array.from(atob(p.font.split(',')[1]),c=>c.charCodeAt(0)).buffer; } catch {}
  return {id:newId(),at:Date.now(),name:String(p.name||'프리셋').slice(0,30),v:{...Object.fromEntries(Object.entries(DEF).filter(([k])=>!CONTENT.includes(k))),...v},photo:img(p.photo),av1:img(p.av1),av2:img(p.av2),icon:img(p.icon),news:img(p.news),album:img(p.album),pol1:img(p.pol1),pol2:img(p.pol2),font};
}
$('#impP').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; let list;
  try { const j = JSON.parse(await f.text()); if (!j.excerptPresets) throw 0; list = j.list.map(clean); } catch { return toast('프리셋 파일이 아니에요'); }
  let n = 0; for (const p of list) { let name = p.name, i = 2; while (presets.some(q=>q.name===name)) name = `${p.name} (${i++})`; p.name = name; p.at += n; if (!await putP(p)) break; presets.push(p); n++; }
  presetList(); if (n) toast(`프리셋 ${n}개를 가져왔어요`);
};

/* ---------- 앱 안의 브라우저 ---------- */
// 카카오톡 같은 앱 안의 화면은 만든 이미지를 내려받지 못해서 기본 브라우저로 옮김
const UA = navigator.userAgent, ANDROID = /Android/i.test(UA), KAKAO = /KAKAOTALK/i.test(UA), LINE = /\bLine\//i.test(UA);
const INAPP = KAKAO || LINE || /Instagram|FBAN|FBAV|NAVER\(inapp|DaumApps|Twitter|everytimeApp/i.test(UA) || (ANDROID && /; wv\)/.test(UA));
// 글과 설정은 주소의 # 뒤에 실어 보냄. 이 부분은 서버로 전송되지 않음
const pack = o => { let b = ''; for (const x of new TextEncoder().encode(JSON.stringify(o))) b += String.fromCharCode(x); return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const unpack = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
async function openOutside() {
  flush(); const base = location.origin+location.pathname, h = pack(S), carry = h.length<24000, url = base+(carry?'#m='+h:'');
  if (!carry || !(KAKAO||LINE)) try { await navigator.clipboard.writeText(S.text); } catch {}
  if (KAKAO) location.href = 'kakaotalk://web/openExternal?url='+encodeURIComponent(url);
  else if (LINE) location.href = base+'?openExternalBrowser=1'+(carry?'#m='+h:'');
  else if (ANDROID) location.href = 'intent://'+base.replace(/^https?:\/\//,'')+'#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end';
  setTimeout(()=>{ if (!document.hidden) { $('#sheetHint').textContent = OUT_HELP; toast(OUT_HELP); } },1800);
}
const OUT_HELP = ANDROID ? '넘어가지 않으면 화면 아래나 위의 ⋮ 메뉴에서 ‘다른 브라우저로 열기’를 눌러 주세요.' : '넘어가지 않으면 메뉴나 공유 버튼에서 Safari로 열어 주세요.';
function receive() {
  const m = /^#m=([\w-]+)$/.exec(location.hash); if (!m) return; history.replaceState(null,'',location.pathname);
  try {
    const o = unpack(m[1]), old = {...S}, v = clean({v:o}).v; for (const k of CONTENT) if (typeof o[k]==='string') v[k] = o[k].slice(0,100000);
    if (v.font==='내 폰트' && !fontBuf) v.font = DEF.font;
    S = {...S,...v}; flush(); setTimeout(()=>toast('쓰던 글과 설정을 가져왔어요. 사진은 다시 넣어 주세요.',()=>set(old)),600);
  } catch {}
}
$('#inapp').hidden = !INAPP; $$('[data-out]').forEach(b=>b.onclick=openOutside);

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
    // 아이폰은 공유 창에 사진 저장이 있고, 안드로이드는 다운로드하면 갤러리에 들어감
    const mob = can && touch; $('#out').hidden = !INAPP; $('#share').hidden = !mob; $('#down').hidden = INAPP || (mob && !ANDROID);
    $('#share').textContent = ANDROID ? '공유' : '사진에 저장 또는 공유'; $('#share').classList.toggle('main',!ANDROID && !INAPP);
    $('#down').textContent = ANDROID ? '갤러리에 저장' : '다운로드';
    $('#sheetHint').textContent = (files.length>1?`모두 ${files.length}장이에요. `:'')+(INAPP?'지금은 다른 앱 안에서 열려 있어 저장이 안 될 수 있어요. '+(KAKAO||LINE?'브라우저로 열면 글과 설정이 옮겨져요. 사진은 다시 넣어 주세요.':'브라우저로 열면 글이 복사되니 붙여넣어 주세요.'):ANDROID?'저장하면 갤러리의 다운로드 앨범에 들어가요.'+(files.length>1?' 여러 장 받기를 허용할지 물으면 허용을 눌러 주세요.':''):touch?'이미지를 길게 눌러서 저장할 수도 있어요.':'');
    $('#sheet').showModal();
  } catch { toast('이미지를 만들지 못했어요. 글을 조금 줄여 다시 해보세요.'); }
  b.disabled = false; b.textContent = '이미지로 저장';
};
$('#share').onclick = async () => { try { await navigator.share({files}); } catch (e) { if (e.name!=='AbortError') toast('공유 창을 열 수 없어요. 이미지를 길게 눌러 저장해 주세요.'); } };
$('#down').onclick = () => files.forEach((f,i) => setTimeout(()=>{ const a = document.createElement('a'); a.href = urls[i]; a.download = f.name; document.body.append(a); a.click(); a.remove(); },i*700));
$('#closeSheet').onclick = () => $('#sheet').close();

receive(); fontButtons(); thumbs(); sync(); render();
window.addEventListener('load', render);
(async () => {
  const [f,p] = [await db('readonly',s=>s.get('font')),await db('readonly',s=>s.get('photo'))];
  try { if (f) await useFont(f); } catch {} try { if (p) await usePhoto(p); } catch {}
  for (const k of [1,2]) try { const a = await db('readonly',s=>s.get('av'+k)); if (a) av[k] = await pic(a); } catch {}
  try { const a = (await db('readonly',s=>s.get('pics'))) || {}; for (const n in a) if (!pics[n]) pics[n] = await pic(a[n]); } catch {} thumbs();
  for (const k of [1,2]) try { const a = await db('readonly',s=>s.get('pol'+k)); if (a) pola[k] = await pic(a); } catch {}
  try { const a = await db('readonly',s=>s.get('album')); if (a) albumImg = await pic(a); } catch {}
  try { const a = await db('readonly',s=>s.get('news')); if (a) setNews(await pic(a)); } catch {}
  try { const a = await db('readonly',s=>s.get('icon')); if (a) iconImg = await pic(a); } catch {}
  sync(); render();
})();
