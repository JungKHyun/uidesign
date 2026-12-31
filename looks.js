// 스타일 견본, 화면 스케치, 차트 그림. 색 키: b 배경, t 글자, p 판, a 강조, x 강조 위 글자
const LOOK = {
  1:{b:'#fff',t:'#000',p:'#f2f2f2',a:'#000',x:'#fff',r:0},
  2:{b:'#e4e9f0',t:'#4a5568',p:'#e4e9f0',a:'#e4e9f0',x:'#4a5568',r:16,s:'6px 6px 12px #b9c2cf,-6px -6px 12px #fff'},
  3:{b:'linear-gradient(120deg,#6a5cff,#e45fa8 55%,#ffb36b)',t:'#fff',p:'rgba(255,255,255,.22)',a:'rgba(255,255,255,.3)',x:'#fff',r:14,e:'1px solid rgba(255,255,255,.5)',g:'backdrop-filter:blur(8px)'},
  4:{b:'#fff',t:'#000',p:'#ff0',a:'#f00',x:'#fff',r:0,e:'3px solid #000',f:'Times New Roman,serif',h:'text-decoration:underline'},
  5:{b:'radial-gradient(circle at 70% 30%,#2c5a86,#001f3f 70%)',t:'#ffe9a8',p:'linear-gradient(145deg,#ffe27a,#a87b00)',a:'linear-gradient(#e8cb60,#9a7400)',x:'#201500',r:12,s:'0 14px 18px rgba(0,0,0,.55),inset 0 2px 3px #fff8'},
  6:{b:'#ff1493',t:'#fff',p:'#39ff14',a:'#ffaa00',x:'#000',r:0,d:'linear-gradient(90deg,transparent 60%,#bf00ff 60%)'},
  7:{b:'#000',t:'#e8e8e8',p:'#161616',a:'#39d98a',x:'#000',r:8,e:'1px solid #2b2b2b'},
  8:{b:'#fff',t:'#000',p:'#fff',a:'#0b3d91',x:'#fff',r:4,e:'2px solid #000',h:'font-size:26px',q:'outline:3px solid #ffbf00;outline-offset:2px'},
  9:{b:'#fdd9d3',t:'#5b3a52',p:'#add8e6',a:'#a98bea',x:'#fff',r:22,e:'3px solid #fff',s:'0 8px 0 rgba(90,50,90,.18),inset 0 -6px 8px rgba(0,0,0,.08)'},
  10:{b:'linear-gradient(130deg,#0a2a6b,#0080ff 35%,#00d5c8 60%,#ff1493)',t:'#fff',p:'rgba(255,255,255,.16)',a:'#fff',x:'#0a2a6b',r:16},
  11:{b:'#1a1a2e',t:'#0ff',p:'#29184a',a:'#ff006e',x:'#fff',r:0,e:'1px solid #0ff',f:'Courier New,monospace',h:'text-shadow:0 0 8px #0ff',d:'repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 1px,transparent 1px 4px)'},
  12:{b:'#ffd23f',t:'#22313f',p:'#3bceac',a:'#ee4266',x:'#fff',r:4},
  13:{b:'repeating-linear-gradient(92deg,#7a4a22 0 6px,#6c3f1b 6px 11px,#835229 11px 15px)',t:'#ffeccb',p:'linear-gradient(#f7f2e4,#cfc3a4)',a:'linear-gradient(#f3f3f3,#8b8b8b 50%,#cfcfcf)',x:'#222',r:8,s:'0 5px 8px rgba(0,0,0,.6),inset 0 1px 1px #fff',h:'text-shadow:0 2px 2px #000'},
  14:{b:'linear-gradient(120deg,#cfeaff,#f4d0ff 50%,#d2ffe9)',t:'#28304a',p:'linear-gradient(135deg,rgba(255,255,255,.85),rgba(255,255,255,.25))',a:'linear-gradient(90deg,#8fd3ff,#e0a6ff)',x:'#1d2440',r:26,s:'inset 0 0 14px #fff,0 6px 16px rgba(90,80,160,.25)'},
  15:{b:'#101820',t:'#fff',p:'#fee715',a:'#fee715',x:'#101820',r:6,g:'transform:rotate(-7deg);box-shadow:-12px 6px 0 rgba(254,231,21,.4),-24px 12px 0 rgba(254,231,21,.18)'},
  16:{b:'#f7f8fa',t:'#1f2937',p:'#fff',a:'#22c55e',x:'#05250f',r:999,s:'0 2px 6px rgba(0,0,0,.12)',q:'box-shadow:0 0 0 6px rgba(34,197,94,.25)'},
  17:{b:'#fffdf5',t:'#1a1a1a',p:'#ffe8a3',a:'#003f88',x:'#fff',r:8,e:'2px solid #1a1a1a',h:'font-size:25px',lab:'✓ 확인'},
  18:{b:'#f5f1e8',t:'#8d8676',m:'orb',a:'#d9cfb8',p:'#ece5d5',x:'#5d5748',r:999},
  19:{b:'#eef4fb',t:'#1f3350',p:'#fff',a:'#3f88c5',x:'#fff',r:12,s:'0 4px 10px rgba(50,90,140,.2)'},
  38:{b:'#ffeb3b',t:'#000',p:'#2196f3',a:'#ff5252',x:'#000',r:0,e:'3px solid #000',s:'5px 5px 0 #000',h:'font-weight:900'},
  39:{b:'#ececec',t:'#111',p:'#fff',a:'#111',x:'#fff',r:14,m:'bento'},
  40:{b:'linear-gradient(160deg,#ffb7e0,#ff69b4 45%,#b9f4ff)',t:'#7a00a8',p:'linear-gradient(#fff,#b9b9c9 48%,#f4f4ff 52%,#a7a7bd)',a:'linear-gradient(#aef8ff,#00c8e6)',x:'#3b0066',r:999,e:'2px solid #fff',h:'font-style:italic;text-shadow:0 1px 0 #fff'},
  41:{b:'#0d0d0d',t:'#0f0',p:'#0d0d0d',a:'#f0f',x:'#000',r:0,e:'1px solid #0ff',f:'Courier New,monospace',s:'0 0 10px #0ff8',h:'text-shadow:0 0 7px #0f0'},
  42:{b:'#f5f5dc',t:'#33471f',p:'#9cc48a',a:'#228b22',x:'#fff',r:'60% 40% 55% 45%/50% 60% 40% 50%',d:'radial-gradient(circle at 100% 0,#87ceeb 0 26%,transparent 26%)'},
  43:{b:'#f5f5f5',t:'#222',p:'#fff',a:'#6366f1',x:'#fff',r:14,m:'chat'},
  44:{b:'#fff6e0',t:'#2d2d5a',p:'#86ccca',a:'#ff71ce',x:'#22223b',r:0,s:'6px 6px 0 #6a7bb4',d:'radial-gradient(#6a7bb4 1.5px,transparent 2px) 0 0/14px 14px,conic-gradient(from 210deg at 88% 20%,#ffce5c 60deg,transparent 0)'},
  45:{b:'linear-gradient(#3a1c71,#ff71ce 60%,#ffcf71)',t:'#fff',p:'#01cdfe',a:'#05ffa1',x:'#2b0f54',r:0,h:'letter-spacing:.18em;text-shadow:2px 2px 0 #b967ff',d:'repeating-linear-gradient(0deg,transparent 0 9px,rgba(1,205,254,.35) 9px 10px)'},
  46:{b:'#eee',t:'#222',p:'#fff',a:'#ff6b35',x:'#241000',r:8,s:'0 2px 3px rgba(0,0,0,.15),-9px 11px 0 -2px #d5d5d5,-17px 21px 0 -4px #bdbdbd'},
  47:{b:'#fff',t:'#000',p:'#dc2626',a:'#dc2626',x:'#fff',r:0,m:'big'},
  48:{b:'#ff4b1f',t:'#fff',p:'#fff',a:'#fff',x:'#b32a07',r:0,m:'kinetic'},
  49:{b:'linear-gradient(#ffd3a5 45%,#fd6585)',t:'#3a1330',p:'#7b2d5b',a:'#3a1330',x:'#fff',r:0,d:'linear-gradient(165deg,transparent 68%,#c2476e 68%),linear-gradient(195deg,transparent 78%,#7b2d5b 78%)',g:'visibility:hidden'},
  50:{b:'#fff',t:'#000',p:'#e30613',a:'#000',x:'#fff',r:0,f:'Helvetica,Arial,sans-serif',d:'repeating-linear-gradient(90deg,rgba(0,0,0,.08) 0 1px,transparent 1px 8.33%)'},
  51:{b:'#04101a',t:'#0ff',p:'transparent',a:'transparent',x:'#0ff',r:2,e:'1px solid #0ff',f:'Courier New,monospace',d:'radial-gradient(circle at 78% 50%,transparent 0 38px,#0080ff 38px 39px,transparent 39px 48px,#0ff6 48px 49px,transparent 49px)'},
  52:{b:'#5c94fc',t:'#fff',p:'#f8b800',a:'#e40058',x:'#fff',r:0,e:'4px solid #000',f:'Courier New,monospace',h:'font-weight:900;text-shadow:3px 3px 0 #000',d:'linear-gradient(transparent 86%,#00a800 86%)'},
  53:{b:'#f5f5f7',t:'#1d1d1f',p:'#fff',a:'#0071e3',x:'#fff',r:20,m:'bento'},
  55:{b:'linear-gradient(140deg,#8fa7b8,#c9b7a4)',t:'#fff',p:'rgba(255,255,255,.28)',a:'rgba(255,255,255,.9)',x:'#333',r:24,e:'1px solid rgba(255,255,255,.6)',s:'0 16px 26px rgba(0,0,0,.25)'},
  56:{b:'#fdfbf7',t:'#1a1a1a',p:'#f0ece2',a:'#1a1a1a',x:'#fdfbf7',r:2,f:'Georgia,serif'},
  57:{b:'#ff0',t:'#00f',p:'#f0f',a:'#0f0',x:'#000',r:0,e:'3px dashed #00f',h:'transform:rotate(-5deg);font-weight:900;background:#0f0',g:'transform:rotate(8deg)',d:'repeating-linear-gradient(45deg,#f0f4 0 8px,transparent 8px 20px)'},
  58:{b:'#1b0f1f',t:'#ffd9d9',p:'radial-gradient(circle at 35% 35%,#ffc9c9,#ff9999 40%,#8a2f52)',a:'#00d936',x:'#02240a',r:'48% 52% 60% 40%/55% 45% 55% 45%',s:'0 0 22px #ff999977'},
  59:{b:'#fafaf8',t:'#1a1a1a',p:'#c4a77d',a:'#fafaf8',x:'#1a1a1a',r:'255px 15px 225px 15px/15px 225px 15px 255px',e:'2px solid #1a1a1a',f:'Nanum Pen Script,Comic Sans MS,cursive',g:'transform:rotate(-3deg)'},
  60:{b:'#e9e6f5',t:'#51345f',p:'linear-gradient(#ffd3ea,#ff9ecd 55%,#ff7fbd)',a:'linear-gradient(#b9e8fa,#87ceeb 55%,#57b5dc)',x:'#123',r:30,s:'inset 0 6px 8px #fffb,inset 0 -7px 9px #0002,0 8px 12px #0003'},
  61:{b:'#f5f0e1',t:'#5a3622',p:'#d4c4a8',a:'#a4552f',x:'#fff',r:10,d:'radial-gradient(circle at 96% 8%,#c67b5c 0 30px,transparent 31px)'},
  62:{b:'#121212',t:'#f5f5f5',p:'#1f1f1f',a:'#f5f5f5',x:'#111',r:999,d:'radial-gradient(circle at 74% 48%,#ff5c00 0 16px,transparent 17px),radial-gradient(circle at 64% 60%,#ff5c0088 0 9px,transparent 10px),radial-gradient(circle at 57% 68%,#ff5c0044 0 5px,transparent 6px)',g:'visibility:hidden'},
  63:{b:'#fafafa',t:'#35505f',p:'#6b8faf',a:'#6b8faf',x:'#0d1a24',r:999,m:'wave'},
  64:{b:'#e8e8e8',t:'#222',p:'#fff',a:'#222',x:'#fff',r:999,m:'cube'},
  65:{b:'radial-gradient(circle at 15% 20%,#0ff,transparent 45%),radial-gradient(circle at 85% 15%,#f0f,transparent 45%),radial-gradient(circle at 70% 90%,#ff0,transparent 45%),radial-gradient(circle at 20% 90%,#0f6,transparent 45%),#06f',t:'#10103a',p:'rgba(255,255,255,.35)',a:'#10103a',x:'#fff',r:16},
  66:{b:'#fff',t:'#000',p:'#eee',a:'#000',x:'#fff',r:0,f:'Georgia,serif',m:'mag'},
  67:{b:'#000',t:'#fff',p:'#111',a:'#fff',x:'#000',r:0,h:'text-shadow:-3px 0 #f00,3px 0 #0ff',g:'box-shadow:-4px 0 #f00,4px 0 #00f'},
  68:{b:'linear-gradient(110deg,#f5e6c8,#e8b4b8 80%,#ffb067)',t:'#4b3a2a',p:'#fffaf0',a:'#4a7b7c',x:'#fff',r:2,e:'7px solid #fffaf0',s:'0 3px 7px #0004',g:'background:#d4a574;transform:rotate(5deg)',f:'Georgia,serif'},
  69:{b:'#f0f0f0',t:'#121212',p:'#d02020',a:'#1040c0',x:'#fff',r:0,e:'3px solid #121212',s:'5px 5px 0 #121212',h:'font-weight:900',m:'phone',c:['#f0c020','#1040c0'],d:'radial-gradient(circle at 46% 12%,#f0c020 0 20px,transparent 21px)'},
  70:{b:'#fff',t:'#000',p:'#fff',a:'#000',x:'#fff',r:0,e:'2px solid #000',f:'Georgia,serif',m:'phone',c:['#000','#fff']},
  71:{b:'radial-gradient(circle at 20% 0,#2a2f6b,#050506 60%)',t:'#ededef',p:'#0a0a0c',a:'#5e6ad2',x:'#fff',r:14,e:'1px solid #ffffff22',s:'0 0 26px #5e6ad266',m:'phone',c:['#5e6ad2','#1c1d2b']},
  72:{b:'#fafafa',t:'#0f172a',p:'#fff',a:'linear-gradient(90deg,#0052ff,#4d7cff)',x:'#fff',r:14,s:'0 8px 18px #0052ff33',m:'phone',c:['linear-gradient(135deg,#0052ff,#4d7cff)','#e8efff']},
  73:{b:'#050505',t:'#33ff00',p:'#050505',a:'#33ff00',x:'#050505',r:0,e:'1px solid #33ff00',f:'Courier New,monospace',m:'phone',c:['#33ff0033','#33ff0066'],lab:'> 실행'},
  74:{b:'#09090b',t:'#dfe104',p:'#dfe104',a:'#dfe104',x:'#09090b',r:0,h:'font-size:36px;font-weight:900;letter-spacing:-.06em;transform:skewX(-8deg)',m:'phone',c:['#09090b','#fff']},
  75:{b:'#3b82f6',t:'#fff',p:'#fff',a:'#fff',x:'#1e4fae',r:8,m:'phone',c:['#10b981','#f59e0b']},
  76:{b:'#fef7ff',t:'#21005d',p:'#e8def8',a:'#6750a4',x:'#fff',r:26,m:'phone',c:['#7d5260','#6750a4']},
  77:{b:'#fffdf5',t:'#000',p:'#ff6b6b',a:'#ffd93d',x:'#000',r:0,e:'4px solid #000',s:'5px 5px 0 #000',h:'font-weight:900;background:#c4b5fd;transform:rotate(-2deg);padding:0 5px',m:'phone',c:['#ffd93d','#c4b5fd']},
  78:{b:'#0a0a0a',t:'#fafafa',p:'#141414',a:'transparent',x:'#ff3d00',r:0,h:'font-size:37px;font-weight:900;letter-spacing:-.06em',q:'padding:4px 0;border-bottom:2px solid #ff3d00',m:'phone',c:['#ff3d00','#fafafa']},
  79:{b:'#1c1714',t:'#e8dfd4',p:'#251e19',a:'#c9a962',x:'#1c1714',r:'60px 60px 4px 4px',e:'1px solid #c9a962',f:'Georgia,serif',m:'phone',c:['#8b2635','#c9a962']},
  80:{b:'#0a0a0f',t:'#00ff88',p:'#12121a',a:'#00ff88',x:'#0a0a0f',r:0,e:'1px solid #00ff88',s:'0 0 12px #00ff8866',f:'Courier New,monospace',h:'text-shadow:-2px 0 #f0f,2px 0 #0df',m:'phone',c:['#ff00ff','#00d4ff'],d:'repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 4px)'},
  81:{b:'#030304',t:'#fff',p:'#0f1115',a:'linear-gradient(90deg,#ea580c,#f7931a)',x:'#1a0c00',r:16,e:'1px solid #f7931a55',s:'0 0 20px #f7931a55',m:'phone',c:['linear-gradient(90deg,#f7931a,#ffd600)','#2a2118']},
  82:{b:'#f4f1fa',t:'#332f3a',p:'#fff',a:'linear-gradient(#a78bfa,#7c3aed)',x:'#fff',r:24,s:'8px 8px 16px #b9aedb88,-6px -6px 12px #fff,inset 0 3px 4px #fff8',h:'font-weight:900',m:'phone',c:['#f472b6','#a78bfa']},
  83:{b:'#f8fafc',t:'#0f172a',p:'#fff',a:'linear-gradient(90deg,#4f46e5,#7c3aed)',x:'#fff',r:12,s:'0 6px 16px #4f46e52b',m:'phone',c:['#4f46e5','#e0e7ff']},
  84:{b:'radial-gradient(#e5e0d8 1px,#fdfbf7 1.5px) 0 0/16px 16px',t:'#2d2d2d',p:'#fff9c4',a:'#ff4d4d',x:'#2d0000',r:'255px 15px 225px 15px/15px 225px 15px 255px',e:'2px solid #2d2d2d',s:'4px 4px 0 #2d2d2d',f:'Nanum Pen Script,Comic Sans MS,cursive',g:'transform:rotate(2deg)',m:'phone',c:['#ff4d4d','#2d5da1']},
  85:{b:'#e0e5ec',t:'#3d4852',p:'#e0e5ec',a:'#e0e5ec',x:'#5a52d5',r:22,s:'7px 7px 14px #a3b1c6,-7px -7px 14px #fff',m:'phone',c:['#6c63ff','#cfd6e0']},
  86:{b:'#f5f5f5',t:'#242424',p:'#fff',a:'#0f6cbd',x:'#fff',r:4,s:'0 2px 6px #0002',m:'sys',c:['#0f6cbd','#ebf3fc','#107c10']},
  87:{b:'#f1f1f1',t:'#303030',p:'#fff',a:'#303030',x:'#fff',r:10,s:'0 1px 2px #0003',m:'sys',c:['#303030','#cdfee1','#ffd6a4']},
  88:{b:'#f8f8f8',t:'#222',p:'#fff',a:'#1473e6',x:'#fff',r:999,e:'1px solid #d5d5d5',m:'sys',c:['#1473e6','#e6e6e6','#2d9d78']},
  89:{b:'#fff',t:'#131313',p:'#f3f3f3',a:'#3b63fb',x:'#fff',r:999,m:'sys',c:['#3b63fb','#ffbcb4','#b8e6c9']}
};
// 20~37번은 배치가 핵심이라 화면 스케치로 그린다
const WIRE = {20:'hero',21:'form',22:'features',23:'minimal',24:'social',25:'demo',26:'trust',27:'story',28:'dense',29:'heat',30:'kpi',31:'live',32:'drill',33:'compare',34:'forecast',35:'funnel',36:'finance',37:'sales'};
const GREY = {o:'#fff',b:'#fff',t:'#1c1c1c',p:'#2563eb',s:'#93b4f5',a:'#f97316',l:'#e3e6ec'};

function mini(id, o = {}) {
  if (WIRE[id] && !o.head) return wire(WIRE[id], GREY);
  const k = {...(LOOK[id] || {b:'#fff',t:'#111',p:'#f1f1f1',a:'#111',x:'#fff',r:8}), ...o};
  const box = `border:${k.e || 0};border-radius:${typeof k.r === 'number' ? k.r + 'px' : k.r};box-shadow:${k.s || 'none'};`;
  const rad = typeof k.r === 'number' ? Math.min(k.r, 30) + 'px' : '999px';
  const btn = `<u style="background:${k.a};color:${k.x};border:${k.e || 0};border-radius:${rad};${k.s && !/#fff|inset/.test(k.s) && o.b ? '' : `box-shadow:${k.s || 'none'};`}${o.b ? '' : k.q || ''}">${k.lab && !o.b ? k.lab : '시작하기'}</u>`;
  const head = k.head || '디자인';
  const pan = (css = '', inner = '<s></s><s></s><s></s>') => `<span style="background:${k.p};${box}${css}">${inner}</span>`;
  const B = `<b style="${k.h || ''}">${head}</b>`;
  let body;
  const m = o.b ? (k.m === 'big' ? 'big' : '') : k.m;
  if (m === 'bento') body = `<div class="bento">${pan('grid-area:1/1/3/2', B)}${pan()}${pan(`background:${k.a}`, '')}${pan('grid-area:3/1/4/3', '<s></s><s></s>')}</div>`;
  else if (m === 'chat') body = `<div class="chat">${pan('align-self:flex-start', '무엇을 도와드릴까요?')}<u style="background:${k.a};color:#fff;border-radius:14px;align-self:flex-end">발표 자료 만들어줘</u>${pan('align-self:stretch', '<s></s><s></s>')}</div>`;
  else if (m === 'orb') body = `<em class="orb"></em>`;
  else if (m === 'wave') body = `<em class="wave">${[14,30,52,76,44,88,60,34,70,46,24,12].map(h => `<i style="height:${h}%;background:${k.p}"></i>`).join('')}</em>`;
  else if (m === 'cube') body = `<div>${B}<p><s></s><s></s></p>${btn}</div><svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="34" ry="7" fill="#0002"/><path d="M50 14 84 32 50 50 16 32Z" fill="#fafafa"/><path d="M16 32 50 50V86L16 68Z" fill="#bdbdbd"/><path d="M84 32 50 50V86L84 68Z" fill="#8f8f8f"/><path d="M8 60Q2 80 40 95M34 90l7 5-8 3" fill="none" stroke="#e4572e" stroke-width="2.5"/></svg>`;
  else if (m === 'kinetic') body = `<em class="kin">${[...'움직이는글자'].map((c, i) => `<i style="transform:translateY(${[8,-10,5,-16,12,-4][i]}px) rotate(${[-12,8,-5,14,-9,6][i]}deg)">${c}</i>`).join('')}</em>`;
  else if (m === 'mag') body = `<div>${B}<p><s></s><s></s><s></s><s></s></p></div><div style="border-left:1px solid;padding-left:10px;font:italic 15px/1.35 Georgia,serif">“여백도 문장이다”<s style="margin-top:9px"></s><s></s></div>`;
  else if (m === 'phone') body = `<div>${B}<p><s></s><s></s></p>${btn}</div><span class="phone" style="background:${k.p};${box}${k.g || ''}"><i style="background:${k.c[0]};height:38px"></i><s></s><s></s><i style="background:${k.c[1]}"></i></span>`;
  else if (m === 'sys') body = `<div>${B}<p><s></s><s></s></p>${btn}</div><span class="sys" style="background:${k.p};border:${k.e || 0};border-radius:${Math.min(k.r, 12)}px;box-shadow:${k.s || 'none'}">${k.c.map(z => `<i><em style="background:${z}"></em><s></s></i>`).join('')}</span>`;
  else if (m === 'big' && !o.head) body = `<em class="huge">Aa</em>`;
  else body = `<div>${B}<p><s></s><s></s></p>${btn}</div>${o.chart ? pan('background:' + (o.p) + '', o.chart) : pan(k.g || '')}`;
  return `<div class="mini${o.b ? ' comp' : ''}" aria-hidden="true" style="background:${k.b};color:${k.t};font-family:${k.f || 'inherit'}">${k.d && !o.b ? `<em class="dec" style="background:${k.d}"></em>` : ''}${body}</div>`;
}

// ---- 화면 스케치 (200 x 120) ----
const R_ = (x, y, w, h, f, r = 2, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const C_ = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const P_ = (d, c, w = 2, f = 'none', e = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const T_ = (x, y, s, f, z = 9, e = '') => `<text x="${x}" y="${y}" fill="${f}" font-size="${z}" font-weight="700" font-family="sans-serif" ${e}>${s}</text>`;
const seq = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
function wire(kind, c) {
  const bar = R_(0,0,200,11,c.l,0) + C_(8,5.5,2.5,c.p) + R_(150,4,14,3,c.t,1,'opacity=".4"') + R_(170,3,22,5,c.a,2);
  const ln = (x, y, w, o = .35) => R_(x,y,w,3,c.t,1.5,`opacity="${o}"`);
  const H = (x, y, w) => R_(x,y,w,7,c.t,2);
  const W = {
    hero: () => bar + R_(0,11,200,109,c.p,0) + C_(158,66,34,c.s) + C_(158,66,20,c.a) + R_(14,42,78,8,c.o) + R_(14,55,58,8,c.o) + R_(14,69,66,3,c.o,1,'opacity=".7"') + R_(14,82,38,13,c.a,3),
    form: () => bar + H(14,28,70) + ln(14,41,62) + ln(14,48,52) + R_(14,60,30,4,c.p) + R_(14,69,44,4,c.p) + R_(108,22,78,88,c.b,4,`stroke="${c.p}" stroke-width="1.5"`) + seq(3, i => R_(116,32+i*17,62,11,c.l,2)) + R_(116,86,62,15,c.a,3),
    features: () => bar + H(60,18,80) + seq(6, i => { const x = 14+(i%3)*59, y = 34+(i/3|0)*41; return R_(x,y,54,36,i === 4 ? c.p : c.l,3) + C_(x+10,y+11,5,i === 4 ? c.b : i%2 ? c.a : c.p) + R_(x+6,y+21,36,3,i === 4 ? c.b : c.t,1,'opacity=".6"') + R_(x+6,y+27,26,3,i === 4 ? c.b : c.t,1,'opacity=".35"'); }),
    minimal: () => C_(100,22,5,c.p) + H(50,42,100) + H(66,54,68) + ln(62,70,76) + R_(80,84,40,14,c.a,3),
    social: () => bar + H(56,18,88) + seq(5, i => R_(18+i*34,32,26,7,c.t,2,'opacity=".18"')) + seq(3, i => R_(14+i*59,48,54,62,c.l,4) + C_(26+i*59,60,6,[c.p,c.a,c.s][i]) + T_(36+i*59,63,'★★★★★',c.a,6.5) + ln(20+i*59,74,42,.6) + ln(20+i*59,81,38) + ln(20+i*59,88,30)),
    demo: () => bar + H(14,18,64) + R_(24,32,152,80,c.l,5) + R_(30,39,34,66,c.p,3) + R_(70,39,100,38,c.b,3) + P_('M76 70 96 56 114 63 134 47 162 53',c.a,3) + R_(70,83,47,22,c.b,3) + R_(123,83,47,22,c.s,3) + P_('M138 70v17l5-4 4 8 3-2-4-7h6z',c.b,1,c.t),
    trust: () => bar + H(14,24,82) + ln(14,37,70) + ln(14,44,58) + R_(14,56,36,12,c.a,3) + P_('M152 20 180 30V52Q180 74 152 86 124 74 124 52V30Z',c.p,2,c.p) + P_('M140 52l9 10 17-20',c.b,5) + seq(4, i => R_(14+i*46,94,38,17,c.l,3) + C_(24+i*46,102.5,5,c.s) + ln(32+i*46,101,15)),
    story: () => R_(0,0,200,40,c.p,0) + R_(0,40,200,40,c.b,0) + R_(0,80,200,40,c.s,0) + C_(38,20,13,c.a) + R_(66,14,84,6,c.o) + R_(66,24,60,3,c.o,1,'opacity=".7"') + R_(130,48,54,24,c.l,3) + H(20,52,70) + ln(20,64,88) + C_(38,100,13,c.b) + R_(66,94,84,6,c.t) + ln(66,104,60) + P_('M38 33Q100 44 155 48M155 72Q100 80 40 87',c.a,1.8,'none','stroke-dasharray="3 4"'),
    dense: () => R_(0,0,22,120,c.t,0) + seq(6, i => R_(6,10+i*15,10,6,i ? c.b : c.a,1.5,i ? 'opacity=".45"' : '')) + seq(4, i => R_(27+i*43,6,39,22,c.l,2) + ln(31+i*43,10,16) + T_(31+i*43,24,['84','3.4','62','19'][i],c.t,9)) + R_(27,33,99,46,c.l,2) + P_('M32 72 48 60 64 65 82 48 100 53 121 40',c.p,2.4) + P_('M32 74 48 69 64 71 82 63 100 66 121 58',c.a,1.6) + R_(131,33,64,46,c.l,2) + seq(6, i => R_(137+i*9,72-[14,26,19,32,23,29][i],6,[14,26,19,32,23,29][i],i === 3 ? c.a : c.p,1)) + R_(27,84,168,31,c.l,2) + seq(3, i => ln(32,89+i*9,40,.5) + ln(84,89+i*9,26) + ln(126,89+i*9,30) + R_(174,88+i*9,14,5,i ? c.s : c.p,2)),
    heat: () => seq(60, i => { const x = i%10, y = i/10|0, v = Math.max(.08, 1 - Math.hypot(x-6.2,(y-2.4)*1.4)/6); return R_(12+x*18,10+y*17,16,15,v > .72 ? '#ef4444' : v > .5 ? '#f59e0b' : v > .3 ? '#7dc3f5' : '#2b7fd6',2,`opacity="${(.45+v*.55).toFixed(2)}"`); }),
    kpi: () => seq(3, i => R_(10+i*62,12,56,48,i ? c.l : c.p,4) + T_(18+i*62,42,['92%','4.8억','+17'][i],i ? c.t : c.b,16) + R_(18+i*62,20,24,3,i ? c.t : c.b,1,'opacity=".5"') + P_(`M${18+i*62} 53l8-4 8 2 9-6 8 1`,i ? c.a : c.b,1.6)) + R_(10,68,180,42,c.l,4) + P_('M18 100 46 92 74 95 104 82 136 85 180 74',c.p,3),
    live: () => R_(0,0,200,120,'#0f172a',0) + seq(3, i => R_(10+i*62,10,56,22,'#1e293b',3) + C_(21+i*62,21,5,['#22c55e','#ffa500','#ff3b3b'][i]) + C_(21+i*62,21,8,'none',`stroke="${['#22c55e','#ffa500','#ff3b3b'][i]}" opacity=".5"`) + R_(33+i*62,19,24,4,'#cbd5e1')) + R_(10,38,180,72,'#1e293b',3) + P_('M14 84h22l6-18 8 34 7-24 5 8h28l6-26 8 40 7-22 4 8h30l5-14 6 14h26',"#22c55e",2) + C_(186,84,3.5,'#fff'),
    drill: () => R_(10,8,180,12,c.l,2) + T_(15,17,'전국 › 수도권 › 서울',c.t,7.5) + R_(10,28,54,82,c.p,3) + P_('M66 68h12',c.t,2) + seq(3, i => R_(80,28+i*28,46,25,i === 1 ? c.p : c.s,3)) + P_('M128 68h12',c.t,2) + seq(5, i => R_(142,28+i*16.8,48,14,i === 2 ? c.a : c.l,2)),
    compare: () => P_('M100 10V110',c.t,1,'none','opacity=".3" stroke-dasharray="3 3"') + T_(14,19,'A',c.p,12) + T_(178,19,'B',c.a,12) + seq(5, i => { const a = [70,52,64,38,58][i], b = [48,66,40,60,44][i]; return R_(96-a,28+i*17,a,11,c.p,2) + R_(104,28+i*17,b,11,c.a,2); }),
    forecast: () => ln(10,108,180,.4) + P_('M112 58 142 34 190 10V74L142 66Z',c.a,0,c.a,'opacity=".22"') + P_('M12 96 34 84 56 88 84 66 112 58',c.p,3) + P_('M112 58 142 50 190 38',c.a,3,'none','stroke-dasharray="5 5"') + P_('M112 16V106',c.t,1,'none','opacity=".35"') + T_(82,16,'오늘',c.t,8),
    funnel: () => seq(4, i => { const w = [170,120,78,42][i]; return R_(100-w/2,12+i*26,w,21,[c.p,c.p,c.s,c.a][i],3,i === 1 ? 'opacity=".75"' : '') + T_(100,26+i*26,['100%','62%','31%','12%'][i],i === 2 ? c.t : '#fff',9,'text-anchor="middle"'); }),
    finance: () => R_(10,8,86,30,c.l,3) + T_(16,30,'+12.4%','#15803d',14) + R_(104,8,86,30,c.l,3) + T_(110,30,'-3.1%','#dc2626',14) + seq(5, i => R_(10,46+i*13,180,11,i%2 ? c.b : c.l,1) + ln(15,50+i*13,46,.6) + ln(110,50+i*13,24) + R_(158,50+i*13,26,3,i%3 ? '#15803d' : '#dc2626',1)),
    sales: () => seq(4, i => R_(8+i*47,8,43,104,c.l,3) + R_(13+i*47,14,24,4,c.t,1) + seq([4,3,2,3][i], j => R_(12+i*47,24+j*21,35,17,c.b,2) + R_(12+i*47,24+j*21,3,17,['#2563eb','#f97316','#dc2626','#16a34a'][i],1) + ln(19+i*47,29+j*21,22,.5) + ln(19+i*47,35+j*21,14))),
    docs: () => bar + R_(0,11,46,109,c.l,0) + seq(7, i => R_(8,20+i*12,[28,22,26,18,24,20,26][i],3,i === 2 ? c.p : c.t,1,i === 2 ? '' : 'opacity=".4"')) + R_(58,18,130,12,c.b,3,`stroke="${c.p}" stroke-width="1.5"`) + C_(66,24,2.5,'none',`stroke="${c.p}" stroke-width="1.5"`) + H(58,40,70) + seq(4, i => ln(58,54+i*8,[126,118,122,70][i])) + R_(58,90,130,20,c.t,3) + R_(64,96,50,3,c.a) + R_(64,102,34,3,c.s),
    gallery: () => bar + H(12,17,60) + R_(12,30,58,50,c.p,2) + R_(12,84,58,28,c.s,2) + R_(74,30,54,28,c.a,2) + R_(74,62,54,50,c.l,2) + R_(132,30,56,62,c.s,2) + R_(132,96,56,16,c.p,2) + C_(41,55,11,c.b,'opacity=".6"') + P_('M76 108 92 84 104 96 114 80 126 108Z',c.p,0,c.p,'opacity=".6"'),
    listing: () => bar + R_(12,18,176,14,c.b,4,`stroke="${c.p}" stroke-width="1.5"`) + C_(21,25,3,'none',`stroke="${c.p}" stroke-width="1.5"`) + seq(4, i => R_(12,40+i*19,40,11,i ? c.l : c.p,5)) + seq(4, i => R_(60,38+i*20,128,17,c.l,3) + R_(63,41+i*20,16,11,[c.p,c.s,c.a,c.p][i],2) + ln(84,42+i*20,54,.65) + ln(84,48+i*20,36) + R_(162,42+i*20,20,8,c.a,3)),
    live2: () => bar + R_(12,18,112,92,c.l,3) + P_('M20 96 48 70 70 80 92 46 116 32',c.p,3,'none','stroke-dasharray="1 5"') + C_(20,96,5,c.s) + C_(116,32,6,c.a) + C_(116,32,10,'none',`stroke="${c.a}"`) + seq(4, i => R_(132,18+i*24,56,19,c.l,3) + C_(141,27.5+i*24,4,i ? c.s : c.a) + ln(150,24+i*24,30,.6) + ln(150,30+i*24,20)),
    immersive: () => R_(0,0,200,120,c.b,0) + C_(100,62,46,'none',`stroke="${c.p}" stroke-width="1"`) + C_(100,62,30,c.s,'opacity=".55"') + C_(92,54,16,c.p,'opacity=".7"') + P_('M34 82Q100 122 168 44',c.a,2) + C_(168,44,4,c.a) + seq(14, i => C_((i*53)%196+2,(i*37)%112+4,1.1,c.t,'opacity=".7"')) + R_(10,10,42,18,'none',3,`stroke="${c.p}"`) + ln(15,17,24,.8) + R_(148,92,42,18,'none',3,`stroke="${c.a}"`) + ln(153,99,26,.8)
  };
  const bg = kind === 'live' ? '' : R_(0,0,200,120,c.b,0);
  return `<svg class="wire" viewBox="0 0 200 120" aria-hidden="true">${bg}${(W[kind] || W.hero)()}</svg>`;
}
// 추천 구성 문구에서 스케치 종류를 고른다
function patKind(p) {
  const [a, z = ''] = p.split(' + ');
  if (/Data-Dense|Drill/.test(p)) return 'dense';
  if (/^Real-Time/.test(a)) return 'live';
  if (/Documentation|FAQ|Newsletter/.test(p)) return 'docs';
  if (/^Portfolio|^Showcase/.test(a)) return 'gallery';
  if (/^Immersive/.test(a)) return 'immersive';
  if (/^(Interactive|Product Demo)/.test(a) || /Demo/.test(z)) return 'demo';
  if (/^Conversion/.test(a)) return 'form';
  if (/^(Trust|Enterprise)/.test(a)) return 'trust';
  if (/^(Social|Community|Product Review)/.test(a)) return 'social';
  if (/^(Story|Scroll)/.test(a)) return 'story';
  if (/^Minimal/.test(a)) return 'minimal';
  if (/^Data/.test(a)) return 'kpi';
  if (/^Market/.test(a)) return 'listing';
  if (/^Feature/.test(a)) return {'Data':'kpi','Real-Time':'live2','Social Proof':'social'}[z] || 'features';
  return 'hero';
}

// ---- 차트 그림 (200 x 110). i 글자색 ----
function chartArt(id, ink = 'currentColor', main = '#2563eb', hot = '#ef4444') {
  const G = '#22a06b', Y = '#f2a60d', S = '#93b4f5';
  const ax = P_('M16 8V98H192', ink, 1.2, 'none', 'opacity=".45"');
  const t = (x, y, s, z = 9, f = ink, e = '') => T_(x, y, s, f, z, e);
  const arc = (cx, cy, r1, r2, a, b, f) => { const p = (r, d) => { const q = (d-90)*Math.PI/180; return `${(cx+r*Math.cos(q)).toFixed(1)} ${(cy+r*Math.sin(q)).toFixed(1)}`; }, L = b-a > 180 ? 1 : 0; return `<path d="M${p(r2,a)}A${r2} ${r2} 0 ${L} 1 ${p(r2,b)}L${p(r1,b)}A${r1} ${r1} 0 ${L} 0 ${p(r1,a)}Z" fill="${f}"/>`; };
  const A = [
    () => ax + P_('M20 84 50 70 80 74 112 48 144 52 186 18V98H20Z', main, 0, main, 'opacity=".2"') + P_('M20 84 50 70 80 74 112 48 144 52 186 18', main, 3.5) + C_(186,18,4.5,main),
    () => ax + seq(5, i => R_(26+i*33,98-[78,60,46,32,18][i],22,[78,60,46,32,18][i],i ? S : main,2)),
    () => arc(100,55,26,48,0,165,main) + arc(100,55,26,48,165,250,Y) + arc(100,55,26,48,250,316,G) + arc(100,55,26,48,316,360,S) + t(100,59,'46%',12,ink,'text-anchor="middle"'),
    () => ax + [[30,86,4],[46,76,6],[58,80,4],[70,64,8],[88,66,5],[98,50,10],[118,54,5],[130,38,7],[150,40,12],[172,22,6]].map(d => C_(d[0],d[1],d[2],main,'opacity=".65"')).join(''),
    () => seq(40, i => { const x = i%8, y = i/8|0, v = [.1,.2,.4,.7,.9,.6,.3,.1][x] * [.5,.8,1,.9,.4][y]; return R_(16+x*21.5,8+y*19.5,19.5,17.5,v > .6 ? hot : v > .35 ? Y : v > .15 ? '#8fc6ee' : main,2); }),
    () => ['M70 8 92 4 104 16 98 30 78 32 66 22Z','M104 16 126 10 138 26 128 42 100 34 98 30Z','M66 22 78 32 74 54 52 56 48 38Z','M78 32 100 34 128 42 122 62 92 66 74 54Z','M52 56 74 54 92 66 84 88 58 92 46 74Z','M92 66 122 62 136 80 112 100 84 88Z'].map((d, i) => P_(d, '#fff', 1.5, [S,main,'#c6d7fb','#5b87ee','#2563eb','#a9c1f7'][i])).join('') + C_(112,28,7,hot,'opacity=".8"') + C_(72,76,4.5,hot,'opacity=".8"') + C_(66,104,3.5,S),
    () => seq(4, i => { const w = [168,120,78,40], a = w[i], b = w[i+1] || 26, y = 7+i*25; return P_(`M${100-a/2} ${y}H${100+a/2}L${100+b/2} ${y+22}H${100-b/2}Z`, main, 0, main, `opacity="${1-i*.2}"`) + t(100,y+15,['100%','71%','46%','24%'][i],9,'#fff','text-anchor="middle"'); }),
    () => arc(100,88,46,70,-90,-30,hot) + arc(100,88,46,70,-30,30,Y) + arc(100,88,46,70,30,90,G) + P_('M100 88 134 46', ink, 3.5) + C_(100,88,6,ink) + t(100,108,'78%',11,ink,'text-anchor="middle"'),
    () => ax + P_('M112 56 150 30 188 8V72L150 64Z', Y, 0, Y, 'opacity=".28"') + P_('M20 88 44 76 66 80 90 62 112 56', main, 3.5) + P_('M112 56 150 46 188 36', '#d97b00', 3.5, 'none', 'stroke-dasharray="6 5"'),
    () => ax + P_('M20 70 40 64 60 68 80 62 100 66 116 20 132 66 152 60 186 64', main, 3) + C_(116,20,5,hot) + C_(116,20,10,'none',`stroke="${hot}" stroke-width="2"`) + t(131,20,'!',14,hot),
    () => [[14,8,88,94,main],[104,8,82,46,G],[104,56,44,46,Y],[150,56,36,22,hot],[150,80,36,22,S]].map(d => R_(d[0],d[1],d[2],d[3],d[4],1)).join('') + P_('M14 66H102M62 66V102', '#fff', 1.6),
    () => P_('M26 26C90 26 100 18 172 18', main, 26, 'none', 'opacity=".5" style="stroke-linecap:butt"') + P_('M26 48C90 48 100 60 172 60', G, 16, 'none', 'opacity=".5" style="stroke-linecap:butt"') + P_('M26 82C90 82 100 74 172 74', Y, 12, 'none', 'opacity=".6" style="stroke-linecap:butt"') + P_('M26 95C90 95 100 97 172 97', hot, 12, 'none', 'opacity=".5" style="stroke-linecap:butt"') + R_(20,12,7,44,ink) + R_(20,76,7,26,ink) + R_(172,5,7,26,ink) + R_(172,52,7,28,ink) + R_(172,91,7,12,ink),
    () => ax + [[22,50,48,'#2196f3'],[52,30,20,'#4caf50'],[82,18,12,'#4caf50'],[112,18,26,'#f44336'],[142,44,12,'#f44336']].map(d => R_(d[0],d[1],24,d[2],d[3],1)).join('') + R_(172,56,20,42,'#0d47a1',1),
    () => { const p = r => seq(5, i => { const a = (i*72-90)*Math.PI/180, q = Array.isArray(r) ? r[i] : r; return `${i ? 'L' : 'M'}${(100+q*Math.cos(a)).toFixed(1)} ${(58+q*Math.sin(a)).toFixed(1)}`; }) + 'Z'; return [16,32,48].map(r => P_(p(r), ink, 1, 'none', 'opacity=".35"')).join('') + P_(p([44,30,40,24,38]), main, 2.5, main, 'fill-opacity=".25"') + P_(p([26,42,24,40,20]), Y, 2.5, Y, 'fill-opacity=".2"'); },
    () => ax + [[30,60,20,48,84,1],[52,44,24,36,72,1],[74,40,22,32,66,0],[96,50,20,42,78,0],[118,36,30,24,72,1],[140,24,22,14,54,1],[162,28,18,20,56,0]].map(d => P_(`M${d[0]+6} ${d[3]}V${d[4]}`, d[5] ? '#26a69a' : '#ef5350', 1.6) + R_(d[0],d[1],12,d[2],d[5] ? '#26a69a' : '#ef5350',1)).join(''),
    () => P_('M100 54 48 26M100 54 46 82M100 54 152 28M100 54 158 78M48 26 88 12M152 28 158 78M46 82 90 98M100 54 90 98', '#90a4ae', 1.8) + C_(100,54,12,main) + C_(48,26,8,Y) + C_(46,82,7,G) + C_(152,28,9,hot) + C_(158,78,7,Y) + C_(88,12,5,S) + C_(90,98,5,S),
    () => ax + [[34,28,30,12,88,46],[86,18,40,8,80,34],[138,44,28,30,92,60]].map(d => P_(`M${d[0]+14} ${d[3]}V${d[4]}M${d[0]+7} ${d[3]}h14M${d[0]+7} ${d[4]}h14`, '#1976d2', 1.6) + R_(d[0],d[1],28,d[2],'#bbdefb',1,'stroke="#1976d2" stroke-width="1.6"') + P_(`M${d[0]} ${d[5]}h28`, '#d32f2f', 3)).join('') + C_(152,18,3,'#f44336'),
    () => seq(3, i => { const y = 14+i*32, v = [130,92,150][i]; return R_(14,y,62,20,'#ffcdd2',1) + R_(76,y,56,20,'#fff0a8',1) + R_(132,y,54,20,'#c8e6c9',1) + R_(14,y+6.5,v,7,'#1976d2',1) + R_([146,120,150][i],y-2,3.5,24,ink,1); }),
    () => seq(100, i => R_(53+(i%10)*9.6,7+(i/10|0)*9.6,7.8,7.8,i < 46 ? main : i < 72 ? Y : i < 88 ? G : S,1)),
    () => arc(100,55,0,16,0,359.9,'#17408f') + arc(100,55,17,32,0,170,main) + arc(100,55,17,32,172,270,G) + arc(100,55,17,32,272,358,'#c98500') + [[0,80,'#6d97f3'],[82,170,'#8fb0f7'],[172,220,'#66c79b'],[222,270,'#8ed8b7'],[272,358,'#f5c04f']].map(d => arc(100,55,33,49,d[0],d[1],d[2])).join(''),
    () => P_('M50 55H76M76 24V86M76 24H92M76 55H92M76 86H92M136 24H150M150 14V36M150 14H160M150 36H160', '#90a4ae', 1.8) + R_(12,43,40,24,'#2563eb',3) + R_(92,14,46,20,'#2563eb',3) + R_(92,45,46,20,'#ef4444',3) + R_(92,76,46,20,'#7ea2f4',3) + R_(160,6,28,16,S,3) + R_(160,28,28,16,'#f7a6a6',3) + t(32,59,'결과',9,'#fff','text-anchor="middle"') + t(115,28,'원인 1',8.5,'#fff','text-anchor="middle"') + t(115,59,'원인 2',8.5,'#fff','text-anchor="middle"') + t(115,90,'원인 3',8.5,'#10234f','text-anchor="middle"'),
    () => P_('M60 74V14M60 74 172 82M60 74 24 100', ink, 1.4, 'none', 'opacity=".6"') + seq(5, i => P_(`M${54-i*6} ${78+i*4}Q${90-i*5} ${34+i*7} ${118-i*4} ${62+i*5}T${170-i*6} ${44+i*8}`, ['#2563eb','#3f8fd2','#4cb38a','#e0a52a','#ef4444'][i], 2.2)) + C_(120,28,4,hot) + C_(98,38,3,Y) + C_(146,24,3.5,main),
    () => R_(8,6,184,98,'#0d1512',4) + seq(4, i => P_(`M8 ${24+i*20}H192`, '#2b3a33', 1)) + P_('M12 80 30 70 46 76 62 54 80 62 98 44 116 56 136 36 154 48 176 26V98H12Z', '#00c853', 0, '#00c853', 'opacity=".3"') + P_('M12 80 30 70 46 76 62 54 80 62 98 44 116 56 136 36 154 48 176 26', '#00ff6a', 2.6) + C_(176,26,4,'#fff') + C_(176,26,8,'none','stroke="#00ff6a" stroke-width="1.6"'),
    () => t(44,48,'친절해요',24,'#15803d') + t(24,78,'빨라요',18,'#22a05a') + t(92,82,'비싸요',21,'#dc2626') + t(20,24,'보통',12,'#7b8798') + t(134,24,'편리해요',14,'#22a05a') + t(156,62,'느려요',13,'#dc2626') + t(66,102,'평범해요',11,'#7b8798'),
    () => P_('M34 55H74M92 55H126M142 55H170', '#10b981', 6) + P_('M84 46Q104 8 128 44', '#f59e0b', 2, 'none', 'stroke-dasharray="4 3"') + P_('M82 64Q60 100 32 64', '#f59e0b', 2, 'none', 'stroke-dasharray="4 3"') + C_(26,55,11,ink) + R_(68,43,28,24,'#10b981',5) + R_(120,43,28,24,'#ef4444',5) + C_(178,55,10,ink) + t(134,84,'병목',10,'#dc2626','text-anchor="middle"')
  ];
  return `<svg class="ch" viewBox="0 0 200 110" aria-hidden="true">${A[id-1]()}</svg>`;
}
