{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hexOk=h=>typeof h==='string'&&/^#[0-9a-f]{6}$/i.test(h);
const toRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toHex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const hsl=h=>{const [r,g,b]=toRgb(h).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let s=0,H=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H*=60}return{h:H,s,l}};
const COLOURS=[['black','#151515',1],['charcoal','#36454f',1],['grey','#808489',1],['light grey','#c9c9c9',1],['light grey','#b0b1b3',1],['dark grey','#4a4a4a',1],['black','#2a2a2a',1],['grey','#9a9b9d',1],['navy','#1c2638',1],['light pink','#f9cdd6',0],['white','#f8f8f6',1],['off-white','#f1ede3',1],['cream','#f3e5c0',1],['beige','#d8c3a0',1],['khaki','#b9a47a',1],['tan','#c08a5b',1],['camel','#b5835a',1],['brown','#6b4226',1],['chocolate','#3f2a1d',1],['navy','#1f2a44',1],['denim blue','#3b5b85',1],['light denim','#86a2c4',1],['light blue','#b4c6e4',1],['steel blue','#5f7fa3',0],['dusty rose','#c99a9e',0],['mauve','#a87c93',0],['olive','#6b6b2a',1],['royal blue','#2851c7',0],['cobalt','#1c3f9e',0],['sky blue','#8ec5ea',0],['teal','#1f7a7a',0],['turquoise','#3cc7c0',0],['mint','#a8e6cf',0],['army green','#4b5320',1],['sage','#9caf88',0],['emerald','#1f8a5b',0],['bottle green','#0f4d36',0],['mustard','#d4a017',0],['yellow','#f2d33c',0],['orange','#f08a24',0],['rust','#b0482a',0],['coral','#ff6f61',0],['peach','#f6b49b',0],['red','#c8102e',0],['maroon','#6d1a2a',0],['wine','#722f37',0],['blush pink','#e9bab4',0],['pink','#f4a6c0',0],['hot pink','#e0457b',0],['lavender','#b9a6db',0],['lilac','#c8a2c8',0],['purple','#6a3d9a',0],['plum','#4b2142',0],['magenta','#c2185b',0],['gold','#c9a227',0],['lime green','#9acd32',0],['leaf green','#4caf50',0],['indigo','#3f3a8f',0]];
const nameOf=h=>{const [r,g,b]=toRgb(h);let best=COLOURS[0],bd=1e12;for(const c of COLOURS){const [R,G,B]=toRgb(c[1]);const rm=(r+R)/2;const d=(2+rm/256)*((r-R)**2)+4*((g-G)**2)+(2+(255-rm)/256)*((b-B)**2);if(d<bd){bd=d;best=c}}return best};
const INFO=new Map();
const info=h=>{let v=INFO.get(h);if(!v){const c=nameOf(h),x=hsl(h);v={...x,name:c[0],neutral:!!c[2]||x.s<.13||x.l<.11||x.l>.94};INFO.set(h,v)}return v};
const CATS={top:{label:'Tops',one:'Top',types:['shirt','tee','top','kurta','kurti','polo','blouse','sweater','sports top']},bottom:{label:'Bottoms',one:'Bottom',types:['jeans','trousers','chinos','shorts','skirt','leggings','palazzo','track pants','salwar','dhoti']},one:{label:'Dresses & sarees',one:'Dress or saree',types:['dress','saree','jumpsuit','lehenga','gown']},layer:{label:'Layers',one:'Layer',types:['jacket','blazer','cardigan','hoodie','dupatta','shawl']},shoes:{label:'Shoes',one:'Shoes',types:['sneakers','sports shoes','formal shoes','loafers','flats','heels','sandals','juttis','chappals']},acc:{label:'Accessories',one:'Accessory',types:['watch','bag','belt','sunglasses','earrings','necklace','bangles','cap','scarf','tie']}};
const OCC=['casual','college','office','gym','party','festive','date'];
const OCCL={casual:'Everyday',college:'College',office:'Office',gym:'Gym',party:'Party',festive:'Festive',date:'Date'};
const PATS=['solid','striped','checked','printed','denim'];
const SEAS=['all','summer','winter'];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ol=o=>OCCL[o]||cap(o||'');
const WASHO=[[1,'After every wear'],[2,'After 2 wears'],[3,'After 3 wears'],[5,'After 5 wears'],[0,'Never: shoes, bags, watches']];
const washDef=it=>{const t=it.type||'';if(it.cat==='shoes'||it.cat==='acc')return 0;if(it.cat==='layer')return t==='dupatta'?2:t==='hoodie'?3:4;if(it.cat==='bottom')return t==='jeans'?3:['trousers','chinos','skirt','palazzo'].includes(t)?2:1;return 1};
const washEvery=it=>typeof it.wash==='number'&&it.wash>=0?it.wash:washDef(it);
const HER=[['White linen shirt','top','shirt','#f2f0ec','solid',['casual','office','college'],'her-linen-shirt'],['Blue embroidered kurta','top','kurta','#1c3f9e','solid',['festive','college','office'],'her-blue-kurta'],['Mustard printed kurti','top','kurti','#d59a17','printed',['festive','casual','college'],'her-mustard-kurti'],['Black fitted top','top','top','#181817','solid',['party','date','casual'],'her-black-top'],['Floral midi dress','one','dress','#e9bab4','printed',['date','party','casual'],'her-floral-dress'],['Maroon silk saree','one','saree','#761829','solid',['festive'],'her-maroon-saree'],['Light blue jeans','bottom','jeans','#89a8c3','denim',['casual','college','date'],'her-blue-jeans'],['Beige linen trousers','bottom','trousers','#d6c6a8','solid',['office','college','casual','festive'],'her-beige-trousers'],['Black midi skirt','bottom','skirt','#191919','solid',['party','date','office'],'her-black-skirt'],['Olive utility jacket','layer','jacket','#65674a','solid',['casual','college'],'her-olive-jacket'],['White sneakers','shoes','sneakers','#f4f4f2','solid',['casual','college','gym'],'her-white-sneakers'],['Tan flat sandals','shoes','sandals','#b67546','solid',['festive','casual','date','office'],'her-tan-sandals'],['Black gym leggings','bottom','leggings','#1b1b1b','solid',['gym','casual'],'her-black-leggings'],['Lilac sports tee','top','sports top','#c6b6db','solid',['gym','casual'],'her-lilac-sports-tee'],['Tan leather tote','acc','bag','#b68966','solid',['college','office','casual','date'],'her-tan-tote']];
const HIS=[['White oxford shirt','top','shirt','#f3f3f5','solid',['office','college','date'],'his-white-oxford'],['Blue striped shirt','top','shirt','#a9c3e7','striped',['office','college'],'his-blue-stripe'],['Black crew tee','top','tee','#191919','solid',['casual','college','gym','party'],'his-black-tee'],['Mustard tee','top','tee','#e4a615','solid',['casual','college'],'his-mustard-tee'],['Cream kurta','top','kurta','#e8e1d4','solid',['festive'],'his-cream-kurta'],['Grey blazer','layer','blazer','#595756','solid',['office','party','date'],'his-grey-blazer'],['Navy chinos','bottom','chinos','#22293c','solid',['office','college','date'],'his-navy-chinos'],['Indigo jeans','bottom','jeans','#1b2534','denim',['casual','college','date','party'],'his-indigo-jeans'],['Khaki shorts','bottom','shorts','#b39b78','solid',['casual','gym'],'his-khaki-shorts'],['Maroon trousers','bottom','trousers','#572427','solid',['festive','party'],'his-maroon-trousers'],['White sneakers','shoes','sneakers','#f4f4f2','solid',['casual','college','gym'],'his-white-sneakers'],['Brown loafers','shoes','formal shoes','#482719','solid',['office','festive','date','party'],'his-brown-loafers'],['Grey joggers','bottom','track pants','#b6b6b8','solid',['gym','casual'],'his-grey-joggers'],['Steel watch','acc','watch','#dad9d6','solid',['office','college','date','party','casual'],'his-steel-watch'],['Black aviators','acc','sunglasses','#2a2a28','solid',['casual','date','college'],'his-aviators']];
const SAMPLE_STATE={'her-black-top':{state:'laundry',worn:1,wears:5},'her-blue-jeans':{since:1,worn:2,wears:9},'her-floral-dress':{worn:118,wears:2,age:240},'her-olive-jacket':{age:150},'his-blue-stripe':{state:'laundry',worn:1,wears:7},'his-indigo-jeans':{since:1,worn:2,wears:11},'his-khaki-shorts':{worn:131,wears:1,age:260},'his-grey-blazer':{worn:96,wears:2,age:300}};
const mk=([name,cat,type,hex,pattern,occ,src])=>({name,cat,type,hex,pattern,occ,src:'img/closet/'+src+'.jpg'});
const srcOk=s=>typeof s==='string'&&/^img\/closet\/[a-z-]+\.jpg$/.test(s);
const URLS=new Map();
const assetOk=a=>typeof a==='string'&&/^[A-Za-z0-9_.-]{1,128}$/.test(a);
const imgSrc=it=>{if(!it)return null;if(assetOk(it.asset))return'/_blob/'+it.asset;if(typeof it.img==='string'){if(it.img.startsWith('data:image/'))return it.img;if(it.img.startsWith('idb:'))return URLS.get(it.img)||null}if(srcOk(it.src))return it.src;return null};
const art=it=>{const s=imgSrc(it);if(s)return`<img src="${esc(s)}" alt="" loading="lazy">`;return`<div class="fb"><i style="background:${hexOk(it.hex)?it.hex:'#ccc'}"></i>${esc(cap(it.type||''))}</div>`};

function pairScore(a,b){
  const A=info(a.hex),B=info(b.hex);let s,why;
  const d=Math.min(Math.abs(A.h-B.h),360-Math.abs(A.h-B.h)),dl=Math.abs(A.l-B.l);
  if(a.pattern==='denim'&&b.pattern==='denim'){s=.55;why='Denim on denim only works with clearly different washes.'}
  else if(A.neutral&&B.neutral){if(dl<.12&&(A.l<.25||A.l>.8)){s=.6;why=`${cap(A.name)} and ${B.name} are too close; add contrast.`}else{s=.86;why=`${cap(A.name)} and ${B.name}: an easy, clean neutral pair.`}}
  else if(A.neutral||B.neutral){const n=A.neutral?A:B,c=A.neutral?B:A;s=.9;why=`${cap(n.name)} grounds the ${c.name} and lets it lead.`}
  else if(d<=32){s=.8;why=`${cap(A.name)} and ${B.name} sit side by side on the wheel, so they blend.`}
  else if(d>=150){s=.76;why=`${cap(A.name)} and ${B.name} are opposites: bold, confident contrast.`}
  else if(d>=100){s=.64;why=`${cap(A.name)} with ${B.name} is playful; keep the rest neutral.`}
  else{s=.4;why=`${cap(A.name)} and ${B.name} tend to fight. Swap one for a neutral.`}
  if(dl>.3)s+=.05;else if(dl<.08&&!(A.neutral&&B.neutral))s-=.06;
  const busy=p=>p&&p!=='solid'&&p!=='denim';
  if(busy(a.pattern)&&busy(b.pattern)){s-=.2;why+=' Two patterns compete; let one be plain.'}
  else if(busy(a.pattern)!==busy(b.pattern))s+=.03;
  const oa=a.occ||[],ob=b.occ||[];
  if(oa.length&&ob.length&&!oa.some(o=>ob.includes(o))){s-=.12;why+=' They suit different occasions.'}
  return{s:Math.max(.05,Math.min(.99,s)),why};
}
const pct=s=>Math.round(s*100);
const clamp01=v=>Math.max(0,Math.min(1,v));
const HEAVY=['jacket','blazer','hoodie','shawl','sweater'];
const isBusy=p=>!!p&&p!=='solid'&&p!=='denim';
const rc=s10=>s10>=8.5?'hi':s10>=7?'mid':'lo';
function rate(ps,ctx={}){
  const main=ps.filter(p=>p&&p.cat!=='acc');if(!main.length)return null;
  const occ=ctx.occ||'casual',wx=ctx.weather||'mild',day=ctx.date||today();
  const harm=clamp01((scoreSet(main)-.55)/.4);
  const occFit=main.reduce((t,p)=>t+(p.occ&&p.occ.length?(p.occ.includes(occ)?1:0):.6),0)/main.length;
  let w=1;
  for(const p of main){
    if(wx==='hot'&&(p.season==='winter'||HEAVY.includes(p.type)))w-=.35;
    if(wx==='cold'&&p.season==='summer')w-=.25;
    if(wx==='rain'&&p.cat==='bottom'&&info(p.hex).l>.8)w-=.3;
    if(wx==='rain'&&p.cat==='shoes'&&['heels','formal shoes','loafers','juttis','flats'].includes(p.type))w-=.2;
  }
  if(wx==='cold'&&!main.some(p=>p.cat==='layer'||p.type==='sweater'))w-=.3;
  const core=main.filter(p=>p.cat!=='shoes'),nb=core.filter(p=>isBusy(p.pattern)).length;
  const pat=nb<2?1:nb===2?.45:.15;
  let stale=0;for(const p of core){if(p.worn&&p.worn!==day){const dd=Math.round((Date.parse(day)-Date.parse(p.worn))/864e5);if(dd>=0&&dd<3){stale++;continue}}if(ctx.recent&&ctx.recent.has(p.id))stale++}
  const body=main.some(p=>p.cat==='one')||(main.some(p=>p.cat==='top')&&main.some(p=>p.cat==='bottom'));
  const comp=(main.some(p=>p.cat==='shoes')?.9:.6)*(body?1:.7)+(occ==='gym'||ps.some(p=>p&&p.cat==='acc')?.1:0);
  const parts=[['Colour harmony',harm,.45,'colour'],['Fits the occasion',occFit,.17,'occ'],['Weather',clamp01(w),.1,'wx'],['Pattern balance',pat,.1,'pat'],['Freshness',clamp01(1-.35*stale),.1,'fresh'],['Complete look',clamp01(comp),.08,'comp']];
  const score=parts.reduce((t,p)=>t+p[1]*p[2],0),s10=Math.max(1,Math.min(9.9,Math.round(score*100)/10));
  return{score,s10,label:s10>=9.2?'Stunning':s10>=8.5?'Great combo':s10>=7.5?'Good':s10>=6.5?'Okay':'Rethink it',parts:parts.map(p=>({k:p[0],v:p[1],id:p[3]}))};
}
const WEAK={colour:'The colours compete a little. A neutral piece would calm it down.',occ:'Some pieces are not tagged for this occasion.',wx:'Check the weather: this may be too warm, too light or wrong for rain.',pat:'Two patterns compete. Let one piece be plain.',fresh:'You wore some of this in the last few days.',comp:'Add shoes, or a watch or bag, to finish the look.'};
function bestSwap(ps,ctx,avail){
  const base=rate(ps,ctx);if(!base)return null;let best=null;
  const pool=items().filter(i=>i.state!=='gone'&&(avail?avail(i):i.state!=='laundry'));
  ps.forEach((p,ix)=>{if(p.cat==='acc')return;for(const c of pool){if(c.cat!==p.cat||ps.some(q=>q.id===c.id))continue;const n=ps.slice();n[ix]=c;const r=rate(n,ctx);if(r&&r.s10-base.s10>=.3&&(!best||r.s10>best.s10))best={from:p,to:c,s10:r.s10}}});
  if(!ps.some(p=>p.cat==='shoes'))for(const c of pool.filter(i=>i.cat==='shoes')){const r=rate([...ps,c],ctx);if(r&&r.s10-base.s10>=.3&&(!best||r.s10>best.s10))best={from:null,to:c,s10:r.s10}}
  return best;
}
function rateHTML(ps,ctx,avail,apply){
  const r=rate(ps,ctx);if(!r)return'';const tip=bestSwap(ps,ctx,avail);
  const weak=r.parts.slice().sort((a,b)=>a.v-b.v)[0];
  const txt=tip?(tip.from?`Swap ${tip.from.name} for ${tip.to.name} to reach ${tip.s10.toFixed(1)}.`:`Add ${tip.to.name} to reach ${tip.s10.toFixed(1)}.`):r.s10>=9.4?'Nothing to change. Wear it with confidence.':weak.v<.85?WEAK[weak.id]:'A solid, easy combo.';
  return`<div class="rate"><div class="rn ${rc(r.s10)}"><b>${r.s10.toFixed(1)}</b><span>/10</span></div><div><h3>${r.label}</h3><p>${esc(txt)}</p>${tip&&apply?`<button type="button" class="btn o sm" data-apply="${esc((tip.from?tip.from.id:'')+'|'+tip.to.id)}">${tip.from?'Make the swap':'Add it'}</button>`:''}</div></div><div class="rbars">${r.parts.map(p=>`<div><span>${p.k}</span><i><b style="width:${Math.round(p.v*100)}%"></b></i><em>${Math.round(p.v*10)}</em></div>`).join('')}</div>`;
}
const harmony=hex=>{const {h,s,l}=hsl(hex);const at=dh=>{const H=((h+dh)%360+360)%360/360;const S=Math.max(.35,s),L=Math.min(.6,Math.max(.34,l));const q=L<.5?L*(1+S):L+S-L*S,p=2*L-q;const f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return toHex(f(H+1/3)*255,f(H)*255,f(H-1/3)*255)};return{analog:[at(-30),at(30)],comp:[at(180)],tri:[at(120),at(240)]}};
function wheel(hex,size=220){
  const c=size/2,R=c-4,r=R*.6,segs=[];const {h}=hsl(hex);
  for(let i=0;i<12;i++){const a0=(i/12)*2*Math.PI-Math.PI/2,a1=((i+1)/12)*2*Math.PI-Math.PI/2;const p=(a,rr)=>`${(c+rr*Math.cos(a)).toFixed(1)} ${(c+rr*Math.sin(a)).toFixed(1)}`;segs.push(`<path d="M${p(a0,R)} A${R} ${R} 0 0 1 ${p(a1,R)} L${p(a1,r)} A${r} ${r} 0 0 0 ${p(a0,r)} Z" fill="hsl(${i*30} 58% 52%)" stroke="#fff" stroke-width="2"/>`)}
  const pos=(deg,rr)=>{const a=(deg/360)*2*Math.PI-Math.PI/2;return[c+rr*Math.cos(a),c+rr*Math.sin(a)]};
  const [x1,y1]=pos(h,(R+r)/2),[x2,y2]=pos(h+180,(R+r)/2);
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Colour wheel showing ${esc(info(hex).name)} and its opposite">${segs.join('')}<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="1.2" stroke-dasharray="3 4"/><circle cx="${c}" cy="${c}" r="${r-10}" fill="${hex}" stroke="#e4e2de"/><circle cx="${x1}" cy="${y1}" r="10" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="${x2}" cy="${y2}" r="7" fill="none" stroke="#111" stroke-width="2"/></svg>`;
}
function bar(it,s,why,best){return `<div class="bar${best?' best':''}"><div class="th">${art(it)}</div><div><div class="nm">${esc(it.name)}</div><div class="why">${esc(why)}</div><div class="tr"><i style="width:${pct(s)}%"></i></div></div><b>${pct(s)}%</b></div>`}

/* landing */
function landing(){
  const all=[...HER.slice(0,12),...HIS.slice(0,12)].map(mk);const order=[0,12,4,18,1,19,5,13,6,16,9,17,10,23,7,14,2,21,8,15,3,22,11,20];
  $('#track').innerHTML=order.map(i=>all[i]).map(p=>`<div class="piece"><div class="im"><img src="${p.src}" alt="${esc(p.name)}" loading="lazy"></div><div><b>${esc(p.name)}</b><span><i class="sw" style="background:${p.hex}"></i>${esc(cap(info(p.hex).name))} · ${esc(CATS[p.cat].one)}</span></div></div>`).join('');
  const t6=['her-blue-kurta','his-navy-chinos','her-floral-dress','his-white-sneakers','her-maroon-saree','his-mustard-tee'].map(k=>all.find(a=>a.src.includes(k)));
  $('#steps').innerHTML=[
    ['Step 1','Snap each piece','Photograph your clothes one by one. Drobe reads the main colour from every photo by itself.',`<img src="img/snap.jpg" alt="Hands photographing a folded striped shirt with a phone">`],
    ['Step 2','Drobe sorts it','It cleans up each photo, reads the colour and files it: top, bottom, saree, shoes or accessory. Or tag with AI and let it fill everything in.',`<div class="tiles6">${t6.map(p=>`<div><img src="${p.src}" alt=""><i><span class="sw" style="background:${p.hex}"></span>${esc(CATS[p.cat].one)}</i></div>`).join('')}</div>`],
    ['Step 3','Plan the week','Say what each day is for: college, office, gym or a function. Drobe fills the week from clean clothes and rates every combo out of 10.',`<img src="img/flat-his.jpg" alt="White oxford, navy chinos and white sneakers laid out as an outfit"><div class="lock">Monday · Office <span>9.2 / 10</span></div>`]
  ].map(([n,t,p,a])=>`<div class="step rv"><div class="ph">${a}</div><span class="n">${n}</span><h3>${t}</h3><p>${p}</p></div>`).join('');
  const navy=mk(HIS[6]);const tops=[HIS[0],HIS[1],HIS[3],HIS[2]].map(mk).map(t=>({...t,...pairScore(navy,t)})).sort((a,b)=>b.s-a.s);
  $('#pairDemo').innerHTML=`<div class="ph"><img src="${navy.src}" alt="Navy chinos"><div><small>You picked</small><b>Navy chinos</b></div></div><div class="bars">${tops.map((t,i)=>bar(t,t.s,t.why,i===0)).join('')}</div>`;
  const m='#e4a615',h=harmony(m);
  $('#colourDemo').innerHTML=`<div>${wheel(m)}</div><div class="swl"><p style="font-weight:700;font-size:18px;margin-bottom:4px">Mustard goes with</p><div><i style="background:#22293c"></i>Navy<small>Always safe</small></div><div><i style="background:#f3f3f5"></i>White<small>Always safe</small></div><div><i style="background:${h.analog[0]}"></i>${esc(cap(info(h.analog[0]).name))}<small>Blends</small></div><div><i style="background:${h.comp[0]}"></i>${esc(cap(info(h.comp[0]).name))}<small>Bold contrast</small></div></div>`;
  plansHTML('#plansLanding','m');
  const hisAll=HIS.map(mk).map((x,i)=>({...x,id:'d'+i})),tee={...hisAll.find(x=>x.src.includes('mustard')),id:'__demo'},cr=checkItem(tee,hisAll.filter(x=>x.src!==tee.src)),cv=VD[cr.verdict]||VD.think;
  $('#buyDemo').innerHTML=`<div class="ph"><img src="${tee.src}" alt="Mustard tee"><div><small>Thinking of buying</small><b>Mustard tee</b></div></div><div class="dv"><b style="color:${cv[2]}">${cv[0]} · ${pct(cr.s)}</b><span>${esc(cr.lines.slice(0,2).join(' '))}</span></div><div class="bars">${[...cr.good.slice(0,3),...cr.bad.slice(0,1)].map((t,i)=>bar(t,t.s,t.why,i===0)).join('')}</div>`;
}
const PLANS=[{k:'free',n:'Free',m:0,y:0,d:'For trying it out',f:['40 clothes, accessories free','Laundry basket and wash reminders','Plan 3 days ahead','A rating for every combo','Pair finder and colour advisor','Free donation and recycling pickups']},{k:'plus',n:'Plus',m:149,y:1299,d:'For your whole wardrobe',f:['Unlimited clothes and accessories','7-day planner that knows your laundry','Gym and work looks on the same day','AI stylist and AI photo tagging','Buy check and See it on me','Pay for it with old clothes: sell-back credit counts'],hot:1},{k:'family',n:'Family',m:249,y:2199,d:'Up to 4 closets on one plan',f:['Everything in Plus','Up to 4 private closets','Matching outfits for functions and weddings','One shared laundry basket','Priority pickups']}];
function plansHTML(sel,bill,inApp){
  const el=$(sel);if(!el)return;
  el.innerHTML=PLANS.map(p=>`<div class="plan${p.hot?' hot':''}">${p.hot?'<span class="tag">Recommended</span>':''}<div><h3>${p.n}</h3><p style="color:var(--mut);font-size:15px">${p.d}</p></div><div class="pr">${p.m?`₹${(bill==='y'?p.y:p.m).toLocaleString('en-IN')}<small> / ${bill==='y'?'year':'month'}</small>`:'₹0<small> forever</small>'}</div><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul>${p.k==='free'?`<a class="btn o" href="#closet">${inApp?'Your current plan':'Start free'}</a>`:`<button type="button" class="btn ${p.hot?'b':''}" data-upgrade="${p.n}">Get ${p.n}</button>`}</div>`).join('');
}

/* storage */
const S={items:new Map(),plans:new Map(),reqs:new Map(),mode:'local',ready:false,err:'',admin:false,desk:[],mine:null};
const ST={wash:'twice',wk:'college',we:'casual',fresh:true,clean:true};
let col=null,dbh=null,uid=null,assets=null,sample=null,sampleImg=false;
const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),dd=String(d.getDate()).padStart(2,'0');return`${y}-${m}-${dd}`};
const dayLabel=iso=>{const t=today();if(iso===t)return'Today';if(iso===addDays(t,1))return'Tomorrow';return new Date(iso+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})};
const daysSince=d=>d?Math.round((Date.parse(today())-Date.parse(d))/864e5):null;
const KEY='drobe-closet-v2';
const bucket=v=>v.kind==='plan'?S.plans:v.kind==='req'?S.reqs:S.items;
const pickST=v=>{const o={};if(['daily','twice','weekly'].includes(v.wash))o.wash=v.wash;if(OCC.includes(v.wk))o.wk=v.wk;if(OCC.includes(v.we))o.we=v.we;if(typeof v.fresh==='boolean')o.fresh=v.fresh;return o};
const stOut=()=>({kind:'settings',wash:ST.wash,wk:ST.wk,we:ST.we,fresh:ST.fresh});
function ingest(id,v){if(!v||typeof v!=='object')return;if(v.kind==='settings'){Object.assign(ST,pickST(v));return}bucket(v).set(id,v)}
function loadLocal(){try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');for(const [k,v] of Object.entries(j))ingest(k,v)}catch(e){}}
function saveLocal(){try{const o={settings:stOut()};for(const m of [S.items,S.plans,S.reqs])m.forEach((v,k)=>o[k]=v);localStorage.setItem(KEY,JSON.stringify(o))}catch(e){toast('This browser could not save. Your closet lasts until you close the page.')}}
async function put(id,data,quiet){
  if(data.kind==='settings')Object.assign(ST,pickST(data));else bucket(data).set(id,data);
  if(!quiet)render();
  if(S.mode==='db'){try{await col.doc(id).set(data)}catch(e){if(e&&e.code==='quota_exceeded')toast('Your closet storage is full. Delete a few pieces to add more.');else if(e&&e.code==='invalid_argument'){S.mode='local';saveLocal();setStatus()}else toast('Could not save just now. Try again.')}}else saveLocal();
}
async function del(id){for(const m of [S.items,S.plans,S.reqs])m.delete(id);render();if(S.mode==='db'){try{await col.doc(id).delete()}catch(e){toast('Could not delete just now.')}}else saveLocal()}
const PEND=new Map();
function dropPhotoLater(it){const k=it.id;clearTimeout(PEND.get(k));PEND.set(k,setTimeout(()=>{PEND.delete(k);if(S.items.has(k))return;if(assets&&assetOk(it.asset))assets.delete(it.asset).catch(()=>{});if(typeof it.img==='string'&&it.img.startsWith('idb:'))idbDel(k)},9000))}
const saveSettings=()=>put('settings',stOut(),true);
function setStatus(){const el=$('#stat');if(!el)return;el.className='status'+(S.mode==='db'?'':' off');el.innerHTML=`<i></i>${S.mode==='db'?'Saved to your private closet':'Saved on this device only'}${S.err?' · '+esc(S.err):''}`}
try{if(localStorage.getItem('drobe-clean')==='0')ST.clean=false}catch(e){}
async function boot(){
  if(!window.claude||!claude.use){loadLocal();await idbLoadAll();S.ready=true;render();return}
  claude.use('downloads').then(d=>{if(d){dl=d;if($('#mveil').classList.contains('on'))drawMirror()}});
  claude.use('assets').then(a=>{assets=a||null});
  claude.use('sample').then(async sm=>{if(!sm)return;sample=sm;document.body.classList.add('has-ai');try{sampleImg=!!(await sm.limits()).images}catch(e){}render()});
  const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
  uid=user?await user.id():null;
  if(!db||!uid){loadLocal();await idbLoadAll();S.ready=true;render();return}
  dbh=db;col=db.collection('data/users/'+uid);S.mode='db';idbLoadAll().then(()=>{if(S.ready)render()});
  const timer=setTimeout(()=>{S.err="can't reach your saved closet yet";S.ready=true;render()},10000);
  col.onSnapshot(snap=>{if(!snap.metadata.fromCache){clearTimeout(timer);S.err=''}S.items=new Map();S.plans=new Map();S.reqs=new Map();for(const d of snap.docs)ingest(d.id,d.data());S.ready=true;render()},e=>{clearTimeout(timer);S.mode='local';S.err='';loadLocal();idbLoadAll().then(()=>{S.ready=true;render()})});
  try{db.doc('pickups/'+uid).onSnapshot(sn=>{const v=sn&&sn.data?sn.data():null;S.mine=v&&typeof v==='object'?v:null;if(view==='passon')render()},()=>{})}catch(e){}
  try{db.collection('pickups').onSnapshot(sn=>{S.admin=true;S.desk=sn.docs.map(d=>({uid:d.id,...(d.data()||{})}));navAdmin();if(view==='desk')render()},()=>{S.admin=false;navAdmin()})}catch(e){}
}

/* photos */
const IDB={db:null};
function idbOpen(){return new Promise(res=>{try{const r=indexedDB.open('drobe',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}})}
async function idbDb(){if(!IDB.db)IDB.db=await idbOpen();return IDB.db}
async function idbPut(k,blob){const db=await idbDb();if(!db)return false;return new Promise(res=>{try{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').put(blob,k);tx.oncomplete=()=>res(true);tx.onerror=()=>res(false)}catch(e){res(false)}})}
async function idbDel(k){const db=await idbDb();if(!db)return;try{db.transaction('photos','readwrite').objectStore('photos').delete(k)}catch(e){}}
async function idbLoadAll(){const db=await idbDb();if(!db)return;await new Promise(res=>{try{const rq=db.transaction('photos','readonly').objectStore('photos').openCursor();rq.onsuccess=()=>{const c=rq.result;if(c){URLS.set('idb:'+c.key,URL.createObjectURL(c.value));c.continue()}else res()};rq.onerror=()=>res()}catch(e){res()}})}
function shrink(img,max){return new Promise(res=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};im.onerror=()=>res(img);im.src=img})}
async function storePhoto(id,ph){
  if(assets&&ph.blob){try{const r=await assets.upload(ph.blob);if(r&&assetOk(r.id))return{asset:r.id}}catch(e){}}
  if(ph.blob&&await idbPut(id,ph.blob)){URLS.set('idb:'+id,URL.createObjectURL(ph.blob));if(S.mode==='db')toast('Photo kept on this device only. It could not be uploaded.');return{img:'idb:'+id}}
  if(S.mode==='db'){toast('Saved without the photo. This browser could not keep it.');return{}}
  return{img:ph.img};
}

/* background cleaning: U2-Net (github.com/xuebinqin/U-2-Net, Apache-2.0) on onnxruntime-web (MIT) */
const SEG={p:null,off:false,warned:false};
const loadScript=src=>new Promise((res,rej)=>{const t=document.createElement('script');t.src=src;t.onload=res;t.onerror=()=>rej(new Error('load'));document.head.appendChild(t)});
function segLoad(){
  if(SEG.off)return Promise.reject(new Error('off'));
  if(!SEG.p)SEG.p=(async()=>{if(!window.ort)await loadScript('vendor/ort.wasm.min.js');ort.env.wasm.wasmPaths=new URL('vendor/',location.href).href;ort.env.wasm.numThreads=1;if(!self.U2NETP)await loadScript('vendor/u2netp.js');const bin=atob(self.U2NETP);self.U2NETP=null;const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return ort.InferenceSession.create(u,{executionProviders:['wasm']})})().catch(e=>{SEG.p=null;SEG.off=true;throw e});
  return SEG.p;
}
async function segCut(cv){
  const sess=await segLoad(),N=320,c=document.createElement('canvas');c.width=N;c.height=N;
  const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cv,0,0,N,N);const d=x.getImageData(0,0,N,N).data;
  let mx=1;for(let i=0;i<d.length;i+=4){if(d[i]>mx)mx=d[i];if(d[i+1]>mx)mx=d[i+1];if(d[i+2]>mx)mx=d[i+2]}
  const n=N*N,f=new Float32Array(3*n),M=[.485,.456,.406],SD=[.229,.224,.225];
  for(let i=0,q=0;i<n;i++,q+=4){f[i]=(d[q]/mx-M[0])/SD[0];f[n+i]=(d[q+1]/mx-M[1])/SD[1];f[2*n+i]=(d[q+2]/mx-M[2])/SD[2]}
  const out=await sess.run({[sess.inputNames[0]]:new ort.Tensor('float32',f,[1,3,N,N])}),o=out[sess.outputNames[0]].data;
  let lo=Infinity,hi=-Infinity;for(let i=0;i<n;i++){const v=o[i];if(v<lo)lo=v;if(v>hi)hi=v}
  const m=x.createImageData(N,N);let on=0,x0=N,x1=-1,y0=N,y1=-1;
  for(let i=0;i<n;i++){const a=Math.round((o[i]-lo)/(hi-lo+1e-6)*255);m.data[i*4+3]=a;if(a>127){on++;const X=i%N,Y=(i/N)|0;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}}
  if(on/n<.04||on/n>.97||x1<x0)return null;
  x.putImageData(m,0,0);
  const W=cv.width,H=cv.height,k=document.createElement('canvas');k.width=W;k.height=H;
  const kx=k.getContext('2d',{willReadFrequently:true});kx.drawImage(cv,0,0);kx.globalCompositeOperation='destination-in';kx.drawImage(c,0,0,W,H);kx.globalCompositeOperation='source-over';
  return{canvas:k,box:[x0/N*W,y0/N*H,(x1-x0+1)/N*W,(y1-y0+1)/N*H]};
}
function onWhite(src,box,size){const [bx,by,bw,bh]=box,side=Math.max(bw,bh)*1.18,c=document.createElement('canvas');c.width=size;c.height=size;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,size,size);const k=size/side;x.setTransform(k,0,0,k,-(bx-(side-bw)/2)*k,-(by-(side-bh)/2)*k);x.drawImage(src,0,0);return c}
function domAlpha(cv,box){
  const x=cv.getContext('2d',{willReadFrequently:true}),bx=Math.max(0,Math.floor(box[0])),by=Math.max(0,Math.floor(box[1])),bw=Math.max(1,Math.min(cv.width-bx,Math.ceil(box[2]))),bh=Math.max(1,Math.min(cv.height-by,Math.ceil(box[3])));
  const d=x.getImageData(bx,by,bw,bh).data,st=Math.max(1,Math.floor(Math.min(bw,bh)/70)),b=new Map();
  for(let Y=0;Y<bh;Y+=st)for(let X=0;X<bw;X+=st){const i=(Y*bw+X)*4;if(d[i+3]<220)continue;const key=(d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4),v=b.get(key)||[0,0,0,0];v[0]+=d[i];v[1]+=d[i+1];v[2]+=d[i+2];v[3]++;b.set(key,v)}
  let best=null;for(const v of b.values())if(!best||v[3]>best[3])best=v;
  return best?toHex(best[0]/best[3],best[1]/best[3],best[2]/best[3]):null;
}
async function toPhoto(cv){let q=.86,url=cv.toDataURL('image/jpeg',q);while(url.length>190000&&q>.5){q-=.08;url=cv.toDataURL('image/jpeg',q)}const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',q));return{img:url,blob}}

/* routing */
const VIEWS=['closet','week','laundry','pair','colours','check','passon','plans','desk'];
let view='home',lenis=null;
function route(){let h=location.hash.slice(1);if(h==='tomorrow'){h='week';try{history.replaceState(null,'','#week')}catch(e){}}$('#moreMenu').hidden=true;if(VIEWS.includes(h)){view=h;document.body.classList.add('in-app');$('#navCta').textContent='Back to site';$('#navCta').href='#home';if(lenis)lenis.stop();window.scrollTo(0,0)}else{const was=view;view='home';document.body.classList.remove('in-app');$('#navCta').textContent='Open my closet';$('#navCta').href='#closet';if(lenis)lenis.start();if(h&&h!=='home'){const t=document.getElementById(h);if(t){if(lenis)lenis.scrollTo(t,{offset:-70,immediate:VIEWS.includes(was)});else t.scrollIntoView()}}else if(VIEWS.includes(was)||h==='home')window.scrollTo(0,0);if(VIEWS.includes(was)&&window.ScrollTrigger)requestAnimationFrame(()=>ScrollTrigger.refresh())}render()}
function render(){
  if(view==='home')return;
  $$('.side a,.moremenu a').forEach(a=>a.setAttribute('aria-current',a.dataset.v===view?'page':'false'));
  $('#moreBtn').setAttribute('aria-current',['colours','check','passon','plans','desk'].includes(view)?'page':'false');
  const lv=live(),lc=lv.filter(i=>i.state==='laundry').length;
  $$('[data-nb=laundry]').forEach(b=>{b.textContent=lc?String(lc):'';b.hidden=!lc});
  const n=lv.filter(i=>i.cat!=='acc').length;
  $('#usage').innerHTML=`<b>Free plan</b><div class="tr"><i style="width:${Math.min(100,n/40*100)}%"></i></div>${n} of 40 clothes. Accessories are free. Early access unlocks every feature.<br><a href="#plans" style="color:var(--blue);font-weight:600">See plans</a>`;
  const v=$('#view');
  if(!S.ready){v.innerHTML=`<p class="status"><span class="spin"></span> Opening your closet…</p>`;return}
  ({closet:vCloset,week:vWeek,laundry:vLaundry,pair:vPair,colours:vColours,check:vCheck,passon:vPassOn,plans:vPlans,desk:vDesk})[view](v);setStatus();
}
function navAdmin(){$$('[data-v=desk]').forEach(a=>a.hidden=!S.admin);if(view==='desk'&&!S.admin)render()}
const items=()=>[...S.items.entries()].map(([id,v])=>({id,...v})).sort((a,b)=>(b.at||0)-(a.at||0));
const live=()=>items().filter(i=>i.state!=='gone');
const byId=id=>{const v=S.items.get(id);return v?{id,...v}:null};
const head=(t,p,act='')=>`<div class="head"><div><h1>${t}</h1><p>${p}</p></div><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="status" id="stat"></span>${act}</div></div>`;

/* closet */
const F={q:'',cat:'all',col:'',st:'all'};
function nextLook(){const t=today();for(const d of [t,addDays(t,1)]){const ls=looksOf(planOf(d)),i=ls.findIndex(l=>!l.worn&&l.ids.some(id=>S.items.has(id)));if(i>-1)return{d,i,l:ls[i]}}return null}
function vCloset(v){
  const all=live(),t=today(),lc=all.filter(i=>i.state==='laundry').length;
  const nl=nextLook(),pieces=nl?nl.l.ids.map(byId).filter(Boolean):[],nr=pieces.length?rate(pieces,{occ:nl.l.occ,weather:nl.l.weather,date:nl.d}):null;
  const banner=nl&&pieces.length?`<div class="tmr"><div class="st">${pieces.slice(0,4).map(p=>`<div>${art(p)}</div>`).join('')}</div><div><b>${esc(dayLabel(nl.d))} · ${esc(ol(nl.l.occ))}: ${esc(nl.l.title||'Your outfit')}${nr?` · ${nr.s10.toFixed(1)}/10`:''}</b><p>${esc(nl.l.why||'')}</p></div><div class="row2">${nl.d===t?`<button class="btn b sm" data-wearlook="${nl.d}|${nl.i}">I'm wearing it</button>`:''}<button class="btn w sm" data-mirror="${esc(nl.l.ids.join(','))}">See it on me</button><button class="btn w sm" data-openday="${nl.d}">Change</button></div></div>`:'';
  if(!all.length){v.innerHTML=head('My closet','Every piece you own, clothes and accessories, in one place.')+`<div class="empty"><div class="tx"><h2>Your rail is empty<span class="dot">.</span></h2><p style="color:var(--mut)">Photograph your clothes and accessories one by one. Drobe cleans up each photo and reads its colour. Start with what you wear most: five tops, three bottoms, two pairs of shoes, a watch or a bag.</p><div class="row"><button class="btn" data-add>Add clothes</button></div><p style="color:var(--mut);font-size:14px;margin-top:10px">Just looking? Load a sample closet to try every feature.</p><div class="row"><button class="btn o sm" data-sample="her">Sample: her closet</button><button class="btn o sm" data-sample="his">Sample: his closet</button></div></div><div class="im"><img src="img/rail.jpg" alt="A tidy clothes rail on a white wall"></div></div>`;return}
  const cats=['all',...Object.keys(CATS)].filter(c=>c==='all'||all.some(i=>i.cat===c));
  const cols=[...new Set(all.map(i=>info(i.hex).name))];
  const q=F.q.toLowerCase();
  const stOk=i=>F.st==='all'||(F.st==='laundry'?i.state==='laundry':i.state!=='laundry');
  const list=all.filter(i=>stOk(i)&&(F.cat==='all'||i.cat===F.cat)&&(!F.col||info(i.hex).name===F.col)&&(!q||[i.name,i.type,info(i.hex).name,...(i.occ||[]),...(i.occ||[]).map(ol)].join(' ').toLowerCase().includes(q)));
  const hasSample=all.some(i=>i.sample);
  v.innerHTML=head('My closet',`${all.length} piece${all.length===1?'':'s'}${lc?`, ${lc} in the laundry`:''}.`,`<button class="btn" data-add>Add clothes</button>`)+banner+
  `<div class="tools"><input type="search" id="q" placeholder="Search: white shirt, office, watch" value="${esc(F.q)}" aria-label="Search your closet"></div>
  <div class="scroll" role="group" aria-label="Status">${[['all','All'],['ready','Ready to wear'],['laundry','In the laundry']].map(([k,t])=>`<button class="chip" data-st="${k}" aria-pressed="${F.st===k}">${t} <span style="opacity:.6">${k==='all'?all.length:k==='laundry'?lc:all.length-lc}</span></button>`).join('')}</div>
  <div class="scroll" role="group" aria-label="Category" style="margin-top:8px">${cats.map(c=>`<button class="chip" data-cat="${c}" aria-pressed="${F.cat===c}">${c==='all'?'Every category':CATS[c].label} <span style="opacity:.6">${c==='all'?all.length:all.filter(i=>i.cat===c).length}</span></button>`).join('')}</div>
  <div class="scroll" role="group" aria-label="Colour" style="margin-top:8px">${cols.map(c=>{const hx=COLOURS.find(x=>x[0]===c)?.[1]||'#ccc';return`<button class="chip" data-col="${esc(c)}" aria-pressed="${F.col===c}"><span class="sw" style="background:${hx}"></span>${esc(cap(c))}</button>`}).join('')}</div>
  ${list.length?`<div class="grid">${list.map(card).join('')}</div>`:`<p style="margin-top:20px;color:var(--mut)">Nothing matches. <button class="btn o sm" data-clear>Clear filters</button></p>`}
  ${hasSample?`<p style="margin-top:24px"><button class="btn o sm" data-clearsample>Remove sample pieces</button></p>`:''}`;
  const qi=$('#q');qi.addEventListener('input',()=>{F.q=qi.value;clearTimeout(qi._t);qi._t=setTimeout(()=>{render();const n=$('#q');n.focus();n.setSelectionRange(n.value.length,n.value.length)},250)});
}
function card(i){
  const inf=info(i.hex),worn=daysSince(i.worn),w=washEvery(i),lau=i.state==='laundry',inl=daysSince(i.inLaundry);
  const note=lau?`In the laundry${inl!==null?` since ${inl===0?'today':inl===1?'yesterday':inl+' days ago'}`:''}`:w>1&&(i.since||0)>0?`Worn ${i.since} of ${w} times before a wash`:worn===null?'Not worn yet':worn===0?'Worn today':`Worn ${worn} day${worn===1?'':'s'} ago`;
  return`<div class="card${lau?' dirty':''}"><div class="ph">${art(i)}${i.sample?'<span class="bd">Sample</span>':''}${lau?'<span class="bd lw">In laundry</span>':''}</div><div class="meta"><b>${esc(i.name)}</b><span><i class="sw" style="background:${esc(i.hex)}"></i>${esc(cap(inf.name))} · ${esc(cap(i.type))}</span><span>${esc(note)}</span></div><div class="menu">${lau?`<button data-washed="${esc(i.id)}">Washed</button>`:`<button data-wore="${esc(i.id)}">Wore it</button>`}<button data-pairof="${esc(i.id)}">Pair</button><details class="mm"><summary>More</summary><div>${lau||!w?'':`<button data-towash="${esc(i.id)}">Send to wash</button>`}<button data-passon="${esc(i.id)}">Pass on</button><button data-edit="${esc(i.id)}">Edit</button><button data-del="${esc(i.id)}">Delete</button></div></details></div></div>`;
}

/* add / edit sheet */
let queue=[],editing=null,cur=null,fCat='top',fOcc=[],fWashTouched=false;
function fillForm(it){
  $('#fName').value=it.name||'';if(it.name)$('#fName').dataset.touched='1';else delete $('#fName').dataset.touched;fCat=it.cat||'top';fOcc=[...(it.occ||[])];fWashTouched=typeof it.wash==='number';
  $('#fCat').innerHTML=Object.entries(CATS).map(([k,c])=>`<button type="button" class="chip" data-fcat="${k}" aria-pressed="${k===fCat}">${c.one}</button>`).join('');
  types(it.type);$('#fHex').value=hexOk(it.hex)?it.hex:'#f3f3f0';hexName();
  $('#fPat').innerHTML=PATS.map(p=>`<option ${p===(it.pattern||'solid')?'selected':''}>${p}</option>`).join('');
  $('#fOcc').innerHTML=OCC.map(o=>`<button type="button" class="chip" data-focc="${o}" aria-pressed="${fOcc.includes(o)}">${ol(o)}</button>`).join('');
  $('#fSea').innerHTML=SEAS.map(s=>`<option value="${s}" ${s===(it.season||'all')?'selected':''}>${s==='all'?'All year':cap(s)}</option>`).join('');
  washOpts(fWashTouched?it.wash:null);
  $('#fPrice').value=typeof it.price==='number'&&it.price>0?String(it.price):'';
}
function washOpts(v){const d=washDef({cat:fCat,type:$('#fType').value}),cur=typeof v==='number'?v:d;$('#fWash').innerHTML=WASHO.map(([n,t])=>`<option value="${n}" ${n===cur?'selected':''}>${t}${n===d?' (usual)':''}</option>`).join('')}
function types(sel){$('#fType').innerHTML=CATS[fCat].types.map(t=>`<option ${t===sel?'selected':''}>${t}</option>`).join('');if(!fWashTouched&&$('#fWash'))washOpts(null)}
function hexName(){$('#fHexName').textContent=cap(info($('#fHex').value).name)}
function showDrop(){
  const d=$('#drop');d.querySelectorAll(':scope>img').forEach(x=>x.remove());
  const src=cur&&cur.img?cur.img:editing?imgSrc(editing):null;
  if(src){const im=new Image();im.src=src;im.alt='';d.prepend(im);$('#dropLabel').style.opacity=0}else $('#dropLabel').style.opacity=1;
  $('#queueInfo').textContent=queue.length?`Photo ${cur.n} of ${cur.total}. ${queue.length} more after this.`:cur&&cur.total>1?`Photo ${cur.n} of ${cur.total}. Last one.`:'';
  $('#skipBtn').hidden=!cur||!!editing;$('#aiTag').hidden=!cur||!cur.blob||!sampleImg;
  const sw=$('#swapPhoto');sw.hidden=!cur||!cur.alt;if(cur&&cur.alt)sw.textContent=cur.cut?'Use the original photo':'Use the cleaned photo';
  $('#cleanRow').hidden=!!editing;$('#fClean').checked=ST.clean;
}
function openSheet(it){editing=it||null;cur=null;queue=[];$('#fNote').textContent=S.mode==='db'&&assets?'Clothes photos are uploaded so your closet works on every device, and the Drobe team can see uploads. Your plans, laundry and notes stay private to you. Your own photo for See it on me never leaves this device.':'Your photos and closet are saved in this browser on this device only.';$('#shTitle').textContent=it?'Edit piece':'Add clothes and accessories';$('#saveBtn').textContent=it?'Save changes':'Save to closet';fillForm(it||{});showDrop();$('#veil').classList.add('on');setTimeout(()=>(it?$('#fName'):$('#dropLabel')).focus(),30)}
function closeSheet(){$('#veil').classList.remove('on');queue=[];cur=null;editing=null;$('#file').value=''}
async function compress(file,clean){
  const bmp=await createImageBitmap(file);let w=bmp.width,h=bmp.height;const k=Math.min(1,900/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bmp,0,0,w,h);
  const kk=Math.min(1,640/Math.max(w,h)),raw=document.createElement('canvas');raw.width=Math.round(w*kk);raw.height=Math.round(h*kk);raw.getContext('2d').drawImage(c,0,0,raw.width,raw.height);
  const plain={...(await toPhoto(raw)),hex:dominant(x,w,h),cut:false};
  if(clean){try{const r=await segCut(c);if(r){const ph=await toPhoto(onWhite(r.canvas,r.box,640));return{...ph,hex:domAlpha(r.canvas,r.box)||plain.hex,cut:true,alt:plain}}}catch(e){if(!SEG.warned){SEG.warned=true;toast("Automatic background cleaning isn't available here. Photos are saved as they are.")}}}
  return plain;
}
function dominant(x,w,h){
  const d=x.getImageData(0,0,w,h).data,px=(X,Y)=>{const i=(Y*w+X)*4;return[d[i],d[i+1],d[i+2]]};
  const cs=[px(2,2),px(w-3,2),px(2,h-3),px(w-3,h-3)],bg=[0,1,2].map(j=>cs.reduce((s,c)=>s+c[j],0)/4);
  const buckets=new Map(),st=Math.max(1,Math.floor(Math.min(w,h)/60));
  for(let Y=Math.floor(h*.15);Y<h*.85;Y+=st)for(let X=Math.floor(w*.15);X<w*.85;X+=st){const p=px(X,Y);if(Math.hypot(p[0]-bg[0],p[1]-bg[1],p[2]-bg[2])<38)continue;const key=p.map(v=>v>>4).join(',');const b=buckets.get(key)||[0,0,0,0];b[0]+=p[0];b[1]+=p[1];b[2]+=p[2];b[3]++;buckets.set(key,b)}
  let best=null;for(const b of buckets.values())if(!best||b[3]>best[3])best=b;
  if(!best)return toHex(...px(Math.floor(w/2),Math.floor(h/2)));
  return toHex(best[0]/best[3],best[1]/best[3],best[2]/best[3]);
}
const guessName=()=>`${cap(info($('#fHex').value).name)} ${$('#fType').value}`;
const formName=()=>{if(!$('#fName').dataset.touched)$('#fName').value=guessName()};
async function nextInQueue(){
  if(!queue.length){closeSheet();toast('Saved to your closet.');return}
  const f=queue.shift();$('#queueInfo').innerHTML=`<span class="spin"></span> ${ST.clean?'Cleaning the background…':'Reading photo…'}`;
  await new Promise(r=>setTimeout(r,30));
  try{const r=await compress(f.file,ST.clean);cur={...r,n:f.n,total:f.total};fillForm({hex:r.hex,cat:fCat});$('#fName').value=guessName();showDrop()}catch(e){toast('That photo could not be read. Try a JPG or PNG.');nextInQueue()}
}
function swapPhoto(){if(!cur||!cur.alt)return;const {alt,...rest}=cur;const now={...alt,n:cur.n,total:cur.total,alt:{img:rest.img,blob:rest.blob,hex:rest.hex,cut:rest.cut}};cur=now;$('#fHex').value=cur.hex;hexName();formName();showDrop()}
async function aiTag(){
  if(!sample||!cur||!cur.blob)return;const b=$('#aiTag');b.disabled=true;b.innerHTML='<span class="spin"></span> Looking…';
  try{
    const allTypes=Object.values(CATS).flatMap(c=>c.types);
    const r=await sample.json(`You tag one photo of a clothing item or accessory for a wardrobe app. Look at the single main item. Reply with JSON only: {"category":one of ${JSON.stringify(Object.keys(CATS))} (top, bottom, one = dress/saree/jumpsuit/lehenga, layer = jacket/blazer/cardigan/hoodie/dupatta/shawl, shoes, acc = accessory such as a watch, bag, belt, sunglasses or jewellery),"type":one of ${JSON.stringify(allTypes)},"name":"2 to 4 words, e.g. Navy cotton kurta","hex":"#rrggbb main colour","pattern":one of ${JSON.stringify(PATS)},"occasions":subset of ${JSON.stringify(OCC)} where casual means everyday wear,"season":one of ${JSON.stringify(SEAS)}}`,{images:[cur.blob],modelTier:'quick'});
    if(r&&typeof r==='object'){
      if(CATS[r.category])fCat=r.category;
      const ty=CATS[fCat].types.includes(r.type)?r.type:CATS[fCat].types[0];
      $$('#fCat .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.fcat===fCat));types(ty);
      if(hexOk(r.hex)){$('#fHex').value=r.hex.toLowerCase();hexName()}
      if(PATS.includes(r.pattern))$('#fPat').value=r.pattern;
      if(Array.isArray(r.occasions)){fOcc=r.occasions.filter(o=>OCC.includes(o));$$('#fOcc .chip').forEach(c=>c.setAttribute('aria-pressed',fOcc.includes(c.dataset.focc)))}
      if(SEAS.includes(r.season))$('#fSea').value=r.season;
      if(typeof r.name==='string'&&r.name.trim())$('#fName').value=r.name.trim().slice(0,40);
    }
  }catch(e){toast(e&&e.code==='not_granted'?'AI tagging was not allowed. You can tag by hand.':e&&e.code==='rate_limited'?'AI is busy. Try again in a minute.':'AI could not read this photo. Tag it by hand.')}
  b.disabled=false;b.textContent='Tag with AI';
}
async function saveForm(e){
  e.preventDefault();
  const wash=+$('#fWash').value,price=+($('#fPrice').value||'').replace(/\D/g,'');
  const data={kind:'item',name:$('#fName').value.trim().slice(0,40)||guessName(),cat:fCat,type:$('#fType').value,hex:$('#fHex').value,pattern:$('#fPat').value,occ:fOcc,season:$('#fSea').value};
  if(fWashTouched||wash!==washDef(data))data.wash=wash;
  if(price>0&&price<1e6)data.price=price;
  if(editing){const id=editing.id;const old={...(S.items.get(id)||{})};if(!data.wash&&data.wash!==0)delete old.wash;if(!data.price)delete old.price;await put(id,{...old,...data});closeSheet();toast('Updated.');return}
  if(!cur){toast('Choose a photo first, or close this and load a sample closet.');return}
  const id='i_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const btn=$('#saveBtn');btn.disabled=true;
  try{const ph=await storePhoto(id,cur);await put(id,{...data,...ph,at:Date.now(),worn:null,wears:0,since:0,state:'ready'})}finally{btn.disabled=false}
  nextInQueue();
}
async function loadSample(who){
  const set=(who==='his'?HIS:HER);let t=Date.now();toast('Hanging the sample closet…');
  for(const row of set){t--;const it=mk(row),x=SAMPLE_STATE[row[6]]||{};const doc={kind:'item',...it,season:'all',at:x.age?Date.now()-x.age*864e5:t,worn:x.worn?addDays(today(),-x.worn):null,wears:x.wears||0,since:x.since||0,state:x.state||'ready',sample:true};if(x.state==='laundry')doc.inLaundry=addDays(today(),-x.worn);put('i_s_'+row[6],doc,true)}
  render();toast('Sample closet ready. Try planning your week.');
}

/* outfits */
function scoreSet(ps){let t=0,n=0;for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const r=pairScore(ps[i],ps[j]).s;t+=(ps[i].cat==='shoes'||ps[j].cat==='shoes')?r*.6+.34:r;n++}return n?t/n:.5}
function outfits(opt){
  const L=opt.lock?byId(opt.lock):null,gym=opt.occ==='gym';
  const ok0=it=>it.state!=='gone'&&(opt.avail?opt.avail(it):it.state!=='laundry');
  const all=items().filter(ok0);if(L&&!all.some(i=>i.id===L.id))all.push(L);
  const wxOk=i=>!(opt.weather==='hot'&&i.season==='winter')&&!(opt.weather==='cold'&&i.season==='summer');
  const fits=i=>gym?(i.occ||[]).includes('gym')||(i.cat==='shoes'&&['sneakers','sports shoes'].includes(i.type)):!i.occ||!i.occ.length||i.occ.includes(opt.occ);
  const of=(src,c)=>src.filter(i=>i.cat===c),enough=src=>(of(src,'top').length&&of(src,'bottom').length)||(!gym&&of(src,'one').length);
  let use=all.filter(i=>fits(i)&&wxOk(i));if(L&&!use.some(i=>i.id===L.id))use.push(L);
  if(!enough(use)){if(gym){const r=[];r.reason=enough(items().filter(i=>i.state!=='gone'&&fits(i)))?'gymwash':'gym';return r}use=all.filter(wxOk);if(L&&!use.some(i=>i.id===L.id))use.push(L)}
  const tops=of(use,'top'),bots=of(use,'bottom'),ones=gym?[]:of(use,'one'),lays=gym?[]:of(use,'layer'),shoes=of(use,'shoes'),accs=gym?[]:of(use,'acc');
  let bases=[];for(const a of tops)for(const b of bots)bases.push([a,b]);for(const o of ones)bases.push([o]);
  if(L&&['top','bottom','one'].includes(L.cat))bases=bases.filter(b=>b.some(p=>p.id===L.id));
  const ctx={occ:opt.occ,weather:opt.weather,date:opt.date||today(),recent:opt.recent};
  const wantLayer=opt.weather==='cold'||opt.weather==='rain'||['office','party'].includes(opt.occ);
  const res=[];
  for(const b of bases){
    let ps=b;
    const sh=L&&L.cat==='shoes'?[L]:shoes;
    if(sh.length){let best=null,bs=-1;for(const s of sh){const r=rate([...b,s],ctx).score;if(r>bs){bs=r;best=s}}ps=[...ps,best]}
    let sc=rate(ps,ctx).score;
    if(L&&L.cat==='layer'){ps=[L,...ps];sc=rate(ps,ctx).score}
    else if(wantLayer)for(const l of lays){const n=[l,...ps],r=rate(n,ctx).score;if(r>sc){sc=r;ps=n}}
    res.push({ps,sc:sc+(opt.jitter||0)*Math.random()});
  }
  res.sort((a,b)=>b.sc-a.sc);
  const out=[];for(const r of res){const used=r.ps.filter(p=>['top','bottom','one'].includes(p.cat)).map(p=>p.id);if(!L&&out.some(o=>o.ps.filter(p=>used.includes(p.id)).length>=Math.min(2,used.length)))continue;out.push(r);if(out.length===3)break}
  return out.map(o=>{
    let ps=o.ps;
    if(L&&L.cat==='acc')ps=[...ps,L];
    else if(accs.length){const core=ps.filter(p=>p.cat!=='shoes');let ba=null,bv=.72;for(const a of accs){if(a.occ&&a.occ.length&&!a.occ.includes(opt.occ))continue;const v=core.reduce((t,p)=>t+pairScore(a,p).s,0)/core.length;if(v>bv){bv=v;ba=a}}if(ba)ps=[...ps,ba]}
    const r=rate(ps,ctx);return{ids:ps.map(p=>p.id),score:r.score,s10:r.s10,...explain(ps,opt)};
  });
}
function explain(ps,opt){
  const core=ps.filter(p=>!['shoes','layer','acc'].includes(p.cat));if(!core.length)return{title:'Your outfit',why:''};const a=core[0],b=core[1];
  let why=a&&b?pairScore(a,b).why:`${cap(info(core[0].hex).name)} on its own is the statement.`;
  const s=ps.find(p=>p.cat==='shoes');if(s)why+=` ${cap(info(s.hex).name)} ${s.type} finish it.`;
  if(ps.find(p=>p.cat==='layer')&&(opt.weather==='cold'||opt.weather==='rain'))why+=' The layer keeps you warm.';
  const x=ps.find(p=>p.cat==='acc');if(x)why+=` Add the ${info(x.hex).name} ${x.type}.`;
  const names=core.map(p=>info(p.hex).name);
  return{title:names.length>1?`${cap(names[0])} and ${names[1]}`:cap(names[0]),why};
}

/* wearing and washing */
function wornData(raw,d){const n={...raw,worn:d,wears:(raw.wears||0)+1,since:(raw.since||0)+1},w=washEvery(raw);if(w>0&&n.since>=w){n.state='laundry';n.inLaundry=d;n.since=0}return n}
function wearIds(ids,d){const prev=[];let moved=0;for(const id of ids){const it=S.items.get(id);if(!it||it.state==='gone')continue;prev.push([id,{...it}]);const n=wornData(it,d);if(n.state==='laundry'&&it.state!=='laundry')moved++;put(id,n,true)}return{prev,moved}}
function wearItem(id){const it=S.items.get(id);if(!it)return;const {prev,moved}=wearIds([id],today());render();toast(moved?`${it.name} is in the laundry basket now.`:`Marked ${it.name} as worn today.`,()=>{for(const [k,v] of prev)put(k,v,true);render()})}
function wearLook(d,li){
  const looks=looksOf(planOf(d)),l=looks[li];if(!l||l.worn)return;
  const before=planOf(d)?JSON.parse(JSON.stringify(planOf(d))):null;
  const {prev,moved}=wearIds(l.ids,d);looks[li]={...l,worn:true};savePlan(d,looks,true);render();
  toast(moved?`Enjoy! ${moved} piece${moved===1?'':'s'} went to the laundry basket.`:'Enjoy! Marked as worn.',()=>{for(const [k,v] of prev)put(k,v,true);if(before)put('p_'+d,before,true);render()});
}
function washIds(ids){const prev=[];for(const id of ids){const it=S.items.get(id);if(!it||it.state!=='laundry')continue;prev.push([id,{...it}]);const n={...it,state:'ready',since:0,washed:today()};delete n.inLaundry;put(id,n,true)}LS.sel.clear();render();if(prev.length)toast(`${prev.length} piece${prev.length===1?' is':'s are'} back in your closet.`,()=>{for(const [k,v] of prev)put(k,v,true);render()})}
function toWash(id){const it=S.items.get(id);if(!it)return;put(id,{...it,state:'laundry',inLaundry:today(),since:0});toast(`${it.name} is in the laundry basket.`)}

/* week planner */
const WK={sel:'',li:0,alt:null,aiBusy:false,msg:''};
const WD={daily:[0,1,2,3,4,5,6],twice:[0,3],weekly:[0]};
const WASHTXT={daily:'every day',twice:'on Wednesdays and Sundays',weekly:'on Sundays'};
const WX=[['hot','Hot'],['mild','Mild'],['cold','Cold'],['rain','Rainy']];
const dow=iso=>new Date(iso+'T12:00:00').getDay();
const week=()=>{const t=today();return Array.from({length:7},(_,i)=>addDays(t,i))};
const dayName=iso=>{const t=today();if(iso===t)return'Today';if(iso===addDays(t,1))return'Tomorrow';return new Date(iso+'T12:00:00').toLocaleDateString('en-IN',{weekday:'long'})};
const dShort=iso=>new Date(iso+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const defOcc=d=>{const w=dow(d);return w===0||w===6?ST.we:ST.wk};
const planOf=d=>S.plans.get('p_'+d);
const newLook=(d,occ)=>({occ:occ||defOcc(d),weather:'mild',ids:[],lock:'',title:'',why:'',worn:false,ai:false});
function looksOf(p){
  if(!p)return[];
  const fix=l=>({occ:OCC.includes(l.occ)?l.occ:'casual',weather:WX.some(w=>w[0]===l.weather)?l.weather:'mild',ids:Array.isArray(l.ids)?l.ids.filter(x=>typeof x==='string'):[],lock:typeof l.lock==='string'?l.lock:'',title:String(l.title||'').slice(0,60),why:String(l.why||'').slice(0,260),worn:!!l.worn,ai:!!l.ai});
  if(Array.isArray(p.looks))return p.looks.filter(l=>l&&typeof l==='object').slice(0,3).map(fix);
  if(Array.isArray(p.ids))return[fix({occ:p.occ,ids:p.ids,title:p.title,why:p.why})];
  return[];
}
function savePlan(d,looks,quiet){const id='p_'+d;if(!looks.length){if(S.plans.has(id))del(id);return}const f=looks[0];put(id,{kind:'plan',date:d,looks,ids:f.ids,title:f.title,why:f.why,occ:f.occ,at:Date.now()},quiet)}
function cleanFrom(d){const ws=WD[ST.wash]||WD.twice;let x=d;for(let k=0;k<8;k++){if(ws.includes(dow(x)))return addDays(x,1);x=addDays(x,1)}return addDays(d,1)}
function simulate(skip){
  const t=today(),st=new Map();
  for(const it of live())st.set(it.id,{c:it.state==='laundry'?cleanFrom(t):null,n:it.since||0,w:washEvery(it)});
  const conf=new Map(),before=new Map();
  for(const d of week()){
    const snap=new Map();for(const [id,s] of st)snap.set(id,s.c&&s.c>d?s.c:null);before.set(d,snap);
    if(d===skip)continue;
    for(const l of looksOf(planOf(d))){if(l.worn)continue;for(const id of l.ids){const s=st.get(id);if(!s)continue;if(s.c&&s.c>d){if(!conf.has(d))conf.set(d,[]);conf.get(d).push({id,c:s.c})}s.n++;if(s.w>0&&s.n>=s.w){s.c=cleanFrom(d);s.n=0}}}
  }
  return{conf,before};
}
function availFor(d,li,looks){
  const before=simulate(d).before.get(d)||new Map(),used=new Set();
  looks.forEach((x,i)=>{if(i!==li)x.ids.forEach(id=>used.add(id))});
  return it=>it.state!=='gone'&&!before.get(it.id)&&!(d===today()&&it.state==='laundry')&&!(used.has(it.id)&&!['shoes','acc'].includes(it.cat));
}
function pickFor(d,li,look,looks,jitter){
  const avail=availFor(d,li,looks),recent=new Set();
  for(const k of [1,2])looksOf(planOf(addDays(d,-k))).forEach(x=>x.ids.forEach(id=>recent.add(id)));
  return{res:outfits({occ:look.occ,weather:look.weather,lock:look.lock,avail,recent,date:d,jitter:jitter||0}),avail};
}
function autoPick(d,li,jitter,undo){
  const looks=looksOf(planOf(d));if(!looks.length)looks.push(newLook(d));if(!looks[li])looks[li]=newLook(d);
  const before=planOf(d)?JSON.parse(JSON.stringify(planOf(d))):null;
  let {res}=pickFor(d,li,looks[li],looks,jitter);
  if(!res[0]&&looks.length>1){const r2=pickFor(d,0,looks[li],[looks[li]],jitter).res;if(r2[0]){const take=new Set(r2[0].ids.filter(id=>{const c=(S.items.get(id)||{}).cat;return c!=='shoes'&&c!=='acc'}));looks[li]={...looks[li],ids:r2[0].ids,title:r2[0].title,why:r2[0].why};looks.forEach((x,i)=>{if(i===li||x.worn||!x.ids.some(id=>take.has(id)))return;const r3=pickFor(d,i,x,looks,0).res;looks[i]=r3[0]?{...x,ids:r3[0].ids,title:r3[0].title,why:r3[0].why,ai:false}:{...x,ids:[],title:'',why:''}});res=r2}}
  WK.msg=res.reason||(res.length?'':'none');
  looks[li]=res[0]?{...looks[li],ids:res[0].ids,title:res[0].title,why:res[0].why,ai:false}:{...looks[li],ids:[],title:'',why:''};
  savePlan(d,looks);
  if(undo&&before&&res[0])toast(`New ${ol(looks[li].occ).toLowerCase()} look for ${dayName(d).toLowerCase()==='today'?'today':dayName(d)}.`,()=>{put('p_'+d,before)});
}
function planWeek(){
  let n=0;
  for(const d of week()){
    const looks=looksOf(planOf(d));if(!looks.length)looks.push(newLook(d));let ch=!planOf(d);
    looks.forEach((l,i)=>{if(l.ids.length||l.worn)return;const {res}=pickFor(d,i,l,looks,0);if(res[0]){looks[i]={...l,ids:res[0].ids,title:res[0].title,why:res[0].why};n++}ch=true});
    if(ch)savePlan(d,looks,true);
  }
  render();toast(n?`Planned ${n} look${n===1?'':'s'}. Tap any day to change it.`:'Every day already has a look. Tap a day to change it.');
}
function clearWeek(){const old=[];for(const d of week()){const p=planOf(d);if(p&&!looksOf(p).some(l=>l.worn)){old.push(['p_'+d,JSON.parse(JSON.stringify(p))]);S.plans.delete('p_'+d);if(S.mode==='db'){try{col.doc('p_'+d).delete()}catch(e){}}}}if(S.mode!=='db')saveLocal();render();if(old.length)toast('Week cleared.',()=>{for(const [k,v] of old)put(k,v,true);render()})}
function setLook(d,fn,pick){const looks=looksOf(planOf(d));if(!looks.length)looks.push(newLook(d));const li=Math.min(WK.li,looks.length-1);looks[li]=fn({...looks[li]});savePlan(d,looks,true);if(pick)autoPick(d,li,0,true);else render()}
function editIds(d,fn){setLook(d,l=>{const ids=fn(l.ids.slice());const ps=ids.map(byId).filter(Boolean),e=explain(ps,l);return{...l,ids,lock:ids.includes(l.lock)?l.lock:'',title:ps.length?e.title:'',why:ps.length?e.why:'',ai:false}})}
function vWeek(v){
  const all=live(),days=week();
  if(!days.includes(WK.sel)){const nl=nextLook();WK.sel=nl?nl.d:days[0];WK.li=0}
  const enough=all.some(i=>i.cat==='one')||(all.some(i=>i.cat==='top')&&all.some(i=>i.cat==='bottom'));
  const sim=simulate(),sel=(id,cur,opts)=>`<select id="${id}">${opts.map(([k,t])=>`<option value="${k}" ${k===cur?'selected':''}>${t}</option>`).join('')}</select>`;
  v.innerHTML=head('Your week','Choose what each day is for. Drobe picks the outfit, skips what is still in the wash, and rates every combo out of 10.',`<button class="btn" id="planAll" ${enough?'':'disabled'}>Plan my week</button>`)+
  (enough?'':`<div class="pnl" style="margin-bottom:18px"><p>Add at least one top and one bottom, or a dress or saree, to start planning. <a href="#closet">Go to closet</a></p></div>`)+
  `<div class="wset"><label>Wash day ${sel('stWash',ST.wash,[['daily','Every day'],['twice','Wednesday and Sunday'],['weekly','Sunday only']])}</label><label>Weekdays are for ${sel('stWk',ST.wk,OCC.map(o=>[o,ol(o)]))}</label><label>Weekends are for ${sel('stWe',ST.we,OCC.map(o=>[o,ol(o)]))}</label><button type="button" class="linkb" id="clearWeek">Clear the week</button></div>
  <div class="days7" role="group" aria-label="Choose a day">${days.map(d=>dayCard(d,sim)).join('')}</div>
  <div id="dayEd">${editorHTML(WK.sel,sim)}</div>`;
}
function dayCard(d,sim){
  const ls=looksOf(planOf(d)),l0=ls.find(l=>l.ids.length),ps=l0?l0.ids.map(byId).filter(Boolean):[],r=ps.length?rate(ps,{occ:l0.occ,weather:l0.weather,date:d}):null,cf=(sim.conf.get(d)||[]).length;
  return`<button type="button" class="dc${d===WK.sel?' on':''}" data-day="${d}" aria-pressed="${d===WK.sel}"><span class="dn">${esc(dayName(d))}</span><span class="dd">${esc(dShort(d))}</span><span class="dt">${ps.length?ps.filter(p=>p.cat!=='acc').slice(0,4).map(p=>`<i>${art(p)}</i>`).join(''):'<em>Not planned</em>'}</span><span class="dl">${esc((ls.length?ls:[newLook(d)]).map(x=>ol(x.occ)).join(' + '))}</span><span class="df">${r?`<b class="rt ${rc(r.s10)}">${r.s10.toFixed(1)}</b>`:''}${cf?'<span class="wn">Wash first</span>':''}${ls.length&&ls.every(x=>x.worn)?'<span class="wd">Worn</span>':''}</span></button>`;
}
function editorHTML(d,sim){
  const looks=looksOf(planOf(d)),show=looks.length?looks:[newLook(d)];if(WK.li>=show.length)WK.li=0;
  const li=WK.li,l=show[li],ps=l.ids.map(byId).filter(Boolean),avail=availFor(d,li,show),ctx={occ:l.occ,weather:l.weather,date:d};
  const conf=(sim.conf.get(d)||[]).filter(c=>l.ids.includes(c.id)),dn=dayName(d),dnl=dn==='Today'||dn==='Tomorrow'?dn.toLowerCase():dn;
  const tabs=show.map((x,i)=>`<button type="button" class="lt" data-look="${i}" aria-pressed="${i===li}">${esc(ol(x.occ))}${x.worn?' · worn':''}</button>`).join('')+(looks.length&&looks.length<3?`<button type="button" class="lt add" data-addlook>+ Add a look</button>`:'');
  const lockable=live().filter(i=>['top','bottom','one','layer','shoes'].includes(i.cat)&&avail(i)).sort((a,b)=>((b.occ||[]).includes(l.occ)?1:0)-((a.occ||[]).includes(l.occ)?1:0));
  const left=`<div class="pnl st">
    <span class="lab" style="margin-top:0">What is ${esc(dnl)} for?</span>
    <div class="wrapchips">${OCC.map(o=>`<button type="button" class="chip" data-wocc="${o}" aria-pressed="${l.occ===o}">${ol(o)}</button>`).join('')}</div>
    <span class="lab">Weather</span><div class="wrapchips">${WX.map(([k,t])=>`<button type="button" class="chip" data-wwx="${k}" aria-pressed="${l.weather===k}">${t}</button>`).join('')}</div>
    <span class="lab">I want to wear…</span><div class="pick" role="group" aria-label="Build the outfit around a piece"><button type="button" data-wlock="" aria-pressed="${!l.lock}"><div class="any">Any</div>Drobe picks</button>${lockable.map(i=>`<button type="button" data-wlock="${esc(i.id)}" aria-pressed="${l.lock===i.id}"><div>${art(i)}</div>${esc(i.name)}</button>`).join('')}</div>
    <p class="note" style="margin-top:6px">Pick the piece you have in mind. Drobe finds what goes best with it.</p>
    <div class="row2" style="margin-top:16px"><button type="button" class="btn" id="wPick">${ps.length?'Pick again':'Pick my outfit'}</button><button type="button" class="btn o ai" id="wAI" ${WK.aiBusy?'disabled':''}>Ask the AI stylist</button></div>
    ${looks.length?`<p style="margin-top:16px"><button type="button" class="linkb" data-rmlook>Remove this ${esc(ol(l.occ).toLowerCase())} look</button></p>`:''}
  </div>`;
  let right;
  if(WK.aiBusy)right=`<div class="pnl"><p class="status"><span class="spin"></span> The stylist is looking through your clean clothes…</p></div>`;
  else if(!ps.length){const gym=l.occ==='gym'&&WK.msg==='gym',gw=l.occ==='gym'&&WK.msg==='gymwash';right=`<div class="pnl wempty"><h3>${gym?'No gym wear yet':gw?'Your gym clothes are in the wash':'Nothing picked yet'}<span class="dot">.</span></h3><p>${gym?'Add your gym clothes and tag them Gym. Drobe will never send you to the gym in a kurta.':gw?'Wash them before this day, or add another gym top or bottom.':WK.msg==='none'&&l.ids.length===0&&planOf(d)?'Everything that fits is in the wash that day. Wash sooner, or choose another occasion.':'Choose what the day is for and Drobe picks the best outfit from the clean clothes in your closet.'}</p></div>`}
  else right=`<div class="outfit best"><div class="stack">${ps.filter(p=>p.cat!=='acc').map(p=>`<div>${art(p)}</div>`).join('')}</div><div><div class="ttl"><b>${esc(l.title||explain(ps,ctx).title)}</b>${l.ai?'<em>AI stylist</em>':''}</div><p class="why">${esc(l.why||explain(ps,ctx).why)}</p>${conf.length?`<p class="warnl">${conf.map(c=>{const it=byId(c.id);return it?`${esc(it.name)} will still be in the wash (clean ${esc(dayName(c.c)==='Tomorrow'?'tomorrow':dShort(c.c))}).`:''}).join(' ')} Wash it sooner or swap it.</p>`:''}<div class="acts">${d===today()&&!l.worn?`<button type="button" class="btn b sm" data-wearlook="${d}|${li}">I'm wearing this</button>`:''}${l.worn?'<span class="pill">Worn</span>':''}<button type="button" class="btn o sm" data-mirror="${esc(ps.map(p=>p.id).join(','))}">See it on me</button></div></div></div>
  <div class="pnl"><p class="lab" style="margin-top:0">Your combo, rated</p>${rateHTML(ps,ctx,avail,true)}</div>
  <div class="pnl slots"><p class="lab" style="margin-top:0">Pieces</p><p class="note" style="margin:-4px 0 6px">Not sure about one? Tap Change to see what goes best with the rest.</p>${slotsHTML(l,ps,ctx,avail)}</div>`;
  return`<div class="dayhd"><h2>${esc(dn)}<span class="dot">.</span> <small>${esc(dShort(d))}</small></h2><div class="tabs" role="group" aria-label="Looks for this day">${tabs}</div></div><div class="two wed">${left}<div class="wright">${right}</div></div>`;
}
const SLOT=[['layer','Layer'],['top','Top'],['one','Dress or saree'],['bottom','Bottom'],['shoes','Shoes'],['acc','Accessory']];
function slotsHTML(l,ps,ctx,avail){
  const all=live(),rows=[];
  for(const [c,lab] of SLOT){
    const p=ps.find(x=>x.cat===c),opt=['layer','shoes','acc'].includes(c);
    if(!p){if(opt&&all.some(i=>i.cat===c)&&!(l.occ==='gym'&&c!=='shoes'))rows.push(`<div class="slot add"><button type="button" class="linkb" data-alt="${c}" aria-expanded="${WK.alt===c}">+ Add ${c==='acc'?'an accessory':c==='layer'?'a layer':'shoes'}</button></div>${WK.alt===c?altsHTML(c,null,ps,ctx,avail):''}`);continue}
    rows.push(`<div class="slot"><div class="th">${art(p)}</div><div><small>${lab}</small><b>${esc(p.name)}</b>${p.state==='laundry'?'<span class="warn">In the laundry right now</span>':''}</div><div class="sa"><button type="button" class="btn o sm" data-alt="${c}" aria-expanded="${WK.alt===c}">${WK.alt===c?'Close':'Change'}</button>${opt?`<button type="button" class="btn o sm" data-rmslot="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">Remove</button>`:''}</div></div>${WK.alt===c?altsHTML(c,p,ps,ctx,avail):''}`);
  }
  return rows.join('');
}
function altsHTML(c,cur,ps,ctx,avail){
  const cands=live().filter(i=>i.cat===c&&(!cur||i.id!==cur.id)&&!ps.some(q=>q.id===i.id));
  if(!cands.length)return`<div class="alts"><p class="note">No other ${esc(CATS[c].label.toLowerCase())} in your closet yet.</p></div>`;
  const anchor=ps.find(p=>p.cat!==c&&['top','bottom','one'].includes(p.cat))||ps.find(p=>p.cat!==c);
  const rows=cands.map(i=>{const n=cur?ps.map(p=>p.id===cur.id?i:p):[...ps,i],r=rate(n,ctx);return{i,r,ok:avail(i),why:anchor?pairScore(i,anchor).why:''}}).sort((a,b)=>(b.ok-a.ok)||(b.r.s10-a.r.s10));
  return`<div class="alts">${rows.slice(0,8).map(x=>`<button type="button" class="alt${x.ok?'':' off'}" ${x.ok?`data-swap="${esc((cur?cur.id:'')+'|'+x.i.id)}"`:'disabled'}><span class="th">${art(x.i)}</span><span class="tx"><b>${esc(x.i.name)}</b><small>${x.ok?esc(x.why):x.i.state==='laundry'?'In the laundry':'In the wash that day'}</small></span><em class="${rc(x.r.s10)}">${x.r.s10.toFixed(1)}</em></button>`).join('')}</div>`;
}
async function askStylistLook(d){
  if(!sample||WK.aiBusy)return;
  const looks=looksOf(planOf(d)),show=looks.length?looks:[newLook(d)],li=Math.min(WK.li,show.length-1),l=show[li];
  const {res,avail}=pickFor(d,li,l,show,0);
  const list=live().filter(avail).map(i=>({id:i.id,name:i.name,category:i.cat,type:i.type,colour:info(i.hex).name,pattern:i.pattern,occasions:(i.occ||[]).map(ol),season:i.season,daysSinceWorn:daysSince(i.worn)}));
  WK.aiBusy=true;render();
  try{
    const r=await sample.json(`You are Drobe, a warm, sharp personal stylist. Pick outfits ONLY from these clean, available pieces (JSON): ${JSON.stringify(list)}
Request: occasion "${ol(l.occ)}", weather "${l.weather}"${l.lock?`, must include item id "${l.lock}"`:''}.
Rules: each outfit is one top plus one bottom, or one dress or saree (category "one"); add one pair of shoes if any exist; add a layer only for cold or rainy weather, office or party; add at most one accessory when it suits the occasion; for the gym use only gym pieces. Use colour harmony: neutrals ground colours, avoid two busy patterns. Reply with JSON only: {"outfits":[{"ids":["item ids"],"title":"3 to 5 words","why":"one friendly sentence on why the colours and pieces work"}]} with up to 3 outfits, best first.`,{modelTier:'default'});
    const ok=r&&Array.isArray(r.outfits)?r.outfits.find(o=>o&&Array.isArray(o.ids)&&o.ids.length&&o.ids.every(id=>list.some(x=>x.id===id))):null;
    const now=looksOf(planOf(d));if(!now.length)now.push(newLook(d));const cur=now[li]||{...l};
    if(ok)now[li]={...cur,occ:l.occ,weather:l.weather,ids:[...new Set(ok.ids)],title:String(ok.title||'Stylist pick').slice(0,40),why:String(ok.why||'').slice(0,220),ai:true};
    else{if(res[0])now[li]={...cur,ids:res[0].ids,title:res[0].title,why:res[0].why,ai:false};toast("The stylist's answer was unclear, so here is Drobe's own pick.")}
    savePlan(d,now,true);
  }catch(e){toast(e&&e.code==='not_granted'?'AI was not allowed, so nothing changed.':'The stylist is busy. Try again in a minute.')}
  WK.aiBusy=false;render();
}

/* laundry */
const LS={sel:new Set()};
function needSoon(){const m=new Map();for(const d of week())for(const l of looksOf(planOf(d))){if(l.worn)continue;for(const id of l.ids){const it=S.items.get(id);if(it&&it.state==='laundry'&&!m.has(id))m.set(id,{d,occ:l.occ})}}return m}
function vLaundry(v){
  const all=live(),bag=all.filter(i=>i.state==='laundry').sort((a,b)=>(a.inLaundry||'')<(b.inLaundry||'')?-1:1),need=needSoon();
  const due=all.filter(i=>i.state!=='laundry'&&(i.since||0)>0&&washEvery(i)>1);
  for(const id of [...LS.sel])if(!bag.some(i=>i.id===id))LS.sel.delete(id);
  const cf=new Map();for(const [d,list] of simulate().conf)for(const c of list)if(!cf.has(c.id))cf.set(c.id,{d,c:c.c});
  const first=bag.filter(i=>cf.has(i.id)).sort((a,b)=>cf.get(a.id).d<cf.get(b.id).d?-1:1);
  const when=d=>{const n=dayName(d);return n==='Today'||n==='Tomorrow'?n.toLowerCase():n};
  v.innerHTML=head('Laundry',bag.length?`${bag.length} piece${bag.length===1?'':'s'} in the basket. You wash ${WASHTXT[ST.wash]}.`:'The basket is empty. Everything is clean and ready to wear.',bag.length?`<button class="btn" data-washall>All washed</button>`:'')+
  `<div class="wset"><label>Wash day <select id="stWash">${[['daily','Every day'],['twice','Wednesday and Sunday'],['weekly','Sunday only']].map(([k,t])=>`<option value="${k}" ${k===ST.wash?'selected':''}>${t}</option>`).join('')}</select></label><span class="note">Worn pieces drop in here by themselves. Jeans wait 3 wears and layers 4; shoes, bags and watches never come here. Change it for any piece in Edit.</span></div>`+
  (first.length?`<div class="pnl needp"><p class="lab" style="margin-top:0">Wash these before your next wash day</p>${first.map(i=>{const n=cf.get(i.id),pl=need.get(i.id);return`<div class="lrow"><div class="th">${art(i)}</div><div><b>${esc(i.name)}</b><span>Planned for ${esc(when(n.d))}${pl?` · ${esc(ol(pl.occ))}`:''}, but your next wash is ${esc(when(addDays(n.c,-1)))}</span></div><button class="btn o sm" data-washed="${esc(i.id)}">Washed</button></div>`}).join('')}</div>`:'')+
  (bag.length?`<div class="lbar"><span>${LS.sel.size?`${LS.sel.size} selected`:'Tap the pieces you washed'}</span><button class="btn sm" data-washsel ${LS.sel.size?'':'disabled'}>Put back in closet</button></div><div class="grid lgrid">${bag.map(i=>{const n=need.get(i.id),dd=daysSince(i.inLaundry);return`<button type="button" class="card lcard" data-lsel="${esc(i.id)}" aria-pressed="${LS.sel.has(i.id)}"><span class="ph">${art(i)}<span class="tick" aria-hidden="true">✓</span></span><span class="meta"><b>${esc(i.name)}</b><span>${dd===null?'In the basket':dd<=0?'In since today':dd===1?'In since yesterday':`In for ${dd} days`}</span>${n?`<span class="need">Needed ${esc(when(n.d))}</span>`:''}</span></button>`}).join('')}</div>`:`<div class="pnl lempty"><h3>All clean<span class="dot">.</span></h3><p>When you tap "I'm wearing it", worn pieces land here. Put them back after washing and the planner can pick them again.</p></div>`)+
  (due.length?`<div class="pnl" style="margin-top:22px"><p class="lab" style="margin-top:0">Worn, not due for a wash yet</p>${due.map(i=>`<div class="lrow"><div class="th">${art(i)}</div><div><b>${esc(i.name)}</b><span>Worn ${i.since} of ${washEvery(i)} times since the last wash</span></div><button class="btn o sm" data-towash="${esc(i.id)}">Wash now</button></div>`).join('')}</div>`:'');
}

/* colours */
const C={hex:'#e4a615',a:null,b:null,q:'',ans:'',busy:false};
function vColours(v){
  const all=live(),inf=info(C.hex),h=harmony(C.hex);
  const neutrals=[['#22293c','Navy'],['#f3f3f5','White'],['#181817','Black'],['#d2c8bb','Beige'],['#808489','Grey']].filter(n=>info(n[0]).name!==inf.name).slice(0,4);
  const me={hex:C.hex,pattern:'solid',type:'top',occ:[]};
  const ranked=all.map(i=>({...i,...pairScore(me,i)})).sort((a,b)=>b.s-a.s);
  const good=ranked.filter(r=>r.s>=.75).slice(0,5),bad=ranked.filter(r=>r.s<.55).slice(0,3);
  const picker=(k,sel)=>`<div class="pick" role="group" aria-label="Pick a piece">${all.map(i=>`<button type="button" data-${k}="${esc(i.id)}" aria-pressed="${sel===i.id}"><div>${art(i)}</div>${esc(i.name)}</button>`).join('')}</div>`;
  const A=C.a&&byId(C.a),B=C.b&&byId(C.b),vs=A&&B&&A.id!==B.id?pairScore(A,B):null;
  v.innerHTML=head('Colour advisor','Choose a colour or one of your pieces. See what works with it.')+
  `<div class="two"><div class="pnl st"><div class="wheelbox">${wheel(C.hex,260)}</div>
  <div class="f" style="margin-top:18px"><span>Pick any colour</span><div class="cr"><input type="color" id="cHex" value="${esc(C.hex)}"><span><b style="color:var(--ink)">${esc(cap(inf.name))}</b> · ${inf.neutral?'a neutral, goes with almost everything':'a colour; pair it with neutrals or its neighbours'}</span></div></div>
  ${all.length?`<span class="lab">Or start from a piece</span>${picker('cfrom',null)}`:''}
  </div><div style="display:grid;gap:18px">
  <div class="pnl"><div class="swl"><p class="lab" style="margin-top:0">Always safe with ${esc(inf.name)}</p>${neutrals.map(([x,n])=>`<div><i style="background:${x}"></i>${n}<small>Neutral</small></div>`).join('')}
  <p class="lab">Beautiful together</p>${h.analog.map(x=>`<div><i style="background:${x}"></i>${esc(cap(info(x).name))}<small>Blends, next to it</small></div>`).join('')}${h.comp.map(x=>`<div><i style="background:${x}"></i>${esc(cap(info(x).name))}<small>Bold, the opposite</small></div>`).join('')}${h.tri.map(x=>`<div><i style="background:${x}"></i>${esc(cap(info(x).name))}<small>Playful, use small</small></div>`).join('')}</div></div>
  ${all.length?`<div class="pnl" style="padding:0"><p class="lab" style="padding:20px 18px 0">From your closet</p>${good.length?`<div class="bars">${good.map((r,i)=>bar(r,r.s,r.why,i===0)).join('')}</div>`:'<p style="padding:0 18px 18px;color:var(--mut)">Nothing in your closet is a strong match yet.</p>'}${bad.length?`<p class="lab" style="padding:0 18px;border-top:1px solid var(--line);padding-top:18px">Keep apart</p><div class="bars">${bad.map(r=>bar(r,r.s,r.why,false)).join('')}</div>`:''}</div>
  <div class="pnl"><p class="lab" style="margin-top:0">Does this go with that?</p><p style="font-size:14px;color:var(--mut);margin-bottom:6px">First piece</p>${picker('ca',C.a)}<p style="font-size:14px;color:var(--mut);margin:6px 0">Second piece</p>${picker('cb',C.b)}${vs?`<div class="verdict"><span class="big" style="color:${vs.s>=.75?'var(--ok)':vs.s>=.55?'var(--ink)':'var(--warn)'}">${pct(vs.s)}%</span><div><b>${vs.s>=.75?'Yes, wear them together.':vs.s>=.55?'It works, with care.':'Better not.'}</b><p style="color:var(--mut)">${esc(vs.why)}</p></div></div>`:''}</div>`:''}
  <div class="pnl" id="askBox" ${sample?'':'hidden'}><p class="lab" style="margin-top:0">Ask the stylist about colour</p><form class="row2" id="askForm"><input id="askQ" maxlength="200" placeholder="Will a mustard kurta go with olive pants?" value="${esc(C.q)}" aria-label="Your colour question"><button class="btn" type="submit" ${C.busy?'disabled':''}>Ask</button></form><div class="answer" id="ans" aria-live="polite">${esc(C.ans)||'<span style="color:var(--mut)">Answers use your closet when it helps.</span>'}</div></div>
  </div></div>`;
}
async function askColour(q){
  if(!sample||C.busy)return;C.q=q;C.busy=true;C.ans='';const el=$('#ans');if(el)el.textContent='Thinking…';
  const closet=live().slice(0,80).map(i=>`${i.name} (${info(i.hex).name} ${i.type}, ${i.pattern})`).join('; ');
  try{const r=await sample(`You are Drobe, a friendly personal stylist. Answer this colour or outfit question in 2 to 4 short sentences, plain text, no lists, no body comments, never suggest buying. If the closet has a good option, name it. Closet: ${closet||'empty'}. Question: ${q}`,{modelTier:'quick',cache:false,onText:({text})=>{C.ans=text;const e=$('#ans');if(e)e.textContent=text}});C.ans=r.text}
  catch(e){C.ans=e&&e.code==='not_granted'?'AI was not allowed for this page.':'The stylist could not answer just now. Try again in a minute.'}
  C.busy=false;const e2=$('#ans');if(e2)e2.textContent=C.ans;
}

/* pair finder */
let P=null;
function vPair(v){
  const all=live();
  if(!all.length){v.innerHTML=head('Pair finder','"I have this. What goes with it?"')+`<div class="empty"><div class="tx"><h2>Add a few pieces first<span class="dot">.</span></h2><p style="color:var(--mut)">Or load a sample closet from your closet page to try it.</p><div class="row"><a class="btn" href="#closet">Go to closet</a></div></div><div class="im"><img src="img/flat-her.jpg" alt=""></div></div>`;return}
  if(!P||!S.items.has(P))P=(all.find(i=>i.cat==='bottom')||all[0]).id;
  const me=byId(P);
  const want={top:['bottom','layer','shoes'],bottom:['top','layer','shoes'],one:['layer','shoes','acc'],layer:['top','bottom','one'],shoes:['bottom','one','top'],acc:['one','top','bottom']}[me.cat]||['top','bottom'];
  const groups=want.map(c=>({c,list:all.filter(i=>i.cat===c&&i.id!==me.id).map(i=>({...i,...pairScore(me,i)})).sort((a,b)=>b.s-a.s)})).filter(g=>g.list.length);
  const look=[me.id,...groups.filter(g=>g.c==='shoes'||(g.c==='top'&&me.cat==='bottom')||(g.c==='bottom'&&me.cat==='top')).map(g=>g.list[0].id)];
  const lp=look.map(byId).filter(Boolean),occ0=(me.occ&&me.occ[0])||'casual',lr=lp.length>1?rate(lp,{occ:occ0}):null;
  v.innerHTML=head('Pair finder','Pick the piece you want to wear. Drobe ranks what goes with it.')+
  `<div class="pnl st" style="margin-bottom:20px"><p class="lab" style="margin-top:0">I want to wear</p><div class="pick" role="group" aria-label="Choose a piece">${all.map(i=>`<button type="button" data-pf="${esc(i.id)}" aria-pressed="${i.id===P}"><div>${art(i)}</div>${esc(i.name)}</button>`).join('')}</div></div>
  <div class="two"><div class="big1"><div class="im">${art(me)}</div><b>${esc(me.name)}</b><p style="color:var(--mut)">${esc(cap(info(me.hex).name))} ${esc(me.type)}${me.pattern&&me.pattern!=='solid'?`, ${esc(me.pattern)}`:''}</p><div class="row2"><button class="btn b" data-buildaround="${esc(me.id)}">Plan it for tomorrow</button>${look.length>1?`<button class="btn o" data-mirror="${esc(look.join(','))}">See it on me</button>`:''}</div>${lr?`<div class="combo"><b class="rt ${rc(lr.s10)}">${lr.s10.toFixed(1)}</b><span>Best combo: ${esc(lp.map(p=>p.name).join(' + '))}. ${esc(lr.label)} for ${esc(ol(occ0).toLowerCase())}.</span></div>`:''}</div>
  <div style="display:grid;gap:18px">${groups.length?groups.map(g=>`<div class="pnl" style="padding:0"><p class="lab" style="padding:18px 18px 0;margin:0 0 6px">Best ${esc(CATS[g.c].label.toLowerCase())}</p><div class="bars">${g.list.slice(0,5).map((r,i)=>bar(r,r.s,r.why,i===0)).join('')}</div></div>`).join(''):`<div class="pnl"><p>Nothing to pair yet. Add ${esc(want.map(c=>CATS[c].label.toLowerCase()).join(' or '))}.</p></div>`}</div></div>`;
}
let bill='m';
function vPlans(v){
  const m=money(reqList());
  v.innerHTML=head('Plans','You are on Free with early access: every feature is open while Drobe is in early access.')+`<div class="toggle" role="group" aria-label="Billing period" style="margin-top:0"><button type="button" data-bill="m" aria-pressed="${bill==='m'}">Monthly</button><button type="button" data-bill="y" aria-pressed="${bill==='y'}">Yearly, save up to 27%</button></div><div class="plans plansapp" id="plansApp"></div>
  <div class="freeband"><div><b>Giving is always free.</b><span>Donation and recycling pickups cost nothing, with or without a plan.</span></div><div><b>Students</b><span>Plus is ₹79 a month with a college ID.</span></div><div><b>Your Drobe credit: ₹${m.credit.toLocaleString('en-IN')}</b><span>Credit from clothes you sell to Drobe pays for Plus first, at launch.</span></div></div>`;
  plansHTML('#plansApp',bill,true);
}

/* buy check */
const WANT={top:['bottom'],bottom:['top'],one:['shoes','layer'],layer:['top','one'],shoes:['bottom','one'],acc:['one','top']};
const CK={item:null,blob:null,price:'',ai:'',aiBusy:false,added:null,reading:false,aiRead:false};
const VD={buy:['Buy it','buy','var(--ok)'],think:['Think twice','','var(--ink)'],skip:['Skip it','skip','var(--warn)']};
const pieceOf=id=>id==='__new'?CK.item:byId(id);
const nearHex=(a,b)=>{const [r,g,bb]=toRgb(a),[R,G,B]=toRgb(b);return Math.hypot(r-R,g-G,bb-B)<48};
const busyP=p=>!!p&&p!=='solid'&&p!=='denim';
const catWords=cs=>{const w=cs.map(c=>CATS[c].label.toLowerCase());return w.length>1?w.slice(0,-1).join(', ')+' and '+w[w.length-1]:w[0]};
const noun=(cat,n)=>({shoes:n===1?'pair of shoes':'pairs of shoes',one:n===1?'dress or saree':'dresses or sarees',acc:n===1?'accessory':'accessories'})[cat]||(n===1?CATS[cat].one:CATS[cat].label).toLowerCase();
function checkItem(it,closet,price=0){
  const of=c=>closet.filter(i=>i.cat===c);
  const want=WANT[it.cat]||['top','bottom'];
  const partners=want.flatMap(of);
  const scored=partners.map(p=>({...p,...pairScore(it,p)})).sort((a,b)=>b.s-a.s);
  const good=scored.filter(p=>p.s>=.75),bad=scored.filter(p=>p.s<.55).sort((a,b)=>a.s-b.s);
  const tops=of('top'),bots=of('bottom'),ones=of('one'),shoes=of('shoes'),lays=of('layer');
  let bases;
  if(it.cat==='top')bases=bots.map(b=>[it,b]);
  else if(it.cat==='bottom')bases=tops.map(t=>[it,t]);
  else if(it.cat==='one')bases=[[it]];
  else{const bb=[];for(const t of tops)for(const b of bots)bb.push([t,b]);for(const o of ones)bb.push([o]);bases=bb.map(b=>[it,...b])}
  const outs=bases.map(b=>{
    let ps=b;
    if(it.cat!=='shoes'&&shoes.length){let best=null,bs=-1;for(const s of shoes){const sc=scoreSet([...ps,s]);if(sc>bs){bs=sc;best=s}}ps=[...ps,best]}
    if(it.cat==='one'&&lays.length){let bl=null,bs=scoreSet(ps);for(const l of lays){const sc=scoreSet([...ps,l]);if(sc>bs){bs=sc;bl=l}}if(bl)ps=[...ps,bl]}
    return{ps,score:scoreSet(ps)};
  }).sort((a,b)=>b.score-a.score);
  const unlocked=outs.filter(o=>o.score>=.72).length;
  const cname=info(it.hex).name;
  const dups=of(it.cat).filter(i=>(nearHex(i.hex,it.hex)||info(i.hex).name===cname)&&busyP(i.pattern)===busyP(it.pattern));
  const gap=!of(it.cat).some(i=>info(i.hex).name===cname);
  const M=partners.length,G=good.length;
  let s=null,verdict='none';
  if(M){s=Math.max(.05,Math.min(.99,.3+.42*Math.min(1,G/3)+.14*G/M+(gap&&G?.08:0)-.16*Math.min(2,dups.length)));verdict=s>=.72?'buy':s>=.5?'think':'skip'}
  const wds=catWords(want),lines=[];
  lines.push(M?(G?`Goes with ${G} of your ${M} ${wds}.`:`None of your ${wds} go well with it.`):`Add your ${wds} first, so Drobe can compare.`);
  if(unlocked)lines.push(['top','bottom','one'].includes(it.cat)?`Makes ${unlocked} new outfit${unlocked===1?'':'s'}.`:`Works in ${unlocked} of your outfits.`);
  if(dups.length)lines.push(`You already own ${dups.length} ${noun(it.cat,dups.length)} in ${cname} or close to it.`);
  else if(gap&&G)lines.push(`It adds a colour your ${CATS[it.cat].label.toLowerCase()} don't have yet.`);
  const per=price&&unlocked?Math.round(price/unlocked):null;
  return{s,verdict,lines,good,bad,outs:outs.slice(0,3),dups,M,G,unlocked,per,price,want};
}
const camSvg='<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 12v5M9.5 14.5h5"/></svg>';
function vCheck(v){
  const it=CK.item;
  v.innerHTML=head('Buy check','Thinking of buying something? Upload it first. Drobe checks it against the clothes you already own.')+
  `<div class="ckg"><div class="pnl st ckp${it?'':' solo'}">
    <div class="drop" id="ckDrop">${it?`<img src="${esc(it.img)}" alt="The piece you are checking">`:''}<label for="ckFile" style="opacity:${it?0:1}">${camSvg}Upload the piece<small>A shop photo, a screenshot from any website, or a mirror photo from the trial room.</small></label><input id="ckFile" type="file" accept="image/*" hidden></div></div>
    ${it?`<div class="pnl st ckfp"><div class="ckf"><p class="lab">Details${CK.aiRead?', read by AI':''}. Fix anything that is wrong.</p>
      <label class="f"><span>What is it</span><input id="ckName" maxlength="40" value="${esc(it.name)}"></label>
      <div class="f"><span>Category</span><div class="wrapchips">${Object.entries(CATS).map(([k,c])=>`<button type="button" class="chip" data-ckcat="${k}" aria-pressed="${k===it.cat}">${c.one}</button>`).join('')}</div></div>
      <label class="f"><span>Type</span><select id="ckType">${CATS[it.cat].types.map(t=>`<option ${t===it.type?'selected':''}>${t}</option>`).join('')}</select></label>
      <div class="f"><span>Main colour</span><div class="cr"><input type="color" id="ckHex" value="${esc(it.hex)}" aria-label="Main colour"><span>${esc(cap(info(it.hex).name))}</span></div></div>
      <label class="f"><span>Pattern</span><select id="ckPat">${PATS.map(p=>`<option ${p===it.pattern?'selected':''}>${p}</option>`).join('')}</select></label>
      <div class="f"><span>Good for</span><div class="wrapchips">${OCC.map(o=>`<button type="button" class="chip" data-ckocc="${o}" aria-pressed="${it.occ.includes(o)}">${ol(o)}</button>`).join('')}</div></div>
      <label class="f"><span>Price (optional)</span><div class="price"><span>₹</span><input id="ckPrice" inputmode="numeric" maxlength="7" placeholder="1299" value="${esc(CK.price)}"></div></label>
      <div class="row2"><label for="ckFile" class="btn o sm" style="cursor:pointer">Change photo</label>${sample&&sampleImg&&CK.blob?`<button type="button" class="btn o sm" id="ckRead" ${CK.reading?'disabled':''}>${CK.aiRead?'Read again with AI':'Read with AI'}</button>`:''}</div>
    </div></div>`:''}
  <div id="ckRes">${ckResHTML()}</div></div>`;
}
function ckResHTML(){
  const all=live();
  if(!CK.item)return`<div class="pnl" style="display:grid;gap:14px"><h3 style="font-size:28px;font-weight:800;font-stretch:125%;letter-spacing:-.02em;line-height:1.05">Your verdict appears here<span class="dot">.</span></h3><p style="color:var(--mut)">Drobe compares the piece with everything you own and tells you straight: buy it, think twice, or skip it.</p><ul class="cklist"><li>How many of your clothes it goes with</li><li>How many new outfits it makes</li><li>What you already own that looks like it</li><li>How it looks on you, before you pay</li></ul>${all.length?'':`<p style="color:var(--mut);font-size:14px">Your closet is empty, so there is nothing to compare with yet. <a href="#closet">Add your clothes</a> or load a sample closet there.</p>`}</div>`;
  if(CK.reading)return`<div class="pnl"><p class="status"><span class="spin"></span> Reading the piece…</p></div>`;
  if(!all.length)return`<div class="pnl" style="display:grid;gap:12px"><p><b>Nothing to compare with yet.</b></p><p style="color:var(--mut)">Drobe compares the piece with your own clothes. Add a few, or load a sample closet to try it now.</p><div class="row2"><button class="btn o sm" data-sample="her">Sample: her closet</button><button class="btn o sm" data-sample="his">Sample: his closet</button></div></div>`;
  const it=CK.item,r=checkItem(it,all.filter(i=>i.id!==CK.added&&i.state!=='gone'),+CK.price||0),v=VD[r.verdict],full=['top','bottom','one'].includes(it.cat);
  return`${v?`<div class="vd ${v[1]}"><span class="big" style="color:${v[2]}">${pct(r.s)}</span><div><small>Drobe says</small><h2>${v[0]}<span class="dot">.</span></h2><p>${esc(r.lines.join(' '))}</p></div></div>`:`<div class="vd"><span class="big" style="color:var(--mut)">–</span><div><small>Drobe says</small><h2>Add more clothes<span class="dot">.</span></h2><p>${esc(r.lines.join(' '))}</p></div></div>`}
  <div class="kv"><div><span>Goes with</span><b>${r.G}<i> / ${r.M}</i></b><span>of your ${esc(catWords(r.want))}</span></div><div><span>${full?'New outfits':'Outfits it fits'}</span><b>${r.unlocked}</b><span>from what you own</span></div><div><span>Similar you own</span><b>${r.dups.length}</b><span>${r.dups.length?'look before you buy':'nothing like it'}</span></div><div><span>Price per outfit</span><b>${r.per?'₹'+r.per.toLocaleString('en-IN'):'–'}</b><span>${r.price?(r.unlocked?`₹${r.price.toLocaleString('en-IN')} ÷ ${r.unlocked} outfit${r.unlocked===1?'':'s'}`:'no outfits yet'):'add the price'}</span></div></div>
  ${r.outs.length?`<p class="lab" style="margin-top:0">See it with your clothes</p>${r.outs.map((o,i)=>{const t=explain(o.ps,{});return`<div class="outfit${i===0?' best':' mini'}"><div class="stack">${o.ps.map(p=>`<div>${art(p)}${p.id==='__new'?'<span class="nwb">New</span>':''}</div>`).join('')}</div><div><div class="ttl"><b>${esc(t.title)}</b><small style="color:${o.score>=.72?'var(--ok)':'var(--mut)'}">${pct(o.score)}% match</small></div><p class="why">${esc(t.why)}</p><p class="pcs">${o.ps.map(p=>esc(p.name)).join(' · ')}</p><div class="acts"><button class="btn ${i===0?'b':'o'} sm" data-mirror="${esc(o.ps.map(p=>p.id).join(','))}">See it on me</button></div></div></div>`}).join('')}`:''}
  ${r.dups.length?`<div class="pnl" style="padding:0;margin-top:6px"><p class="lab" style="padding:18px 18px 0;margin:0 0 6px">Already in your closet</p><div class="bars">${r.dups.slice(0,3).map(d=>`<div class="bar"><div class="th">${art(d)}</div><div><div class="nm">${esc(d.name)}</div><div class="why">${esc(cap(info(d.hex).name))} ${esc(d.type)}, close to the new one.</div></div><b></b></div>`).join('')}</div></div>`:''}
  ${r.bad.length?`<div class="pnl" style="padding:0;margin-top:14px"><p class="lab" style="padding:18px 18px 0;margin:0 0 6px">Won't work with</p><div class="bars">${r.bad.slice(0,3).map(b=>bar(b,b.s,b.why,false)).join('')}</div></div>`:''}
  <div class="pnl" style="margin-top:14px" ${sample&&sampleImg&&CK.blob?'':'hidden'}><p class="lab" style="margin-top:0">Second opinion</p><button class="btn o sm" id="ckAsk" ${CK.aiBusy?'disabled':''}>Ask the AI stylist</button><div class="answer" id="ckAns" aria-live="polite">${CK.ai?esc(CK.ai):'<span style="color:var(--mut)">The stylist looks at the photo and your closet, and answers honestly.</span>'}</div></div>
  <div class="row2" style="margin-top:18px">${CK.added?`<button class="btn b" data-buildaround="${esc(CK.added)}">Plan tomorrow with it</button>`:`<button class="btn" id="ckAdd">I bought it: add to closet</button>`}<button class="btn o" id="ckNew">Check another piece</button></div>`;
}
const refreshCk=()=>{const el=$('#ckRes');if(el)el.innerHTML=ckResHTML()};
function autoName(){const it=CK.item;if(!it||!it.auto)return;it.name=`${cap(info(it.hex).name)} ${it.type}`;const n=$('#ckName');if(n)n.value=it.name}
async function ckLoad(file){
  try{const r=await compress(file);CK.item={id:'__new',name:`${cap(info(r.hex).name)} shirt`,cat:'top',type:'shirt',hex:r.hex,pattern:'solid',occ:[],img:r.img,auto:true};CK.blob=r.blob;CK.ai='';CK.added=null;CK.aiRead=false;CK.price=''}
  catch(e){toast('That photo could not be read. Try a JPG or PNG.');return}
  render();if(sample&&sampleImg)ckAI();
}
async function ckAI(){
  if(!sample||!CK.blob||CK.reading)return;CK.reading=true;if(view==='check')render();
  try{
    const allTypes=Object.values(CATS).flatMap(c=>c.types);
    const r=await sample.json(`You read one photo for a wardrobe app. The person is thinking of buying a clothing piece. The photo may be a product photo, a screenshot of a shopping website or app, or a mirror photo of someone trying the piece on in a trial room. Find the single piece being considered (in a trial-room photo, the piece being worn; in a screenshot, the main product) and describe only that piece. Ignore text, backgrounds and skin. Reply with JSON only: {"category":one of ${JSON.stringify(Object.keys(CATS))} (top, bottom, one = dress/saree/jumpsuit, layer = jacket/blazer/cardigan, shoes, acc = accessory),"type":one of ${JSON.stringify(allTypes)},"name":"2 to 4 words, e.g. Olive cotton kurta","hex":"#rrggbb main fabric colour","pattern":one of ${JSON.stringify(PATS)},"occasions":subset of ${JSON.stringify(OCC)},"price":price in rupees as a number if one is clearly shown, else null}`,{images:[CK.blob],modelTier:'quick'});
    const it=CK.item;
    if(it&&r&&typeof r==='object'){
      if(CATS[r.category])it.cat=r.category;
      it.type=CATS[it.cat].types.includes(r.type)?r.type:CATS[it.cat].types[0];
      if(hexOk(r.hex))it.hex=r.hex.toLowerCase();
      if(PATS.includes(r.pattern))it.pattern=r.pattern;
      if(Array.isArray(r.occasions))it.occ=r.occasions.filter(o=>OCC.includes(o));
      if(typeof r.name==='string'&&r.name.trim()){it.name=r.name.trim().slice(0,40);it.auto=false}else autoName();
      if(!CK.price&&typeof r.price==='number'&&r.price>0&&r.price<1e6)CK.price=String(Math.round(r.price));
      CK.aiRead=true;
    }
  }catch(e){toast(e&&e.code==='not_granted'?'AI reading was not allowed. Set the details by hand.':e&&e.code==='rate_limited'?'AI is busy. Set the details by hand or try again.':'AI could not read this photo. Set the details by hand.')}
  CK.reading=false;if(view==='check')render();
}
async function ckAsk(){
  if(!sample||!CK.blob||CK.aiBusy||!CK.item)return;CK.aiBusy=true;CK.ai='';const b=$('#ckAsk');if(b)b.disabled=true;const el=$('#ckAns');if(el)el.textContent='Thinking…';
  const closet=live().filter(i=>i.id!==CK.added);const r=checkItem(CK.item,closet,+CK.price||0);
  const list=closet.slice(0,80).map(i=>`${i.name} (${info(i.hex).name} ${i.type}, ${i.pattern})`).join('; ');
  try{
    const res=await sample(`You are Drobe, an honest personal stylist. The person is thinking of buying the piece in the photo (${CK.item.name}, ${info(CK.item.hex).name} ${CK.item.type})${CK.price?` for ₹${CK.price}`:''}. Their closet: ${list||'empty'}. Drobe's colour rules say: ${r.verdict==='none'?'not enough clothes to compare':`${VD[r.verdict][0]}, ${pct(r.s)} out of 100`}. ${r.lines.join(' ')} In 2 to 4 short sentences, plain text, no lists: say clearly whether to buy it, think twice, or skip it; name the best pieces from their closet to wear it with; mention anything too similar they already own. No comments about body, skin or weight. Never push them to buy more.`,{images:[CK.blob],modelTier:'default',cache:false,onText:({text})=>{CK.ai=text;const e=$('#ckAns');if(e)e.textContent=text}});
    CK.ai=res.text;
  }catch(e){CK.ai=e&&e.code==='not_granted'?'AI was not allowed for this page.':'The stylist could not answer just now. Try again in a minute.'}
  CK.aiBusy=false;const e2=$('#ckAns');if(e2)e2.textContent=CK.ai;const b2=$('#ckAsk');if(b2)b2.disabled=false;
}
async function ckAdd(){
  if(!CK.item)return;const it=CK.item;const id='i_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);CK.added=id;
  const ph=await storePhoto(id,{img:it.img,blob:CK.blob});
  await put(id,{kind:'item',name:it.name||'New piece',cat:it.cat,type:it.type,hex:it.hex,pattern:it.pattern,occ:it.occ,season:'all',...ph,at:Date.now(),worn:null,wears:0,since:0,state:'ready'});
  toast(`${it.name||'It'} is in your closet now.`);
}

/* see it on me */
const MDEF={top:{x:28,y:18,w:44,z:3},one:{x:26,y:17,w:48,z:2},bottom:{x:33,y:45,w:34,z:1},layer:{x:23,y:16,w:54,z:4},shoes:{x:37,y:84,w:26,z:1},acc:{x:64,y:47,w:18,z:5}};
const M={ids:[],sel:null,me:null,pos:{},cut:new Map(),ok:false,change:false};
let dl=null,drag=null;
const meOk=s=>typeof s==='string'&&(s.startsWith('data:image/')||/^img\/model-(her|him)\.jpg$/.test(s));
function meLoad(){try{const m=localStorage.getItem('drobe-me');if(meOk(m))M.me=m;const p=JSON.parse(localStorage.getItem('drobe-me-pos')||'{}');if(p&&typeof p==='object')M.pos=p}catch(e){}}
function posOf(cat){const d=MDEF[cat]||MDEF.acc,p=M.pos[cat];return p&&[p.x,p.y,p.w].every(n=>typeof n==='number'&&isFinite(n))?{...d,x:p.x,y:p.y,w:p.w}:{...d}}
function savePos(){try{localStorage.setItem('drobe-me-pos',JSON.stringify(M.pos))}catch(e){}}
const srcOf=p=>imgSrc(p);
async function cutout(src){
  const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
  let w=im.naturalWidth,h=im.naturalHeight;const k=Math.min(1,520/Math.max(w,h));w=Math.max(2,Math.round(w*k));h=Math.max(2,Math.round(h*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
  const id=x.getImageData(0,0,w,h),d=id.data,n=w*h;
  const R=[],G=[],B=[],add=i=>{R.push(d[i]);G.push(d[i+1]);B.push(d[i+2])};
  for(let X=0;X<w;X++){add(X*4);add(((h-1)*w+X)*4)}for(let Y=0;Y<h;Y++){add(Y*w*4);add((Y*w+w-1)*4)}
  const med=a=>{const s=[...a].sort((p,q)=>p-q);return s[s.length>>1]},bg=[med(R),med(G),med(B)];
  const devs=R.map((r,i)=>Math.hypot(r-bg[0],G[i]-bg[1],B[i]-bg[2])).sort((p,q)=>p-q),noise=devs[Math.floor(devs.length*.9)];
  if(noise>40)return{url:src,cut:false};
  const T=Math.max(10,Math.min(34,noise*2+8)),dist=new Float32Array(n);
  for(let i=0;i<n;i++){const j=i*4;dist[i]=Math.hypot(d[j]-bg[0],d[j+1]-bg[1],d[j+2]-bg[2])}
  const vis=new Uint8Array(n),stack=new Int32Array(n);let sp=0;
  const seed=i=>{if(!vis[i]&&dist[i]<T){vis[i]=1;stack[sp++]=i}};
  for(let X=0;X<w;X++){seed(X);seed((h-1)*w+X)}for(let Y=0;Y<h;Y++){seed(Y*w);seed(Y*w+w-1)}
  while(sp){const i=stack[--sp],X=i%w;if(X>0)seed(i-1);if(X<w-1)seed(i+1);if(i>=w)seed(i-w);if(i<n-w)seed(i+w)}
  let kept=0,x0=w,x1=-1,y0=h,y1=-1;
  for(let i=0;i<n;i++){
    const j=i*4;if(vis[i]){d[j+3]=0;continue}
    const X=i%w,Y=(i/w)|0;
    if((X>0&&vis[i-1])||(X<w-1&&vis[i+1])||(i>=w&&vis[i-w])||(i<n-w&&vis[i+w]))d[j+3]=dist[i]<T*3?Math.max(0,Math.min(120,Math.round(255*(dist[i]-T)/(2*T)))):120;
    kept++;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;
  }
  if(kept<n*.12||x1<x0)return{url:src,cut:false};
  x.putImageData(id,0,0);const bw=x1-x0+1,bh=y1-y0+1,o=document.createElement('canvas');o.width=bw;o.height=bh;o.getContext('2d').drawImage(c,x0,y0,bw,bh,0,0,bw,bh);
  return{url:o.toDataURL('image/png'),cut:true};
}
async function ensureCuts(){
  for(const p of M.ids.map(pieceOf).filter(Boolean)){
    const s=srcOf(p);if(!s||M.cut.has(s))continue;M.cut.set(s,null);
    try{M.cut.set(s,await cutout(s))}catch(e){M.cut.set(s,{url:s,cut:false})}
    if($('#mveil').classList.contains('on'))drawStage();
  }
}
function openMirror(ids){M.ids=[...new Set(ids)].filter(id=>pieceOf(id));if(!M.ids.length)return;M.sel=null;M.change=false;$('#mveil').classList.add('on');drawMirror();ensureCuts();setTimeout(()=>{const f=$('#mveil .x');if(f)f.focus()},30)}
function closeMirror(){$('#mveil').classList.remove('on');drag=null}
function drawMirror(){
  const b=$('#mBody');if(!b)return;
  if(!M.me||M.change){
    b.innerHTML=`<div class="mset"><div class="im"><img src="img/model-her.jpg" alt="A good photo: standing straight, facing the camera, head to toe, against a plain wall"></div><div><h3 class="mh">Add a photo of you<span class="dot">.</span></h3><p style="color:var(--mut);margin-top:12px">Stand straight, facing the camera, head to toe in the frame, against a plain wall. Fitted clothes work best.</p><label class="okc"><input type="checkbox" id="meOk" ${M.ok?'checked':''}><span>This is a photo of me. I will only use photos of myself.</span></label><div class="row2"><label for="meFile" class="btn${M.ok?'':' dis'}" id="meBtn" aria-disabled="${!M.ok}">Choose my photo</label><input type="file" id="meFile" accept="image/*" hidden ${M.ok?'':'disabled'}>${M.me?'<button type="button" class="btn o" id="mBack">Back</button>':''}</div><p class="mnote">Your photo stays on this device. It is never uploaded or saved to your account, and you can delete it anytime.</p><p style="margin-top:22px;font-size:14px;color:var(--mut)">Just looking? Try it on a sample person.</p><div class="row2" style="margin-top:8px"><button type="button" class="btn o sm" data-memodel="her">Sample: her</button><button type="button" class="btn o sm" data-memodel="him">Sample: him</button></div></div></div>`;
    return;
  }
  const sampleMe=M.me.startsWith('img/');
  b.innerHTML=`<div class="mir"><div><div class="stage" id="stage"></div><p class="mnote">Drag a piece to move it. Pick a piece to resize it. Drobe remembers where you put them for this photo.</p></div><div><div class="mpc" id="mpc"></div><div id="mSz"></div><div class="row2" style="margin-top:16px"><button type="button" class="btn o sm" id="mReset">Reset positions</button>${dl?'<button type="button" class="btn sm" id="mSave">Save picture</button>':''}</div><p class="mnote">This places photos of your own clothes over your picture, like holding them up in a mirror. It shows how the colours look on you, not how they fit.</p><div class="row2" style="margin-top:14px"><button type="button" class="btn o sm" id="mChange">${sampleMe?'Use my own photo':'Change photo'}</button>${sampleMe?'':'<button type="button" class="btn o sm" id="mDel">Delete my photo</button>'}</div></div></div>`;
  drawStage();drawControls();
}
function drawStage(){
  const st=$('#stage');if(!st)return;
  const ps=M.ids.map(pieceOf).filter(Boolean);
  st.innerHTML=`<img class="me" src="${esc(M.me)}" alt="Your photo">`+ps.map(p=>{
    const q=posOf(p.cat),s=srcOf(p),c=s?M.cut.get(s):null;
    const inner=s?(c?`<img src="${esc(c.url)}" alt="">`:'<span class="spin"></span>'):`<div class="fbx" style="background:${hexOk(p.hex)?p.hex:'#ccc'}"></div>`;
    return`<div class="ly${M.sel===p.id?' sel':''}${s&&!c?' wait':''}" data-ly="${esc(p.id)}" data-cat="${p.cat}" tabindex="0" role="button" aria-label="${esc(p.name)}. Drag, or use the arrow keys to move and plus or minus to resize." style="left:${q.x}%;top:${q.y}%;width:${q.w}%;z-index:${q.z}">${inner}</div>`;
  }).join('');
}
function drawControls(){
  const el=$('#mpc');if(!el)return;const all=live();
  el.innerHTML=M.ids.map(pieceOf).filter(Boolean).map(p=>{
    const opts=(p.id==='__new'?[p]:[]).concat(all.filter(i=>i.cat===p.cat));
    return`<div><div class="th">${art(p)}</div><div><button type="button" class="pcb" data-msel="${esc(p.id)}" aria-pressed="${M.sel===p.id}"><b>${esc(p.name)}</b><span>${M.sel===p.id?'Selected: use the slider below':'Tap to resize'}</span></button>${opts.length>1?`<select data-mswap="${esc(p.id)}" aria-label="Swap ${esc(p.name)}">${opts.map(o=>`<option value="${esc(o.id)}" ${o.id===p.id?'selected':''}>${esc(o.name)}${o.id==='__new'?' (new)':''}</option>`).join('')}</select>`:''}</div></div>`;
  }).join('');
  const s=M.sel&&pieceOf(M.sel),sz=$('#mSz');
  if(sz)sz.innerHTML=s?`<label class="lab" for="mSize">Size of ${esc(s.name)}</label><input type="range" id="mSize" min="10" max="95" value="${Math.round(posOf(s.cat).w)}">`:'';
}
function resizeSel(w){const p=M.sel&&pieceOf(M.sel);if(!p)return;const q=posOf(p.cat),nx=q.x+(q.w-w)/2;M.pos[p.cat]={x:nx,y:q.y,w};const ly=$(`.ly[data-cat="${p.cat}"]`);if(ly){ly.style.left=nx+'%';ly.style.width=w+'%'}}
async function meSet(file){
  try{
    const bmp=await createImageBitmap(file);let w=bmp.width,h=bmp.height;const k=Math.min(1,1100/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bmp,0,0,w,h);
    let q=.85,url=c.toDataURL('image/jpeg',q);while(url.length>600000&&q>.5){q-=.1;url=c.toDataURL('image/jpeg',q)}
    M.me=url;M.change=false;M.pos={};
    try{localStorage.setItem('drobe-me',url);localStorage.removeItem('drobe-me-pos')}catch(e){toast('Kept for this visit only. This browser could not store the photo.')}
    drawMirror();
  }catch(e){toast('That photo could not be read. Try a JPG or PNG.')}
}
function meModel(who){M.me=`img/model-${who==='him'?'him':'her'}.jpg`;M.change=false;M.pos={};try{localStorage.setItem('drobe-me',M.me);localStorage.removeItem('drobe-me-pos')}catch(e){}drawMirror()}
function meDelete(){const old=M.me,oldPos=M.pos;M.me=null;M.pos={};try{localStorage.removeItem('drobe-me');localStorage.removeItem('drobe-me-pos')}catch(e){}drawMirror();toast('Your photo is deleted from this device.',()=>{M.me=old;M.pos=oldPos;try{localStorage.setItem('drobe-me',old);savePos()}catch(e){}drawMirror()})}
async function saveLook(){
  if(!dl||!M.me)return;const W=900,H=1200,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const ld=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
  try{
    const me=await ld(M.me),k=Math.max(W/me.naturalWidth,H/me.naturalHeight),dw=me.naturalWidth*k,dh=me.naturalHeight*k;x.drawImage(me,(W-dw)/2,(H-dh)/2,dw,dh);
    const ps=M.ids.map(pieceOf).filter(Boolean).map(p=>({p,q:posOf(p.cat)})).sort((a,b)=>a.q.z-b.q.z);
    for(const {p,q} of ps){const s=srcOf(p),cu=s&&M.cut.get(s);if(!cu)continue;const im=await ld(cu.url),w=q.w/100*W,h=w*im.naturalHeight/im.naturalWidth;x.save();x.shadowColor='rgba(0,0,0,.2)';x.shadowBlur=24;x.shadowOffsetY=10;x.drawImage(im,q.x/100*W,q.y/100*H,w,h);x.restore()}
    x.fillStyle='rgba(255,255,255,.94)';x.fillRect(24,H-80,190,56);x.fillStyle='#111';if('fontStretch' in x)x.fontStretch='expanded';x.font='800 34px Archivo, system-ui, sans-serif';x.textBaseline='middle';x.fillText('drobe',40,H-52);const tw=x.measureText('drobe').width;x.fillStyle='#1f3bd6';x.fillText('.',40+tw,H-52);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));
    await dl.save({filename:'drobe-look.jpg',data:blob});toast('Saved. Share it on WhatsApp or Instagram.');
  }catch(e){toast('The picture was not saved.')}
}

/* pass on: donate, sell to Drobe, recycle */
const WA='916301521358';
const PO={sel:new Set(),route:'',cond:{},pay:'upi',f:{date:'',time:'morning',name:'',phone:'',pin:'',addr:'',note:''},done:null};
const OFFER={shirt:80,tee:50,top:60,kurta:120,kurti:100,polo:70,blouse:70,sweater:120,'sports top':60,jeans:120,trousers:90,chinos:100,shorts:50,skirt:80,leggings:40,palazzo:70,'track pants':60,salwar:60,dhoti:60,dress:150,saree:250,jumpsuit:150,lehenga:500,gown:300,jacket:250,blazer:300,cardigan:120,hoodie:150,dupatta:60,shawl:120,sneakers:200,'sports shoes':200,'formal shoes':200,loafers:180,flats:100,heels:150,sandals:80,juttis:100,chappals:30,watch:200,bag:150,belt:50,sunglasses:80,earrings:40,necklace:60,bangles:40,cap:40,scarf:40,tie:40};
const CONDS=[['new','Like new',1.5],['good','Good',1],['used','Well used',.4]];
const TIMES={morning:'Morning, 9 to 12',afternoon:'Afternoon, 12 to 4',evening:'Evening, 4 to 8'};
const RSTAT={requested:'Requested',scheduled:'Pickup booked',picked:'Picked up',paid:'Paid',done:'Done',cancelled:'Cancelled'};
const ROUTES={donate:{t:'Donate',s:'Free pickup',d:'We pass wearable clothes on to people who need them, through NGOs and shelters.',btn:'Book a free pickup'},sell:{t:'Sell to Drobe',s:'Get paid',d:'For pieces in good condition. Paid by UPI at pickup, or as Drobe credit worth 20% more.',btn:'Book a pickup'},recycle:{t:'Recycle',s:'Free pickup',d:'Torn, stained or worn out? We send it to textile recyclers instead of the bin.',btn:'Book a free pickup'},gift:{t:'Give it away',s:'To friends or family',d:'Handing it on yourself? Mark it as given and it leaves your closet.',btn:'Mark as given'}};
const RWORD={donate:'donation',sell:'sell-back',recycle:'recycling',gift:'giveaway'};
const offerOf=(it,c)=>Math.max(10,Math.round((OFFER[it.type]||60)*((CONDS.find(x=>x[0]===c)||CONDS[1])[2])/10)*10);
const rstat=r=>r.adm&&RSTAT[r.adm.status]?r.adm.status:RSTAT[r.status]?r.status:'requested';
function reqList(){const mine=S.mine&&Array.isArray(S.mine.reqs)?S.mine.reqs:[];return[...S.reqs.entries()].map(([id,r])=>{const m=mine.find(x=>x&&x.id===id);return{id,...r,adm:m&&m.adm&&typeof m.adm==='object'?m.adm:null}}).sort((a,b)=>(b.at||0)-(a.at||0))}
function money(list){let earned=0,credit=0;for(const r of list){if(r.route!=='sell')continue;const st=rstat(r);if(st!=='paid'&&st!=='done')continue;const amt=r.adm&&typeof r.adm.final==='number'?r.adm.final:(r.total||0);if(r.payout==='credit')credit+=amt;else earned+=amt}return{earned,credit}}
function staleList(){return live().map(i=>{const w=daysSince(i.worn),age=i.at?Math.round((Date.now()-i.at)/864e5):0;if(w!==null&&w>=90)return{i,why:`Not worn for ${Math.round(w/30)} months`};if(w===null&&age>=60)return{i,why:`Never worn in ${Math.round(age/30)} months`};return null}).filter(Boolean)}
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const reqText=r=>`Hi Drobe, I booked a ${RWORD[r.route]} pickup.\nPieces: ${(r.items||[]).map(x=>x.name).join(', ')}${r.route==='sell'?`\nEstimated offer: ₹${r.total} (${r.payout==='credit'?'Drobe credit':'UPI'})`:''}\nPickup: ${dShort(r.date)}, ${TIMES[r.time]||''}\nPIN code: ${r.pin}\nRef: ${r.id.slice(-6).toUpperCase()}`;
function vPassOn(v){
  for(const id of [...PO.sel]){const it=S.items.get(id);if(!it||it.state==='gone')PO.sel.delete(id)}
  const all=live(),reqs=reqList(),done=reqs.filter(r=>rstat(r)!=='cancelled'),m=money(reqs),stale=staleList();
  const cnt=k=>done.filter(r=>r.route===k).reduce((t,r)=>t+(r.items||[]).length,0);
  const sel=[...PO.sel].map(byId).filter(Boolean),R=ROUTES[PO.route];
  let total=0;if(PO.route==='sell'){for(const it of sel)total+=offerOf(it,PO.cond[it.id]||'good');if(PO.pay==='credit')total=Math.round(total*1.2)}
  const min=addDays(today(),1),f=PO.f;
  const doneReq=PO.done&&reqs.find(r=>r.id===PO.done);
  v.innerHTML=head('Pass on','Clothes you no longer wear can be worn by someone else. Donating and recycling are free on every plan, forever.')+
  `<div class="kv"><div><span>Passed on</span><b>${done.reduce((t,r)=>t+(r.items||[]).length,0)}</b><span>pieces</span></div><div><span>Donated</span><b>${cnt('donate')+cnt('gift')}</b><span>to people who need them</span></div><div><span>Sold to Drobe</span><b>₹${m.earned.toLocaleString('en-IN')}</b><span>${cnt('sell')} pieces · credit ₹${m.credit.toLocaleString('en-IN')}</span></div><div><span>Recycled</span><b>${cnt('recycle')}</b><span>kept out of landfill</span></div></div>`+
  (doneReq?`<div class="pnl okp"><h3>${doneReq.route==='gift'?'Marked as given':'Pickup requested'}<span class="dot">.</span></h3><p>${doneReq.route==='gift'?`${(doneReq.items||[]).length} piece${(doneReq.items||[]).length===1?'':'s'} left your closet. Thank you for passing them on.`:`We will confirm your ${esc(RWORD[doneReq.route])} pickup for ${esc(dShort(doneReq.date))}, ${esc(TIMES[doneReq.time]||'')}. ${S.mode==='db'?'Your request is with the Drobe pickup team.':'Send it on WhatsApp so the pickup team gets it.'}`}</p><div class="row2">${doneReq.route!=='gift'?`<a class="btn b sm" href="${esc(waLink(reqText(doneReq)))}" target="_blank" rel="noopener">${S.mode==='db'?'Also message us on WhatsApp':'Send on WhatsApp'}</a>`:''}<button type="button" class="btn o sm" data-podone>Done</button></div></div>`:'')+
  (stale.length?`<div class="pnl" style="margin-top:18px"><p class="lab" style="margin-top:0">Time to let go?</p><p class="note" style="margin:-4px 0 8px">Pieces you have not worn for a long time.</p>${stale.map(({i,why})=>`<div class="lrow"><div class="th">${art(i)}</div><div><b>${esc(i.name)}</b><span>${esc(why)}</span></div><button type="button" class="btn ${PO.sel.has(i.id)?'b':'o'} sm" data-posel="${esc(i.id)}" aria-pressed="${PO.sel.has(i.id)}">${PO.sel.has(i.id)?'Selected':'Select'}</button></div>`).join('')}</div>`:'')+
  `<div class="pnl" style="margin-top:18px"><p class="lab" style="margin-top:0">1. Choose the pieces <span class="note">${sel.length?`${sel.length} selected`:''}</span></p>${all.length?`<div class="pogrid">${all.map(i=>`<button type="button" class="poc" data-posel="${esc(i.id)}" aria-pressed="${PO.sel.has(i.id)}"><span class="ph">${art(i)}<span class="tick" aria-hidden="true">✓</span></span><span>${esc(i.name)}</span></button>`).join('')}</div>`:'<p class="note">Your closet is empty.</p>'}</div>
  <div class="pnl" style="margin-top:18px"><p class="lab" style="margin-top:0">2. Choose how to pass them on</p><div class="routes">${Object.entries(ROUTES).map(([k,r])=>`<button type="button" class="route" data-route="${k}" aria-pressed="${PO.route===k}"><b>${r.t}</b><small>${r.s}</small><span>${r.d}</span></button>`).join('')}</div>
  ${R?`<div class="poform">
    ${PO.route==='sell'?`<p class="lab">Condition and estimated offer</p>${sel.length?sel.map(it=>`<div class="lrow"><div class="th">${art(it)}</div><div><b>${esc(it.name)}</b><span>${esc(cap(it.type))}</span></div><select data-cond="${esc(it.id)}" aria-label="Condition of ${esc(it.name)}">${CONDS.map(([k,t])=>`<option value="${k}" ${(PO.cond[it.id]||'good')===k?'selected':''}>${t}</option>`).join('')}</select><b class="offer">₹${offerOf(it,PO.cond[it.id]||'good')}</b></div>`).join(''):'<p class="note">Select pieces above to see an offer.</p>'}
    <div class="wrapchips" style="margin-top:12px"><button type="button" class="chip" data-pay="upi" aria-pressed="${PO.pay==='upi'}">UPI at pickup</button><button type="button" class="chip" data-pay="credit" aria-pressed="${PO.pay==='credit'}">Drobe credit, 20% more</button></div>
    <p class="total">Estimated total <b>₹${total.toLocaleString('en-IN')}</b></p><p class="note">An estimate. We confirm the final price when we see the pieces.</p>`:''}
    ${PO.route!=='gift'?`<p class="lab">Pickup</p><div class="fgrid">
      <label class="f"><span>Date</span><input type="date" id="poDate" min="${min}" value="${esc(f.date&&f.date>=min?f.date:min)}"></label>
      <label class="f"><span>Time</span><select id="poTime">${Object.entries(TIMES).map(([k,t])=>`<option value="${k}" ${f.time===k?'selected':''}>${t}</option>`).join('')}</select></label>
      <label class="f"><span>Name</span><input id="poName" maxlength="40" autocomplete="name" value="${esc(f.name)}"></label>
      <label class="f"><span>Phone</span><input id="poPhone" inputmode="tel" maxlength="14" autocomplete="tel" placeholder="10-digit mobile" value="${esc(f.phone)}"></label>
      <label class="f"><span>PIN code</span><input id="poPin" inputmode="numeric" maxlength="6" autocomplete="postal-code" value="${esc(f.pin)}"></label>
      <label class="f wide"><span>Address</span><textarea id="poAddr" rows="2" maxlength="200" autocomplete="street-address">${esc(f.addr)}</textarea></label>
      <label class="f wide"><span>Note (optional)</span><input id="poNote" maxlength="120" placeholder="Gate code, landmark, best time to call" value="${esc(f.note)}"></label>
    </div><p class="note">Your pickup details go only to the Drobe pickup team.</p>`:''}
    <div class="row2" style="margin-top:16px"><button type="button" class="btn b" data-submitpo ${sel.length?'':'disabled'}>${R.btn}${sel.length?` · ${sel.length} piece${sel.length===1?'':'s'}`:''}</button></div>
  </div>`:''}</div>`+
  (reqs.length?`<div class="pnl" style="margin-top:18px"><p class="lab" style="margin-top:0">Your requests</p>${reqs.map(r=>{const st=rstat(r),amt=r.adm&&typeof r.adm.final==='number'?r.adm.final:r.total;return`<div class="rq"><div><b>${esc(ROUTES[r.route]?ROUTES[r.route].t:'Request')} · ${(r.items||[]).length} piece${(r.items||[]).length===1?'':'s'}</b><span>${esc((r.items||[]).map(x=>x.name).join(', '))}</span><span>${r.route==='gift'?esc(new Date(r.at||Date.now()).toLocaleDateString('en-IN',{day:'numeric',month:'short'})):`${esc(dShort(r.date))} · ${esc(TIMES[r.time]||'')}`}${r.route==='sell'?` · ₹${Number(amt||0).toLocaleString('en-IN')} ${r.payout==='credit'?'credit':'UPI'}`:''}</span>${r.adm&&r.adm.note?`<span class="note">${esc(r.adm.note)}</span>`:''}</div><div class="rqa"><span class="pill ${st}">${RSTAT[st]}</span>${st==='requested'?`<button type="button" class="linkb" data-cancelpo="${esc(r.id)}">Cancel</button>`:''}</div></div>`}).join('')}</div>`:'')+
  `<div class="pnl diy" style="margin-top:18px"><p class="lab" style="margin-top:0">Prefer to drop off yourself?</p><p>Goonj runs clothes drop-off centres across India: <a href="https://goonj.org/dropping-centres/" target="_blank" rel="noopener">goonj.org/dropping-centres</a>. For worn-out textiles, Respun books recycling pickups: <a href="https://respunindia.com" target="_blank" rel="noopener">respunindia.com</a>.</p></div>`;
}
async function publishReqs(){
  if(!dbh||!uid)return;
  const mine=S.mine&&Array.isArray(S.mine.reqs)?S.mine.reqs:[];
  const list=[...S.reqs.entries()].filter(([,r])=>r.route!=='gift').map(([id,r])=>{const {kind,...rest}=r,old=mine.find(x=>x&&x.id===id);return{id,...rest,adm:old&&old.adm?old.adm:null}});
  try{await dbh.doc('pickups/'+uid).set({uid,reqs:list,at:Date.now()})}catch(e){toast('Saved, but the pickup team could not be reached. Send it on WhatsApp.')}
}
function submitPO(){
  const ids=[...PO.sel].filter(id=>S.items.has(id)&&S.items.get(id).state!=='gone'),r=PO.route;
  if(!ids.length){toast('Choose at least one piece.');return}if(!ROUTES[r]){toast('Choose how to pass them on.');return}
  const f=PO.f,ph=(f.phone||'').replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
  if(r!=='gift'){if(!f.name.trim()){toast('Add your name for the pickup.');$('#poName').focus();return}if(!/^\d{10}$/.test(ph)){toast('Add a 10-digit mobile number.');$('#poPhone').focus();return}if(!/^\d{6}$/.test(f.pin||'')){toast('Add a 6-digit PIN code.');$('#poPin').focus();return}if((f.addr||'').trim().length<6){toast('Add the pickup address.');$('#poAddr').focus();return}}
  const min=addDays(today(),1),date=f.date&&f.date>=min?f.date:min;
  const its=ids.map(id=>{const it=S.items.get(id),c=PO.cond[id]||'good';return{id,name:it.name,cat:it.cat,type:it.type,hex:it.hex,cond:r==='sell'?c:'',offer:r==='sell'?offerOf(it,c):0}});
  let total=its.reduce((t,x)=>t+x.offer,0);if(r==='sell'&&PO.pay==='credit')total=Math.round(total*1.2);
  const id='rq_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  const req={kind:'req',route:r,items:its,total,payout:r==='sell'?PO.pay:'',date:r==='gift'?'':date,time:r==='gift'?'':f.time,name:r==='gift'?'':f.name.trim().slice(0,40),phone:r==='gift'?'':ph,pin:r==='gift'?'':f.pin,addr:r==='gift'?'':f.addr.trim().slice(0,200),note:r==='gift'?'':(f.note||'').slice(0,120),status:r==='gift'?'done':'requested',at:Date.now()};
  put(id,req,true);
  for(const x of its){const it=S.items.get(x.id);put(x.id,{...it,state:'gone',gone:{req:id,route:r,at:today()}},true)}
  PO.sel.clear();PO.cond={};PO.done=id;PO.route='';render();window.scrollTo({top:0,behavior:'smooth'});
  if(r!=='gift')publishReqs();
}
function cancelPO(id){const r=S.reqs.get(id);if(!r)return;const full=reqList().find(x=>x.id===id);if(full&&rstat(full)!=='requested'){toast('The pickup is already on its way. Message us on WhatsApp to change it.');return}
  put(id,{...r,status:'cancelled'},true);for(const x of r.items||[]){const it=S.items.get(x.id);if(it&&it.state==='gone'){const n={...it,state:'ready'};delete n.gone;put(x.id,n,true)}}if(PO.done===id)PO.done=null;render();publishReqs();toast('Request cancelled. The pieces are back in your closet.')}

/* pickup desk: only the Drobe team (artifact owner and editors) can read every request */
const DK={f:'open'};
function vDesk(v){
  if(!S.admin){v.innerHTML=head('Pickup desk','Only the Drobe team can open this page.');return}
  const rows=[];for(const doc of S.desk){for(const r of Array.isArray(doc.reqs)?doc.reqs:[])if(r&&typeof r==='object'&&r.id)rows.push({uid:doc.uid,...r})}
  rows.sort((a,b)=>(b.at||0)-(a.at||0));
  const open=r=>!['done','cancelled'].includes(rstat(r)),list=rows.filter(r=>DK.f==='all'||open(r));
  v.innerHTML=head('Pickup desk',`${rows.filter(open).length} open request${rows.filter(open).length===1?'':'s'} from Drobe users.`)+
  `<div class="wrapchips" style="margin-bottom:16px"><button type="button" class="chip" data-dkf="open" aria-pressed="${DK.f==='open'}">Open</button><button type="button" class="chip" data-dkf="all" aria-pressed="${DK.f==='all'}">All</button></div>`+
  (list.length?list.map(r=>{const st=rstat(r),key=esc(r.uid+'|'+r.id);return`<div class="pnl dk"><div class="dkh"><b>${esc(ROUTES[r.route]?ROUTES[r.route].t:'Request')} · ${esc(String(r.id).slice(-6).toUpperCase())}</b><span class="pill ${st}">${RSTAT[st]}</span></div>
    <p>${esc(dShort(r.date||today()))} · ${esc(TIMES[r.time]||'')}</p>
    <p><b>${esc(r.name||'')}</b> · ${esc(r.phone||'')} · PIN ${esc(r.pin||'')}</p><p>${esc(r.addr||'')}${r.note?` · ${esc(r.note)}`:''}</p>
    <p class="note">${(Array.isArray(r.items)?r.items:[]).map(x=>`${esc(x&&x.name||'')}${x&&x.cond?` (${esc((CONDS.find(c=>c[0]===x.cond)||['','',''])[1])}, ₹${Number(x.offer||0)})`:''}`).join(' · ')}</p>
    ${r.route==='sell'?`<p>Estimate ₹${Number(r.total||0).toLocaleString('en-IN')} · ${r.payout==='credit'?'Drobe credit':'UPI'}</p>`:''}
    <div class="fgrid"><label class="f"><span>Status</span><select data-dst="${key}">${Object.entries(RSTAT).map(([k,t])=>`<option value="${k}" ${st===k?'selected':''}>${t}</option>`).join('')}</select></label>${r.route==='sell'?`<label class="f"><span>Final amount ₹</span><input inputmode="numeric" data-dfin="${key}" value="${r.adm&&typeof r.adm.final==='number'?r.adm.final:''}"></label>`:''}<label class="f wide"><span>Note to the user</span><input maxlength="120" data-dnote="${key}" value="${esc(r.adm&&r.adm.note||'')}"></label></div>
    <div class="row2" style="margin-top:10px"><button type="button" class="btn sm" data-dsave="${key}">Save</button><a class="btn o sm" href="https://wa.me/91${esc(String(r.phone||'').replace(/\D/g,''))}" target="_blank" rel="noopener">WhatsApp ${esc(r.name||'')}</a></div></div>`}).join(''):'<div class="pnl"><p>No requests here yet.</p></div>');
}
async function deskSave(key){
  const [u,rid]=key.split('|'),doc=S.desk.find(d=>d.uid===u);if(!doc||!dbh)return;
  const q=sel=>$(`[${sel}="${CSS.escape(key)}"]`),stv=q('data-dst')?q('data-dst').value:'requested',fin=q('data-dfin')?+(q('data-dfin').value||'').replace(/\D/g,''):null,note=q('data-dnote')?q('data-dnote').value.slice(0,120):'';
  const reqs=(Array.isArray(doc.reqs)?doc.reqs:[]).map(r=>r&&r.id===rid?{...r,adm:{status:RSTAT[stv]?stv:'requested',final:fin||fin===0?fin:null,note,at:Date.now()}}:r);
  try{const {uid:_u,...rest}=doc;await dbh.doc('pickups/'+u).set({...rest,uid:u,reqs,at:Date.now()});toast('Saved. The user sees it now.')}catch(e){toast('Could not save. Check your access.')}
}

let tt;function toast(m,act){const t=$('#toast');$('#toastMsg').textContent=m;const b=$('#toastAct');b.hidden=!act;b.onclick=act?()=>{act();t.classList.remove('on')}:null;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),act?6000:3200)}

document.addEventListener('click',e=>{
  const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
  if('add' in d){openSheet()}
  else if(d.mirror){openMirror(d.mirror.split(','))}
  else if('mclose' in d){closeMirror()}
  else if(d.memodel){meModel(d.memodel)}
  else if(d.msel){M.sel=M.sel===d.msel?null:d.msel;drawStage();drawControls()}
  else if(t.id==='mReset'){M.pos={};savePos();drawStage();drawControls()}
  else if(t.id==='mSave'){saveLook()}
  else if(t.id==='mDel'){meDelete()}
  else if(t.id==='mChange'){M.change=true;drawMirror()}
  else if(t.id==='mBack'){M.change=false;drawMirror()}
  else if(d.ckcat&&CK.item){CK.item.cat=d.ckcat;CK.item.type=CATS[d.ckcat].types[0];autoName();render()}
  else if(d.ckocc&&CK.item){const o=d.ckocc,it=CK.item;it.occ=it.occ.includes(o)?it.occ.filter(x=>x!==o):[...it.occ,o];t.setAttribute('aria-pressed',it.occ.includes(o));refreshCk()}
  else if(t.id==='ckRead'){ckAI()}
  else if(t.id==='ckAsk'){ckAsk()}
  else if(t.id==='ckAdd'){ckAdd()}
  else if(t.id==='ckNew'){CK.item=null;CK.blob=null;CK.price='';CK.ai='';CK.added=null;CK.aiRead=false;render()}
  else if(d.sample){loadSample(d.sample)}
  else if(d.cat){F.cat=d.cat;render()}
  else if(d.col!==undefined&&t.classList.contains('chip')){F.col=F.col===d.col?'':d.col;render()}
  else if('clear' in d){F.q='';F.cat='all';F.col='';render()}
  else if('clearsample' in d){const ids=items().filter(i=>i.sample).map(i=>i.id);(async()=>{for(const id of ids)await del(id);toast('Sample pieces removed.')})()}
  else if(d.edit){const it=byId(d.edit);if(it)openSheet(it)}
  else if(d.del){const it=byId(d.del);if(!it)return;const {id,...data}=it;del(id);dropPhotoLater(it);toast(`Deleted ${it.name}.`,()=>put(id,data))}
  else if(d.pairof){P=d.pairof;location.hash='pair'}
  else if(d.pf){P=d.pf;render()}
  else if(d.buildaround){const dd=addDays(today(),1),ls=looksOf(planOf(dd));if(!ls.length)ls.push(newLook(dd));ls[0]={...ls[0],lock:d.buildaround};savePlan(dd,ls,true);WK.sel=dd;WK.li=0;WK.alt=null;autoPick(dd,0,0,false);location.hash='week'}
  else if(d.st){F.st=d.st;render()}
  else if(d.wore){wearItem(d.wore)}
  else if(d.washed){washIds([d.washed])}
  else if(d.towash){toWash(d.towash)}
  else if(d.passon){PO.sel.add(d.passon);PO.done=null;location.hash='passon'}
  else if(d.openday){WK.sel=d.openday;WK.li=0;WK.alt=null;location.hash='week'}
  else if(d.wearlook){const [dd,li]=d.wearlook.split('|');wearLook(dd,+li)}
  else if(d.day){WK.sel=d.day;WK.li=0;WK.alt=null;WK.msg='';render();const ed=$('#dayEd');if(ed&&window.innerWidth<1000)ed.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(d.look!==undefined){WK.li=+d.look;WK.alt=null;render()}
  else if('addlook' in d){const ls=looksOf(planOf(WK.sel));if(ls.length>=3)return;const has=new Set(ls.map(l=>l.occ));ls.push(newLook(WK.sel,!has.has('gym')?'gym':!has.has('party')?'party':'casual'));savePlan(WK.sel,ls,true);WK.li=ls.length-1;WK.alt=null;autoPick(WK.sel,WK.li,0,false)}
  else if('rmlook' in d){const ls=looksOf(planOf(WK.sel));const before=planOf(WK.sel)?JSON.parse(JSON.stringify(planOf(WK.sel))):null;ls.splice(WK.li,1);WK.li=0;WK.alt=null;savePlan(WK.sel,ls);if(before)toast('Look removed.',()=>put('p_'+WK.sel,before))}
  else if(d.wocc){WK.alt=null;setLook(WK.sel,l=>({...l,occ:d.wocc,lock:''}),true)}
  else if(d.wwx){WK.alt=null;setLook(WK.sel,l=>({...l,weather:d.wwx}),true)}
  else if(d.wlock!==undefined){WK.alt=null;setLook(WK.sel,l=>({...l,lock:d.wlock}),true)}
  else if(t.id==='wPick'){WK.alt=null;const ls=looksOf(planOf(WK.sel)),l=ls[WK.li];autoPick(WK.sel,WK.li,l&&l.ids.length?.3:0,true)}
  else if(t.id==='wAI'){askStylistLook(WK.sel)}
  else if(t.id==='planAll'){planWeek()}
  else if(t.id==='clearWeek'){clearWeek()}
  else if(d.alt){WK.alt=WK.alt===d.alt?null:d.alt;render()}
  else if(d.swap||d.apply){const [from,to]=(d.swap||d.apply).split('|');WK.alt=null;editIds(WK.sel,ids=>{if(from){const i=ids.indexOf(from);if(i>-1)ids[i]=to;else ids.push(to)}else ids.push(to);return ids})}
  else if(d.rmslot){WK.alt=null;editIds(WK.sel,ids=>ids.filter(x=>x!==d.rmslot))}
  else if('washall' in d){washIds(live().filter(i=>i.state==='laundry').map(i=>i.id))}
  else if('washsel' in d){washIds([...LS.sel])}
  else if(d.lsel){LS.sel.has(d.lsel)?LS.sel.delete(d.lsel):LS.sel.add(d.lsel);render()}
  else if(d.posel){PO.sel.has(d.posel)?PO.sel.delete(d.posel):PO.sel.add(d.posel);PO.done=null;render()}
  else if(d.route){PO.route=PO.route===d.route?'':d.route;PO.done=null;render()}
  else if(d.pay){PO.pay=d.pay;render()}
  else if('submitpo' in d){submitPO()}
  else if(d.cancelpo){cancelPO(d.cancelpo)}
  else if('podone' in d){PO.done=null;render()}
  else if(d.dkf){DK.f=d.dkf;render()}
  else if(d.dsave){deskSave(d.dsave)}
  else if(t.id==='moreBtn'){const m=$('#moreMenu');m.hidden=!m.hidden;t.setAttribute('aria-expanded',String(!m.hidden))}
  else if(t.id==='swapPhoto'){swapPhoto()}
  else if(d.cfrom){const it=byId(d.cfrom);if(it){C.hex=it.hex;render()}}
  else if(d.ca){C.a=d.ca;render()}
  else if(d.cb){C.b=d.cb;render()}
  else if(d.fcat){fCat=d.fcat;$$('#fCat .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.fcat===fCat));types();formName()}
  else if(d.focc){const o=d.focc;fOcc=fOcc.includes(o)?fOcc.filter(x=>x!==o):[...fOcc,o];t.setAttribute('aria-pressed',fOcc.includes(o))}
  else if('close' in d){closeSheet()}
  else if(t.id==='skipBtn'){nextInQueue()}
  else if(t.id==='aiTag'){aiTag()}
  else if(d.bill){bill=d.bill;$$('[data-bill]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bill===bill));plansHTML('#plansLanding',bill);plansHTML('#plansApp',bill,true)}
  else if(d.upgrade){toast(`${d.upgrade} checkout opens at launch. Early access already includes every feature.`)}
  else if(d.rail){const vp=$('#railVp');vp.scrollBy({left:+d.rail*vp.clientWidth*.8,behavior:'smooth'})}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='file'){const fs=[...t.files].filter(f=>f.type.startsWith('image/'));if(!fs.length)return;queue=fs.map((file,i)=>({file,n:i+1,total:fs.length}));nextInQueue()}
  else if(t.id==='fHex'){hexName();formName()}
  else if(t.id==='stWash'){ST.wash=t.value;saveSettings();render()}
  else if(t.id==='stWk'){ST.wk=t.value;saveSettings();render()}
  else if(t.id==='stWe'){ST.we=t.value;saveSettings();render()}
  else if(t.id==='fClean'){ST.clean=t.checked;try{localStorage.setItem('drobe-clean',t.checked?'1':'0')}catch(err){}}
  else if(t.id==='fWash'){fWashTouched=true}
  else if(t.id==='fType'){if(!fWashTouched)washOpts(null);formName()}
  else if(t.dataset&&t.dataset.cond){PO.cond[t.dataset.cond]=t.value;render()}
  else if(t.id==='poTime'){PO.f.time=t.value}
  else if(t.id==='poDate'){PO.f.date=t.value}
  else if(t.id==='cHex'){C.hex=t.value;render()}
  else if(t.id==='ckFile'){const f=t.files&&t.files[0];if(f&&f.type.startsWith('image/'))ckLoad(f);t.value=''}
  else if(t.id==='ckName'){refreshCk()}
  else if(t.id==='ckType'&&CK.item){CK.item.type=t.value;autoName();refreshCk()}
  else if(t.id==='ckHex'&&CK.item){CK.item.hex=t.value;autoName();const sp=t.nextElementSibling;if(sp)sp.textContent=cap(info(t.value).name);refreshCk()}
  else if(t.id==='ckPat'&&CK.item){CK.item.pattern=t.value;refreshCk()}
  else if(t.id==='meOk'){M.ok=t.checked;const f=$('#meFile');if(f)f.disabled=!M.ok;const b=$('#meBtn');if(b){b.classList.toggle('dis',!M.ok);b.setAttribute('aria-disabled',String(!M.ok))}}
  else if(t.id==='meFile'){const f=t.files&&t.files[0];if(f&&f.type.startsWith('image/'))meSet(f);t.value=''}
  else if(t.dataset&&t.dataset.mswap){const i=M.ids.indexOf(t.dataset.mswap);if(i>-1){if(M.sel===M.ids[i])M.sel=t.value;M.ids[i]=t.value;drawStage();drawControls();ensureCuts()}}
  else if(t.id==='mSize'){savePos()}
});
document.addEventListener('submit',e=>{if(e.target.id==='itemForm')saveForm(e);else if(e.target.id==='askForm'){e.preventDefault();const q=$('#askQ').value.trim();if(q)askColour(q)}});
$('#veil').addEventListener('click',e=>{if(e.target.id==='veil')closeSheet()});
document.addEventListener('click',e=>{if(!e.target.closest('.mm'))$$('details.mm[open]').forEach(x=>x.open=false);if(!e.target.closest('#moreMenu')&&!e.target.closest('#moreBtn')){const m=$('#moreMenu');if(m&&!m.hidden){m.hidden=true;$('#moreBtn').setAttribute('aria-expanded','false')}}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if($('#mveil').classList.contains('on'))closeMirror();else if($('#veil').classList.contains('on'))closeSheet();else{const m=$('#moreMenu');if(m&&!m.hidden){m.hidden=true;$('#moreBtn').setAttribute('aria-expanded','false')}}return}
  const ly=e.target.closest&&e.target.closest('.ly');
  if(ly&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(e.key)){e.preventDefault();const cat=ly.dataset.cat,st=e.shiftKey?5:1;let {x,y,w}=posOf(cat);if(e.key==='ArrowLeft')x-=st;else if(e.key==='ArrowRight')x+=st;else if(e.key==='ArrowUp')y-=st;else if(e.key==='ArrowDown')y+=st;else if(e.key==='-'){if(w>10){x+=st/2;w-=st}}else if(w<95){x-=st/2;w+=st}M.pos[cat]={x,y,w};ly.style.left=x+'%';ly.style.top=y+'%';ly.style.width=w+'%';savePos()}
});
document.addEventListener('input',e=>{const t=e.target;const pf={poName:'name',poPhone:'phone',poPin:'pin',poAddr:'addr',poNote:'note'}[t.id];if(pf){PO.f[pf]=t.value;return}if(t.id==='fName'){t.dataset.touched='1';return}if(t.id==='fPrice'){const v=t.value.replace(/\D/g,'').slice(0,6);if(v!==t.value)t.value=v;return}if(t.id==='ckName'&&CK.item){CK.item.name=t.value.slice(0,40);CK.item.auto=false}else if(t.id==='ckPrice'){const v=t.value.replace(/\D/g,'').slice(0,7);if(v!==t.value)t.value=v;CK.price=v;refreshCk()}else if(t.id==='mSize'){resizeSel(+t.value)}});
document.addEventListener('pointerdown',e=>{const ly=e.target.closest&&e.target.closest('.ly');if(!ly)return;const st=$('#stage');if(!st)return;e.preventDefault();ly.focus({preventScroll:true});const cat=ly.dataset.cat,q=posOf(cat);drag={ly,cat,r:st.getBoundingClientRect(),sx:e.clientX,sy:e.clientY,x:q.x,y:q.y,w:q.w,id:e.pointerId};try{ly.setPointerCapture(e.pointerId)}catch(err){}if(M.sel!==ly.dataset.ly){M.sel=ly.dataset.ly;$$('.ly').forEach(l=>l.classList.toggle('sel',l===ly));drawControls()}});
document.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const x=Math.max(-drag.w*.6,Math.min(100-drag.w*.4,drag.x+(e.clientX-drag.sx)/drag.r.width*100)),y=Math.max(-20,Math.min(96,drag.y+(e.clientY-drag.sy)/drag.r.height*100));drag.ly.style.left=x+'%';drag.ly.style.top=y+'%';drag.nx=x;drag.ny=y});
const endDrag=e=>{if(!drag||e.pointerId!==drag.id)return;if(drag.nx!==undefined){M.pos[drag.cat]={x:drag.nx,y:drag.ny,w:drag.w};savePos()}drag=null};
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
$('#mveil').addEventListener('click',e=>{if(e.target.id==='mveil')closeMirror()});
const drop=$('#drop');['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.style.borderColor='var(--blue)'}));drop.addEventListener('dragleave',()=>drop.style.borderColor='');drop.addEventListener('drop',e=>{e.preventDefault();drop.style.borderColor='';const fs=[...e.dataTransfer.files].filter(f=>f.type.startsWith('image/'));if(fs.length){queue=fs.map((file,i)=>({file,n:i+1,total:fs.length}));nextInQueue()}});
window.addEventListener('hashchange',route);

const still=window.matchMedia('(prefers-reduced-motion:reduce)').matches,fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const nav=$('.nav');let lastY=0;
window.addEventListener('scroll',()=>{const y=window.scrollY;nav.classList.toggle('hide',view==='home'&&y>lastY+2&&y>300);if(y<lastY-2)nav.classList.remove('hide');lastY=y},{passive:true});
landing();
function motion(){
  if(still||!window.gsap||!window.ScrollTrigger){document.body.classList.add('no-motion');return}
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis&&fine){lenis=new Lenis({lerp:.12,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);if(view!=='home')lenis.stop()}
  gsap.from('.hero h1 .ln>span',{yPercent:110,duration:1.1,ease:'power4.out',stagger:.12,delay:.1});
  gsap.from('.hero .copy>*',{y:24,opacity:0,duration:.9,ease:'power3.out',stagger:.08,delay:.45});
  gsap.utils.toArray('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  gsap.fromTo('.shot img',{scale:1.08},{scale:1,duration:1.6,ease:'power3.out'});
  gsap.to('#railImg',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.bleed',start:'top bottom',end:'bottom top',scrub:true}});
  ScrollTrigger.matchMedia({'(min-width:901px)':()=>{const tr=$('#track'),vp=$('#railVp');const dist=()=>Math.max(0,tr.scrollWidth-vp.clientWidth);gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#rail',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.6,invalidateOnRefresh:true}})}});
}
if(VIEWS.includes(location.hash.slice(1)))document.body.classList.add('in-app');
meLoad();route();boot();
if(document.readyState==='complete')motion();else window.addEventListener('load',motion);
}
