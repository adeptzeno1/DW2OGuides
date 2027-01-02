
function localIcon(im){const n=im.dataset.nm,lo=n.toLowerCase(),cap=lo.charAt(0).toUpperCase()+lo.slice(1);
 const c=[...new Set([n+'.png',n+'_up.png',cap+'.png',cap+'_up.png',lo+'.png',lo+'_up.png'])];let i=0;
 im.onload=()=>{im.hidden=false};im.onerror=()=>{i++;if(i<c.length)im.src='icons/'+encodeURIComponent(c[i]);else{im.onerror=null;im.hidden=true}};
 im.src='icons/'+encodeURIComponent(c[0])}
function renderDg(raw){
 const key=KEY(raw),tn=TNAME[key],name=NICE(tn||CNAME[key]||CAN(raw)),st=ST[key],ty=dgType(key,raw),sp=SPK[key];
 const kids=tn?(DE[tn]||[]):[],pars=PAR[key]||[];
 const mv=(MVBY[key]||[]).slice().sort((a,b)=>MR.indexOf(a[1])-MR.indexOf(b[1])||(b[6]||0)-(a[6]||0)||a[0].localeCompare(b[0]));
 const sec=(t,cnt,body,cls)=>`<div class="dsec${cls?' '+cls:''}"><div class="dsh"><h4>${t}</h4>${cnt!=null?`<span class="cnt">${cnt}</span>`:''}</div>${body}</div>`;
 const pic=PIC[key],top=`<div class="dgtop"><div class="dghd">${pic?`<img class="dgpic" src="${pic}" alt="${name}" width="103" height="109">`:`<img class="dgpic lp" hidden alt="" data-nm="${name}">`}<div><div class="dgt"><span class="${ty!=null?'t'+ty:''}" data-nolink>${ty!=null?IC[ty]+' ':''}${name}</span></div>
 <div class="dgchips">${st!=null?`<span class="stg s${st}">${STN[st]}</span>`:'<span class="stg s0">Boss / special</span>'}${ty!=null?tch(ty):''}${sp&&sp!='None'?chip(sp):sp=='None'?'<span class="tchip">No specialty</span>':'<span class="tchip">Specialty not listed</span>'}</div></div></div>
 <div class="dgbtn">${DG.stack.length?`<button class="qbtn" onclick="dgBack()">${dgBackLabel()}</button>`:''}<button class="qbtn" type="button" onclick="dgCopy()" title="Copy a link to this page">Copy link</button><button class="qbtn" onclick="closeDg()">Close \u2715</button></div></div>`;
 /* weaknesses */
 const wr=(lab,w,r)=>`<div class="wl">${lab}</div><div>${w}</div><div>${r}</div>`;
 let wk='',best='';
 const rows=[];
 if(sp&&sp!='None'){rows.push(wr('<small>Specialty</small>',SWK[sp].map(chip).join(' '),SRS[sp].map(chip).join(' ')));
  const bm=MVD.filter(r=>!isBoss(r)&&SWK[sp].includes(r[2])&&r[6]!=null&&(r[3]=='Attack'||r[3]=='Counter')).sort((a,b)=>b[6]-a[6]||a[5]-b[5]).slice(0,5);
  best=`<details class="dsec"><summary><b>Best moves against it</b> <small style="color:var(--mut)">${SWK[sp].join(' and ')} attacks, strongest first</small></summary><div class="dmc" style="margin-top:8px">${bm.map(dmv).join('')}</div></details>`}
 else wk+=`<div class="wnote">${sp=='None'?'No specialty, so every element does x1.0 to it.':'Specialty not listed yet.'}</div>`;
 if(ty!=null)rows.push(wr('<small>Type</small>',tch(TW[ty]),tch(TR[ty])));
 if(rows.length)wk+='<div class="wgrid"><div></div><div class="wh up">Weak to &times;1.2</div><div class="wh dn">Resists &times;0.8</div>'+rows.join('')+'</div>';
 /* digivolutions */
 let dv='<div class="dsub">Comes from</div>';
 const fu=FUS[name]||FUS[tn];if(fu&&!pars.length)dv+=`<div class="prow"><span class="dpa">Fusion</span> <b class="t${dty(fu.f)}">${IC[dty(fu.f)]}${NICE(fu.f)}</b> <small>Lv 31+ and ${fu.i} at the Digivolver${fu.c?'. Chaos: Quality +10 (up to 110), passed on to its DNA children':''}. For DNA it counts as ${fu.f}.</small></div>`;
 else if(JOG[name])dv+=`<div class="prow"><span class="dpa">Jogress</span> <span class="dg t${dty(JOG[name].a)}" data-dg="${JOG[name].a}"><b>${JOG[name].a}</b></span> + <span class="dg t${dty(JOG[name].b)}" data-dg="${JOG[name].b}"><b>${JOG[name].b}</b></span> <small>both Lv ${JOG[name].lv}+, in the DNA tab of the Digivolver</small></div>`;
 else dv+=pars.length?pars.map(x=>`<div class="prow"><span class="${parseInt(x.dp)?'dpb':'dpa'}">${dpl(x.dp)}</span> <b class="t${dty(x.p)}">${IC[dty(x.p)]}${NICE(x.p)}</b></div>`).join(''):'<div class="dr"><small>'+(st===0?'A starting Rookie, nothing digivolves into it.':'No digivolution parent listed.')+'</small></div>';
 dv+='<div class="dsub" style="margin-top:12px">Digivolves into</div>';
 const fz=tn?fusOf(tn):[];if(fz.length)dv+=fz.map(x=>`<div class="prow"><span class="dpa">Fusion</span> <span class="dg t${dty(x)}" data-dg="${x}"><b>${x}</b></span> <small>Lv 31+ and ${FUS[x].i} at the Digivolver</small></div>`).join('');
 dv+=kids.length?`<div class="tg"><ul class="tree nr">${tr(tn,'',st==null?0:st)}</ul></div>`:fz.length?'':'<div class="dr"><small>'+(tn||st!=null?'No further digivolutions.':'No digivolution data.')+'</small></div>';
 /* moves */
 let m='';
 if(!mv.length)m='<div class="dr"><small>No moves listed for this Digimon in the skill list.</small></div>';
 else STN.forEach(s=>{const l=mv.filter(r=>r[1]==s);if(l.length)m+=`<div class="dmh">${s} moves (${l.length})</div>`+l.map(dmv).join('')});
 const gg=growOf(name),grw=gg?`<div class="grw">${[...gg].map((c,i)=>`<div class="grc"><span class="grl">${GRSH[i]}</span><span class="grb g${c}">${c}</span></div>`).join('')}</div><div class="dr"><small>How well it grows in each stat when it levels up. A grows the most, C the least.</small></div>`:`<div class="dr"><small>No growth grades listed yet.</small></div>`;
 const left=sec('Growth grades',null,grw)+sec('Weaknesses',null,wk)+sec('Moves',mv.length,`<div class="dmc">${m}</div>`)+best;
 const dvn=kids.length+jogsWith(name).length,right=`<details class="dsec" open><summary><b>Digivolutions</b> <small style="color:var(--mut)">${pars.length||(JOG[name]?1:0)} from, ${dvn} into</small></summary><div style="margin-top:8px">${dv}</div></details>`;
 const L2=right,R2=left;
 const dd=document.getElementById('dd');dd.innerHTML='<div class="dgc">'+(WIP.has(KEY(name))?'<div class="dgwip"><b>Work in progress</b> &middot; Not confirmed, data subject to changes.</div>':'')+top+`<div class="dcols"><div class="dcol">${L2}</div><div class="dcol">${R2}</div></div><div class="dnb">${dnaSec(key,st,name)}</div></div>`;dd.hidden=false;
 dd.querySelectorAll('img.lp').forEach(localIcon);
 document.querySelectorAll('#dt b[data-n]').forEach(b=>b.classList.toggle('sel',KEY(PROP[b.dataset.n]||b.dataset.n)==key));
}
function openDg(raw){const n=PROP[raw.toLowerCase()]||raw,v={t:CT,n:CT=='dv'?DG.cur:null,y:window.scrollY};
 if(!(CT=='dv'&&DG.cur&&KEY(DG.cur)==KEY(n)))DG.stack.push(v);
 DG.cur=n;setTop('dv');renderDg(n);if(window.dgRecent)dgRecent(n);document.getElementById('dd').scrollIntoView({block:'start'})}
function dgBack(){const v=DG.stack.pop();if(!v){closeDg();return}
 if(v.t=='dv'&&v.n){DG.cur=v.n;setTop('dv');renderDg(v.n)}else{if(v.t=='dv')closeDg();setTop(v.t)}
 window.scrollTo(0,v.y)}
function closeDg(){DG.cur=null;DG.stack=[];const dd=document.getElementById('dd');dd.hidden=true;dd.innerHTML='';document.querySelectorAll('#dt b.sel').forEach(b=>b.classList.remove('sel'))}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.dg');if(!t)return;e.preventDefault();e.stopImmediatePropagation();if(e.ctrlKey||e.metaKey){dgTab(t.dataset.dg);return}openDg(t.dataset.dg)},true);
/* middle-click (or Ctrl/Cmd+click) a Digimon name: open its Digipedia page in a new tab */
function dgTab(raw){const n=PROP[(raw||'').toLowerCase()]||raw;if(!n)return;
 // hand the name over two ways: in the address (#dg=) and in saved data, for pages shown inside a frame where the address can get lost
 try{localStorage.setItem('dw2-open',JSON.stringify({n,t:Date.now()}))}catch(e){}
 const h='#dg='+encodeURIComponent(n);let base=location.href.split('#')[0];
 let framed=false;try{framed=window.self!==window.top}catch(e){framed=true}
 const ref=(document.referrer||'').split('#')[0];if((framed||!/^(https?|file):/.test(base))&&/^https?:\/\/[^/]+\/./.test(ref))base=ref;
 const w=window.open(base+h,'_blank');if(w)try{w.opener=null}catch(e){}}
const DGSEL='.dg,#dt b[data-n]';
document.addEventListener('mousedown',e=>{if(e.button===1&&e.target.closest&&e.target.closest(DGSEL))e.preventDefault()},true);
document.addEventListener('auxclick',e=>{if(e.button!==1)return;const t=e.target.closest&&e.target.closest(DGSEL);if(!t)return;e.preventDefault();e.stopImmediatePropagation();dgTab(t.dataset.dg||t.dataset.n)},true);
const dqo=()=>{const n=PROP[dq.value.trim().toLowerCase()];if(n)openDg(n)};
dq.addEventListener('acpick',dqo);dq.addEventListener('keydown',e=>{if(e.key=='Enter')dqo()});
/* make every Digimon name a link */
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const NRE=new RegExp('(^|[^A-Za-z0-9-])('+[...NAMES].sort((a,b)=>b.length-a.length).map(esc).join('|')+')(?![A-Za-z0-9-])','g');
const SKIP='script,style,svg,textarea,input,select,option,datalist,button,.sug,.dg,[data-nolink]';
function lk(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];let n;
 while((n=w.nextNode())){const p=n.parentElement;if(p&&n.nodeValue.length>3&&!p.closest(SKIP))list.push(n)}
 for(const t of list){const s=t.nodeValue;NRE.lastIndex=0;let m,last=0,f=null;
  while((m=NRE.exec(s))){f=f||document.createDocumentFragment();const a=m.index+m[1].length;f.appendChild(document.createTextNode(s.slice(last,a)));const sp=document.createElement('span');sp.className='dg';sp.dataset.dg=m[2];sp.textContent=m[2];f.appendChild(sp);last=a+m[2].length;NRE.lastIndex=last}
  if(f){f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)}}}
function dgIc(root){const els=root.matches&&root.matches('.dg')?[root]:[];if(root.querySelectorAll)els.push(...root.querySelectorAll('.dg'));
 for(const el of els){if(el.dataset.ic)continue;el.dataset.ic=1;const n=el.dataset.dg;if(!n)continue;const p=PIC[KEY(PROP[n.toLowerCase()]||n)];if(!p)continue;const im=document.createElement('img');im.className='dgi';im.src=p;im.alt='';const b=el.firstElementChild&&el.firstElementChild.tagName=='B'?el.firstElementChild:el;b.insertBefore(im,b.firstChild)}}
lk(document.body);dgIc(document.body);
const LKO=new MutationObserver(recs=>{for(const r of recs)r.addedNodes.forEach(n=>{if(n.nodeType==1){if(!n.closest(SKIP))lk(n);if(!n.closest('.dg'))dgIc(n)}else if(n.nodeType==3&&n.parentElement&&!n.parentElement.closest(SKIP)&&n.nodeValue.length>3){const pe=n.parentElement;lk(pe);dgIc(pe)}});LKO.takeRecords()});
LKO.observe(document.body,{childList:true,subtree:true});
/* ---- Growth grades table (Digipedia tab): sortable by any stat, A first ---- */
(()=>{const W=document.getElementById('grtw');if(!W)return;
 const COLS=[['n','Digimon'],[0,'HP'],[1,'MP'],[2,'ATK'],[3,'DEF'],[4,'SPD'],['t','Total']];
 const GS={col:'t',dir:1,st:'',ty:''};let ROWS=null;
 const rows=()=>ROWS||(ROWS=Object.keys(GROWRAW).map(raw=>{const n=PROP[raw.toLowerCase()]||raw,k=KEY(n),g=growOf(n);return {n,g,st:ST[k],ty:dgType(k,n),t:grScore(g)}}).filter((r,i,a)=>r.st!=null&&!WIP.has(KEY(r.n))&&a.findIndex(x=>x.n===r.n)===i)); // bosses (Kimeramon) can't be obtained, so they're left out
 const gv=c=>'ABC'.indexOf(c);
 function draw(){const h=document.getElementById('grth'),b=document.getElementById('grtb');
  h.innerHTML=COLS.map(([k,l])=>`<th class="${typeof k=='number'||k=='t'?'grtg':'grtn'}${GS.col===k?' on':''}" data-k="${k}" scope="col"><button type="button" aria-label="Sort by ${l}">${l}${GS.col===k?`<span class="grta">${GS.dir>0?'▼':'▲'}</span>`:''}</button></th>`).join('');
  let L=rows().filter(r=>(GS.st===''||String(r.st)===GS.st)&&(GS.ty===''||String(r.ty)===GS.ty));
  const c=GS.col,d=GS.dir;
  L.sort((a,b)=>{let v=0;if(c==='n')v=a.n.localeCompare(b.n);else if(c==='t')v=b.t-a.t;else v=gv(a.g[c])-gv(b.g[c]);return v*d||b.t-a.t||a.n.localeCompare(b.n)});
  b.innerHTML=L.map(r=>`<tr><td class="grtn"><span class="dg t${r.ty}" data-dg="${r.n}"><b>${r.n}</b></span>${r.st!=null?`<span class="stg s${r.st}">${STN[r.st]}</span>`:''}</td>${[...r.g].map((x,i)=>`<td class="grtg${c===i?' on':''}"><span class="grb g${x}">${x}</span></td>`).join('')}<td class="grtg grtt${c==='t'?' on':''}"><b>${r.t}</b></td></tr>`).join('');
  document.getElementById('grtc').textContent=L.length?`${L.length} Digimon`:'No Digimon match these filters.'}
 document.getElementById('grth').addEventListener('click',e=>{const th=e.target.closest('th');if(!th)return;const k=th.dataset.k,kk=k==='n'||k==='t'?k:+k;if(GS.col===kk)GS.dir=-GS.dir;else{GS.col=kk;GS.dir=1}draw()});
 [['grtst','st'],['grtty','ty']].forEach(([id,f])=>document.getElementById(id).addEventListener('click',e=>{const bt=e.target.closest('button');if(!bt)return;GS[f]=bt.dataset.v;bt.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===bt));draw()}));
 W.addEventListener('toggle',()=>{if(W.open&&!document.getElementById('grtb').children.length)draw()})})();

/* ---- DNA calculator: Find combos ---- */
const DS={st:new Set(),ty:new Set(),sp:new Set(),pt:new Set()};
const fn=document.getElementById('fn'),fp=document.getElementById('fp');
let RESL=null;
function buildRes(){if(!PAIRS)buildPairs();RESL=Object.keys(PAIRS).map(key=>{const o=PAIRS[key],nm=o.nm,t=dgType(KEY(nm),nm),s=ST[KEY(nm)];return {key:key,n:nm,k:s!=null?s:o.k,t:t==null?rt(o.code):t,sp:SPK[key]||null,tot:o.list.length}})}

function dnClear(){Object.values(DS).forEach(s=>s.clear());fn.value='';fp.value='';dnStB('');dnRender()}
const fst=document.getElementById('fst'),dnStB=v=>fst.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x.dataset.v===v);x.setAttribute('aria-pressed',x.dataset.v===v)});
fst.addEventListener('click',e=>{const bt=e.target.closest('button');if(!bt)return;DS.st.clear();if(bt.dataset.v!=='')DS.st.add(+bt.dataset.v);dnStB(bt.dataset.v);dnRender()});
function dnRender(){
 if(!RESL)buildRes();
 const q=fn.value.trim().toLowerCase(),inc=fp.value.trim().toLowerCase(),f={inc:inc,pt:DS.pt};
 let list=RESL.filter(r=>(!DS.st.size||DS.st.has(r.k))&&(!DS.ty.size||DS.ty.has(r.t))&&(!DS.sp.size||DS.sp.has(r.sp||'None'))&&(!q||r.n.toLowerCase().includes(q)));
 list=list.map(r=>Object.assign({},r,{c:pairsOf(r.key,f).length+swSrc(r.n,f).reduce((s,x)=>s+x.c,0)})).filter(r=>r.c>0);
 const so='n';list.sort((a,b)=>so=='c'?b.c-a.c||a.n.localeCompare(b.n):so=='s'?a.k-b.k||a.n.localeCompare(b.n):a.n.localeCompare(b.n));
 const tc=list.reduce((s,r)=>s+r.c,0);
 document.getElementById('fsum').innerHTML=list.length?`<div class="pch"><span><b>${list.length}</b> Digimon, <b>${tc}</b> combos. Open one to see its parents.</span><button class="qbtn" type="button" id="fsall">Open all</button></div>`:'No Digimon match these filters.';
 const fa2=document.getElementById('fsall');if(fa2)fa2.onclick=()=>{const ds=document.querySelectorAll('#fres details.pcr'),o=[...ds].some(d=>!d.open);ds.forEach(d=>d.open=o);fa2.textContent=o?'Close all':'Open all'};
 document.getElementById('fres').innerHTML=`<div class="pcs">`+list.map(r=>`<details class="pcr fd" data-key="${r.key}"${list.length<=3?' open':''}><summary><span class="pcrn"><span class="dg t${r.t}" data-dg="${r.n}"><b>${r.n}</b></span><span class="stg s${r.k}">${STN[r.k]}</span></span>${tch(r.t)}${r.sp?chip(r.sp):'<span class="tchip">No specialty</span>'}<span class="pcrc">${r.c} combo${r.c==1?'':'s'}</span></summary><div class="pcb dnx"></div></details>`).join('')+`</div>`;
 document.querySelectorAll('#fres details').forEach(d=>{const fill=()=>{const b=d.querySelector('.dnx');if(d.open&&!b.dataset.done){b.dataset.done=1;b.innerHTML=dnaData(d.dataset.key,f).out}};d.addEventListener('toggle',fill);fill()})}
[fn,fp].forEach(i=>i.addEventListener('input',dnRender));
ac(fn,[...RES.map(d=>({n:d.n,t:d.t!=null?d.t:dty(d.n),l:d.l})),...Object.keys(JOG).map(n=>({n,t:JOG[n].t,l:'Mega'}))]);ac(fp,PL);
dnRender();

/* ---- DNA Stats ---- */
(()=>{
 const HPMP=[[[-1,0,1,2],[-1,0,0,1],[-2,-1,0,1]],[[-1,0,1,1],[-1,0,0,1],[-1,-1,0,1]],[[0,0,1,1],[-1,0,0,1],[-1,-1,0,0]],[[0,0,0,1],[-1,0,0,1],[-1,0,0,0]],[[0,0,1,1],[0,0,1,1],[0,0,1,1]],[[0,0,0,1],[0,0,0,1],[0,0,0,1]]];
 const ATKDEF=[[[-1,0,1,1],[-1,0,0,1],[-1,-1,0,1]],[[0,0,1,1],[-1,0,0,1],[-1,-1,0,0]],[[0,0,1,1],[-1,0,0,1],[-1,-1,0,0]],[[0,0,0,1],[-1,0,0,1],[-1,0,0,0]],[[0,0,0,1],[0,0,0,1],[0,0,0,1]]];
 const SPEED=[[[-1,0,1,1],[-1,0,0,1],[-1,-1,0,1]],[[0,0,1,1],[-1,0,0,1],[-1,-1,0,0]],[[0,0,0,1],[-1,0,0,1],[-1,0,0,0]],[[0,0,0,1],[0,0,0,1],[0,0,0,1]],[[0,0,0,0],[0,0,0,0],[0,0,0,0]]];
 const LO=[50,30,15,5],HI=[5,15,30,50],NM=['HP','MP','Attack','Defense','Speed'],RUNS=4000,TN=['Normal','Fine','Rare','Perfect'],TC=['#8b97a0','#3f9b62','#3b82d6','#c9940f'];
 const rng=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
 const roll=(draw,q)=>{if(q<0)return draw&3;let x=Math.floor(draw*10000/4096),r;for(r=0;r<3;r++){x-=LO[r]*(100-q)+HI[r]*q;if(x<0)break}return r};
 const gain=(g,q,carry,k)=>{if(q<=0||g<=0)return g;const c=carry[k]+Math.floor(g*q*10/100);carry[k]=c%100;return g+Math.floor(c/100)};
 const CAPS=[1200,1200,2000,2000,2000],cap=(v,k)=>Math.min(v,CAPS[k]),rankAt=(c,lv)=>{let r=c.r0;for(let s=1;s<=3;s++)if(c.dv[s]&&s>r&&lv>c.dv[s])r=s;return r};
 function run(c,q,rnd,acc,sto,ri){const st=c.st.slice(),carry=[0,0,0,0,0],L=c.l1-c.l0;let b,add,g,r;
  // Armageddemon (fusion): his first 10 Mega level ups past the strong ones (EL 42 on) grow ATK and DEF like EL 38-41
  let arm=c.arm?(c.armLeft??10):0;
  for(let lv=c.l0+1;lv<=c.l1;lv++){const cls=c.clsR?c.clsR[rankAt(c,lv)]||c.cls:c.cls;
   for(let k=0;k<2;k++){r=roll((rnd()*4096)|0,q);if(lv<12){b=0;add=10}else if(lv<22){b=1;add=6}else if(lv<32){b=2;add=4}else if(lv<42){b=3;add=2}else if(lv<52){b=4;add=0}else{b=5;add=0}
    g=HPMP[b][cls[k]][r]+add;st[k]=cap(st[k]+(q<0?g:gain(g,q,carry,k)),k)}
   const la=lv-(rankAt(c,lv)*10+1),bo=arm>0&&la>=11&&rankAt(c,lv)===3;
   for(let k=2;k<4;k++){r=roll((rnd()*4096)|0,q);if(bo){b=3;add=1}else if(la===1){b=0;add=4}else if(la<4){b=1;add=3}else if(la<7){b=2;add=2}else if(la<11){b=3;add=1}else{b=4;add=0}
    g=ATKDEF[b][cls[k]][r]+add;st[k]=cap(st[k]+(q<0?g:gain(g,q,carry,k)),k)}if(bo)arm--;
   r=roll((rnd()*4096)|0,q);const sp=st[4];if(sp<21){b=0;add=3}else if(sp<51){b=1;add=2}else if(sp<101){b=2;add=1}else{b=3;add=0}
   g=SPEED[b][cls[4]][r]+add;st[4]=cap(st[4]+(q<0?g:gain(g,q,carry,4)),4);
   // digivolving (a normal level-up digivolution) adds 30 Max HP and 30 Max MP
   for(let s=1;s<=3;s++)if(c.dv[s]===lv&&s>c.r0){st[0]=cap(st[0]+30,0);st[1]=cap(st[1]+30,1)}
   if(acc){const i=lv-c.l0-1;for(let k=0;k<5;k++){acc[i*5+k]+=st[k];if(sto)sto[(k*L+i)*RN2+ri]=st[k]}}}
  return st}
 const RN2=1000;
 // sum: final averages (and the usual range); with curve, also the average at every level, and with band the usual range at every level
 function sum(c,q,curve,band){const rnd=rng(11),all=[[],[],[],[],[]],L=c.l1-c.l0,acc=curve?new Float64Array(L*5):null,sto=band?new Float32Array(5*L*RN2):null;
  for(let i=0;i<RUNS;i++){const s=run(c,q,rnd,acc,sto&&i<RN2?sto:null,i);for(let k=0;k<5;k++)all[k].push(s[k])}
  const out=all.map(a=>{a.sort((x,y)=>x-y);let t=0;for(const v of a)t+=v;return{avg:t/a.length,lo:a[Math.floor(a.length*.1)],hi:a[Math.floor(a.length*.9)]}});
  if(curve){out.cv=[0,1,2,3,4].map(k=>{const v=[];for(let i=0;i<L;i++)v.push(acc[i*5+k]/RUNS);return v});
   if(band){out.lo=[];out.hi=[];for(let k=0;k<5;k++){const lo=[],hi=[];for(let i=0;i<L;i++){const seg=sto.subarray((k*L+i)*RN2,(k*L+i+1)*RN2).slice().sort();lo.push(seg[Math.floor(RN2*.1)]);hi.push(seg[Math.floor(RN2*.9)])}out.lo.push(lo);out.hi.push(hi)}}}
  return out}
 // expected-value version of run(): the average result without simulating, for ranking many routes quickly (DNA Chain "Optimize stats")
 const PRB=q=>[0,1,2,3].map(r=>q<0?.25:(LO[r]*(100-q)+HI[r]*q)/10000);
 // Only the growth table, level band, grade and Quality determine a roll's mean.
 // Keep per-level additions in order so thresholds and rounding are unchanged.
 const growthMeans=new Map();
 function meansFor(q){
  if(growthMeans.has(q))return growthMeans.get(q);
  const p=PRB(q),bon=q>0?1+q/1000:1;
  const table=(rows,bonus)=>bonus.map((add,b)=>rows[b].map(row=>{
   let e=0;
   for(let r=0;r<4;r++){const g=row[r]+add;e+=p[r]*(g>0?g*bon:g)}
   return e;
  }));
  const means={hp:table(HPMP,[10,6,4,2,0,0]),at:table(ATKDEF,[4,3,2,1,0]),sp:table(SPEED,[3,2,1,0])};
  if(Number.isInteger(q)&&q>=-1&&q<=100)growthMeans.set(q,means);
  return means;
 }
 function egrow(c,q){const st=c.st.slice(),means=meansFor(q);let b;
  let arm=c.arm?(c.armLeft??10):0;
  for(let lv=c.l0+1;lv<=c.l1;lv++){const rank=rankAt(c,lv),cls=c.clsR?c.clsR[rank]||c.cls:c.cls;
   b=lv<12?0:lv<22?1:lv<32?2:lv<42?3:lv<52?4:5;
   for(let k=0;k<2;k++)st[k]=Math.min(1200,st[k]+means.hp[b][cls[k]]);
   const la=lv-(rank*10+1);
   if(arm>0&&la>=11&&rank===3){b=3;arm--}
   else b=la===1?0:la<4?1:la<7?2:la<11?3:4;
   for(let k=2;k<4;k++)st[k]=Math.min(2000,st[k]+means.at[b][cls[k]]);
   const sp=st[4];b=sp<21?0:sp<51?1:sp<101?2:3;
   st[4]=Math.min(2000,st[4]+means.sp[b][cls[4]]);
   for(let s=1;s<=3;s++)if(c.dv[s]===lv&&s>c.r0){st[0]=Math.min(1200,st[0]+30);st[1]=Math.min(1200,st[1]+30)}}
  return st}
 window.__dw2Stats={egrow,sum:(c,q)=>sum(c,q).map(x=>x.avg)};
 const $=id=>document.getElementById(id),num=(id,lo,hi)=>{const v=$(id).value.trim();if(v==='')return null;const n=parseInt(v,10);return isNaN(n)?null:Math.max(lo,Math.min(hi,n))};
 const f=v=>Math.round(v).toLocaleString('en-US'),pct=v=>(Math.round(v*100)/100).toString()+' %',tier=q=>q>=95?3:q>=85?2:q>=60?1:0,tag=q=>`<span class="qtag qt${tier(q)}">${qBars(q)}${TN[tier(q)]}</span>`;
 let auto={q:null,l:null},tmr=null;
 function parents(){const la=num('qxla',1,99),qa=num('qxqa',0,110),lb=num('qxlb',1,99),qb=num('qxqb',0,110),o=$('qxp');
  const RN0=resOf(),nl=RN0?`<div class="qxres"><span class="qsm">New Digimon</span><span class="qsbig">${resH(RN0)}</span></div>`:'';
  if([la,qa,lb,qb].every(v=>v==null)){o.innerHTML=nl+(RN0?'<div class="bcl">Enter both parents&rsquo; Level and Quality to get its Max level and Quality.</div>':'<div class="bcl">Skip this step if you already know the new Digimon&rsquo;s Quality, Max level and starting stats.</div>');return null}
  // Max level needs both Levels. Quality needs the higher-level parent's Quality (both when they're the same level).
  if(la==null||lb==null){o.innerHTML=nl+'<div class="bcl">Enter both parents&rsquo; Level to get its Max level, and their Quality to get its Quality.</div>';return null}
  const hi=Math.max(la,lb),lo=Math.min(la,lb),mx=Math.min(99,hi+Math.floor(lo/5)),
   ca=isChaos($('qxna').value.trim(),qa),cb=isChaos($('qxnb').value.trim(),qb),sa=qa==null?null:Math.max(0,qa-(ca?10:0)),sb=qb==null?null:Math.max(0,qb-(cb?10:0)),
   s0=la>lb?sa:lb>la?sb:(sa!=null&&sb!=null?Math.max(sa,sb):null),q=s0==null?null:s0+(ca||cb?10:0);
  const why=(q==null?(la!==lb?`For its Quality, enter Parent ${la>lb?'A':'B'}&rsquo;s Quality (the higher-level parent&rsquo;s).`:`Both parents are Lv ${la}: enter both Qualities to get its Quality (it gets the higher one).`):la!=lb?`Quality comes from the higher-level parent, Parent ${la>lb?'A':'B'} (Lv ${hi}).`:`Both parents are Lv ${la}, so it gets the higher Quality.`)+(q!=null&&(ca||cb)?` Chaos: DNA uses the Quality without the Chaos 10, then the new Digimon gets +10 because ${ca&&cb?'both parents are':'a parent is'} Chaos.`:'');
  const RN=resOf();o.innerHTML=`<div class="qxres"><span class="qsm">New Digimon</span>${RN?`<span class="qsbig">${resH(RN)}</span>`:''}${q!=null?`<span class="qsbig">Quality ${q}</span>${tag(q)}`:''}<span class="qsbig">Max level ${mx}</span></div>`+
   `<div class="bcl">${why} Max level = ${hi} + (${lo} &divide; 5 = ${Math.floor(lo/5)}) = ${mx}. ${q!=null?'Both values are':'It&rsquo;s'} filled in below.</div>`;
  return {q,mx}}
 // DNA starting stats: which formula depends on the parents' stages (Champion 1, Ultimate 2, Mega 3); every result is rounded down
 const SF={0:{n:'Rookie',hm:10,ah:40,al:30,sp:30,ok:1},1:{n:'Champion',hm:34,ah:50,al:30,sp:45},2:{n:'Ultimate',hm:45,ah:50,al:40,sp:50}};window.__DNA_SF=SF;
 // the game's DNA stat builder (2.1.0 exe, fn 0x1404700; datamine dna_stats_2026-12-17): the set is picked by the CHILD's stage, HP/MP use MAX HP/MP,
 // each stat is one weighted sum floored once, ATK and DEF each pick their own higher parent, caps 1200 / 2000
 window.dnaStart=(A,B,cs)=>{const F=SF[cs===1||cs===2?cs:0],fl=(n,d)=>Math.floor(n/d),hl=k=>[Math.max(A[k],B[k]),Math.min(A[k],B[k])];
  return {hp:Math.min(1200,fl(F.hm*(A.hp+B.hp),100)),mp:Math.min(1200,fl(F.hm*(A.mp+B.mp),100)),at:Math.min(2000,fl(F.ah*hl('at')[0]+F.al*hl('at')[1],100)),df:Math.min(2000,fl(F.ah*hl('df')[0]+F.al*hl('df')[1],100)),sp:Math.min(2000,fl(F.sp*(A.sp+B.sp),100))}};
 let autoS=null;
 const stOfN=id=>{const v=$(id).value.trim();if(!v)return {s:null,t:''};const n=PROP[v.toLowerCase()]||PROP[v];if(!n)return {s:null,t:'Pick a Digimon from the list',bad:1};const st=ST[KEY(n)];if(st==null)return {s:null,t:n+' can&rsquo;t be DNA Digivolved here',bad:1};if(st===0)return {s:null,t:n+' is a Rookie, and Rookies can&rsquo;t be DNA Digivolved',bad:1};return {s:st,t:STN[st],n}};
 const resOf=()=>{const a=stOfN('qxna'),b=stOfN('qxnb');if(!a.n||!b.n||jogNow())return null;try{const A=ALL.find(d=>KEY(d.n)===KEY(a.n)),B=ALL.find(d=>KEY(d.n)===KEY(b.n));if(!A||!B)return null;const da=parseInt($('qxda').value),db=parseInt($('qxdb').value),dp=isNaN(da)&&isNaN(db)?null:Math.max(da||0,db||0)+1;const r=combine(A,B,dp),n=PROP[String(r.nm).toLowerCase()]||r.nm,st=ST[KEY(n)];return {n,st:st??null}}catch(e){return null}};
 const resH=r=>r?`<span class="dg qxrn" data-dg="${r.n}"><b>${r.n}</b></span>${r.st!=null?`<span class="stg s${r.st}">${STN[r.st]}</span>`:''}`:'';
 const jogNow=()=>{const a=stOfN('qxna'),b=stOfN('qxnb'),j=a.n&&b.n&&jogOf(a.n,b.n),la=parseInt($('qxla').value),lb=parseInt($('qxlb').value);return j&&la>=JOG[j].lv&&lb>=JOG[j].lv?j:null};
 function pstats(){const NA=stOfN('qxna'),NB=stOfN('qxnb');[['a',NA],['b',NB]].forEach(([x,o])=>{const e=$('qxsf'+x);e.innerHTML=o.t;e.classList.toggle('bad',!!o.bad)});const sa=NA.s,sb=NB.s,A=[0,1,2,3,4].map(i=>num('qxpa'+i,0,2000)),B=[0,1,2,3,4].map(i=>num('qxpb'+i,0,2000)),o=$('qxps');
  const anyS=[...A,...B].some(v=>v!=null);if(!anyS&&sa==null&&sb==null&&!NA.bad&&!NB.bad){o.innerHTML='';return null}
  if(sa==null||sb==null){o.innerHTML='<div class="bcl">Enter both parents&rsquo; names to work out the starting stats.</div>';return null}
  const JN=jogNow();if(JN){const full=![...A,...B].some(v=>v==null),J=full?[0,1,2,3,4].map(i=>Math.min(i<2?1200:2000,Math.max(A[i],B[i])+(i<2?30:0))):null;o.innerHTML=`<div class="bcl">Both are Lv ${JOG[JN].lv}+, so this makes <span class="dg" data-dg="${JN}"><b>${JN}</b></span> (Jogress), not a normal DNA child. She keeps the Level of the parent with the higher stat total and the better DP and Quality. Her Max level is that parent&rsquo;s + the other one&rsquo;s Level &divide; 5. ${J?`Her stats: <b>HP ${J[0]}, MP ${J[1]}, Attack ${J[2]}, Defense ${J[3]}, Speed ${J[4]}</b>.`:'Enter all five stats for both parents to see hers.'} The growth part below doesn&rsquo;t fill itself in for a Jogress.</div>`;return null}
  const RS0=resOf(),rs=RS0&&(RS0.st===0||RS0.st===1||RS0.st===2)?RS0.st:Math.min(sa,sb)===1?0:(sa===3&&sb===3)?2:1,F=SF[rs],nm=['HP','MP','Attack','Defense','Speed'];
  if([...A,...B].some(v=>v==null)){o.innerHTML=`<div class="bcl">The new Digimon will be a <b>${F.n}</b>. Enter all five stats for both parents to work out its starting stats.</div>`;return {stage:rs}}
  const fl=(n,d)=>Math.floor(n/d),dec=(n,d)=>{const v=n/d;return Number.isInteger(v)?String(v):(Math.floor(v*10)/10).toFixed(1)};
  const R=[0,1,2,3,4].map(k=>{const a=A[k],b=B[k];if(k<2){const t=a+b;return {v:fl(F.hm*t,100),w:`${F.hm}% &times; (${a} + ${b}) = ${dec(F.hm*t,100)}`}}
   if(k<4){const h=Math.max(a,b),l=Math.min(a,b),t=F.ah*h+F.al*l;return {v:fl(t,100),w:`${F.ah}% &times; ${h} + ${F.al}% &times; ${l} = ${dec(t,100)}`}}
   const t=a+b;return {v:fl(F.sp*t,100),w:`${F.sp}% &times; (${a} + ${b}) = ${dec(F.sp*t,100)}`}});
  const RS=resOf();o.innerHTML=`<div class="qxres"><span class="qsm">Starting stats</span>${RS?`<span class="qxsn">${resH(RS)}</span>`:`<span class="qxsn"><b>${F.n}</b></span>`}<span class="qsm">at Level ${[1,11,21,31][(RS&&RS.st!=null&&RS.st<=3)?RS.st:rs]||1}</span></div>`+
   `<table class="qxst2"><thead><tr><th>Stat</th><th>Working</th><th style="text-align:right">Start</th></tr></thead><tbody>${R.map((r,k)=>`<tr><td>${nm[k]}</td><td class="w">${r.w}</td><td class="v">${r.v}</td></tr>`).join('')}</tbody></table><div class="bcl">HP and MP use each parent&rsquo;s <b>max</b> HP and MP, and the new Digimon starts with them full. Genes and parts only add their bonus in battle, so leave them out.</div>`+
   `<div class="bcl">${rs===0?'A Champion with anything, or two of them, makes a Rookie.':rs===1?'Ultimate + Ultimate or Mega + Ultimate makes a Champion.':'Mega + Mega makes an Ultimate.'} Which slot each parent is in doesn&rsquo;t matter, and every result is rounded down. ${F.ok?'Checked in DW2 Online.':'This formula hasn&rsquo;t been checked in DW2 Online yet, so compare it with the game.'} Filled in below.</div>`;
  return {stage:rs,st:R.map(r=>r.v)}}
 // growth grades: filled from the Digimon in "Growth grades of" (the DNA result by default); a new Digimon there re-fills the five boxes
 let autoGN=null,lastGS=null;
 function growFill(){const gi=$('qxgn'),rr=resOf(),f=$('qxgf');if(!gi)return;
  if(rr&&(gi.value.trim()===''||gi.value===autoGN)){gi.value=rr.n;autoGN=rr.n}
  const gv=gi.value.trim(),n=gv?(PROP[gv.toLowerCase()]||gv):'',g=n?growOf(n):null,src=g?n:null;
  if(src!==lastGS&&(g||lastGS))[...(g||'BBBBB')].forEach((c,k)=>{$('qxg'+k).value=String('ABC'.indexOf(c))});lastGS=src;
  const same=g&&[...g].every((c,k)=>$('qxg'+k).value===String('ABC'.indexOf(c)));
  f.classList.toggle('bad',!!(gv&&!g));
  f.textContent=g?(same?n+'’s grades':'changed by hand'):!gv?'':'No grades for that Digimon. Pick one from the list.';
  // its stage sets "Stage at the start level" and the start level (1 / 11 / 21 / 31) unless you've changed them
  const s=g?ST[KEY(n)]:null;if(s!=null&&s<=3){const r0=$('qxr0'),l0=$('qxl0'),sl=String([1,11,21,31][s]);
   if(autoR==null?r0.value==='0':r0.value===autoR)r0.value=String(s);autoR=r0.value;
   if(l0.value===''||l0.value===autoL)l0.value=sl;autoL=l0.value}}
 let autoR=null,autoL=null,autoB=null,autoD=null;
 setTimeout(()=>{const r=$('qxdvr');if(r)r.onclick=()=>{[1,2,3].forEach(s=>$('qxd'+s).value=DVDEF[s]);sched()}},0);
 // the form it digivolves into at a stage, from the digivolution lines and its DP
 // 2.3.0: any form whose lowest DP it has reached; the highest one unless another is picked in the drop-down (FPICK: stage -> name)
 const FPICK={};
 function openForms(n,dp){const k=Object.keys(DE).find(x=>KEY(x)===KEY(n));if(!k)return null;const L=(DE[k]||[]).filter(e=>dp>=(parseInt(e[1])||0)).map(c=>{const d=ALL.find(x=>KEY(x.n)===KEY(c[0]));return d?d.n:(PROP[c[0].toLowerCase()]||c[0])}).reverse();return L.length?L:null}
 // players digivolve as soon as they can: EL 11, 21 and 31. Works out each form and its growth grades.
 // LV = the level it digivolves at for each stage (null = it doesn't). Default 11 / 21 / 31.
 const DVDEF=[0,11,21,31];
 function formsOf(n,r0,dp,l0,l1,cls0,LV){LV=LV||DVDEF;const dv=[0,0,0,0],clsR=[],fn=[],op=[];clsR[r0]=cls0;fn[r0]=n||null;let cur=n,cl=cls0;
  for(let s=r0+1;s<=3;s++){const at=LV[s];if(at==null||at<=l0||at>=l1)break;let nx=null;if(cur){op[s]=openForms(cur,dp);if(!op[s])break;nx=op[s].includes(FPICK[s])?FPICK[s]:op[s][0]}
   dv[s]=at;cur=nx;fn[s]=nx;const g=nx&&growOf(nx);if(g)cl=[...g].map(x=>'ABC'.indexOf(x));clsR[s]=cl;if(!nx)cur=null}
  return {dv,clsR,fn,op,last:cur||(fn.filter(Boolean).pop()||null)}}
 // the "Change digivolve levels" boxes: blank = it doesn't digivolve at that stage; too early is moved up to the earliest level
 function dvLevels(r0){const L=[0,null,null,null];let prev=0,stop=false;
  for(let s=1;s<=3;s++){const i=$('qxd'+s),n=$('qxdn'+s);i.disabled=s<=r0;if(s<=r0){n.textContent='';prev=DVDEF[s];L[s]=DVDEF[s];continue}
   const v=i.value.trim();if(stop||v===''){L[s]=null;stop=true;n.textContent=v===''?'Doesn’t digivolve':'';n.className='qfrom qmut';continue}
   let x=parseInt(v);const lo=Math.max(DVDEF[s],prev+1);n.textContent=isNaN(x)||x<lo?`Earliest is Lv ${lo}`:'';n.className='qfrom'+(n.textContent?' bad':'');if(isNaN(x)||x<lo)x=lo;L[s]=x;prev=x}
  return L}
 // a Rookie at Level 1 that didn't come from DNA always starts at 26 / 25 / 24 / 24 / 13 (checked in DW2 Online)
 const BASE1=[26,25,24,24,13];window.__dw2Stats.BASE1=BASE1;
 function baseFill(PS){const ids=['qx0','qx1','qx2','qx3','qx4'],el=ids.map(i=>$(i)),cur=el.map(e=>e.value);
  const fresh=cur.every(v=>v==='')||(autoB&&cur.every((v,k)=>v===String(BASE1[k])));const want=!PS&&!resOf()&&$('qxr0').value==='0'&&$('qxl0').value==='1';
  if(want&&fresh){el.forEach((e,k)=>e.value=String(BASE1[k]));autoB=true}
  else if(!want&&autoB&&cur.every((v,k)=>v===String(BASE1[k]))){el.forEach(e=>e.value='');autoB=false}
  const o=$('qxbn');if(o)o.hidden=!(autoB&&el.every((e,k)=>e.value===String(BASE1[k])))}
 function render(){growFill();const P=parents();
  {const da=num('qxda',0,99),db=num('qxdb',0,99),di=$('qxdp');if(da!=null||db!=null){const v=Math.max(da||0,db||0)+1;if(di.value===''||+di.value===autoD)di.value=v;autoD=v}$('qxdf').textContent=autoD!=null&&+di.value===autoD?'from parents':''}
  {const qi=$('qxq'),li=$('qxl1'),nq=P?P.q:null,nl=P?P.mx:null;
   // fill in from the parents; a value filled in earlier that no longer follows from them is cleared, not left stale
   if(qi.value===''||(auto.q!=null&&+qi.value===auto.q))qi.value=nq??'';if(li.value===''||(auto.l!=null&&+li.value===auto.l))li.value=nl??'';auto={q:nq,l:nl}}
  const PS=pstats();{const r=resOf(),h=$('qxnn');h.innerHTML=r?`: ${resH(r)}`:'';$('qxrr').innerHTML=r?`: <span class="dg" data-dg="${r.n}">${r.n}</span> at Max level`:''}if(PS&&PS.st){const ids=['qx0','qx1','qx2','qx3','qx4'];ids.forEach((id,k)=>{const el=$(id);if(el.value===''||(autoS&&autoS.st&&+el.value===autoS.st[k]))el.value=PS.st[k]});
   const r0=$('qxr0'),rr=resOf();if(rr&&rr.st!=null&&rr.st<=3)PS.stage=rr.st;const sl=String([1,11,21,31][PS.stage]||1),l0=$('qxl0');if(l0.value===''||(autoS&&l0.value===autoS.sl))l0.value=sl;PS.sl=sl;if(!autoS||+r0.value===autoS.stage||r0.value==='0')r0.value=String(PS.stage);autoS=PS}
  $('qxqf').textContent=P&&P.q!=null&&+$('qxq').value===P.q?'from parents':'';$('qxlf').textContent=P&&+$('qxl1').value===P.mx?'from parents':'';
  baseFill(PS);
  const q=num('qxq',0,110),l0=num('qxl0',1,98),l1=num('qxl1',2,99),st=[0,1,2,3,4].map(k=>num('qx'+k,0,2000)),o=$('qxo');
  qslRender(q);
  const miss=[q==null?'Quality':'',l0==null?'Start level':'',l1==null?'Max level':'',st.some(v=>v==null)?'the five starting stats':''].filter(Boolean);
  const o2=$('qxo2'),cw=$('qxcw');
  if(miss.length){o.innerHTML=`<div class="qr"><small>To see its stats at Max level, enter ${miss.join(', ').replace(/, ([^,]*)$/,' and $1')} in step 2.</small></div>`;o2.innerHTML='';cw.hidden=true;LASTQ=null;return}
  if(l1<=l0){o.innerHTML='<div class="qr"><small>Max level has to be higher than the start level.</small></div>';o2.innerHTML='';cw.hidden=true;LASTQ=null;return}
  const cls0=[0,1,2,3,4].map(k=>+$('qxg'+k).value),r0=+$('qxr0').value,dp=num('qxdp',0,99)||0,sp0=lastGS||(resOf()||{}).n||null,DVL=dvLevels(r0),custom=[1,2,3].some(s=>s>r0&&DVL[s]!==DVDEF[s]),F=formsOf(sp0,r0,dp,l0,l1,cls0,DVL),F0=custom?formsOf(sp0,r0,dp,l0,l1,cls0):null;
  // the parent to compare with: the higher-level one (if both are the same level, the better of the two for each stat)
  const par=(()=>{const la=num('qxla',1,99),lb=num('qxlb',1,99);if(la==null&&lb==null)return null;const na=stOfN('qxna').n,nb=stOfN('qxnb').n;
   const A=[0,1,2,3,4].map(i=>num('qxpa'+i,0,2000)),B=[0,1,2,3,4].map(i=>num('qxpb'+i,0,2000)),fa=A.every(v=>v!=null),fb=B.every(v=>v!=null);
   if(la!=null&&(lb==null||la>lb))return {lv:la,nm:na||'Parent A',st:fa?A:null};if(lb!=null&&(la==null||lb>la))return {lv:lb,nm:nb||'Parent B',st:fb?B:null};
   return {lv:la,nm:na&&nb&&KEY(na)===KEY(nb)?na:'the parents',st:fa&&fb?A.map((v,i)=>Math.max(v,B[i])):fa?A:fb?B:null}})();
  const c={l0,l1,st,cls:cls0,r0,dv:F.dv,clsR:F.clsR,fn:F.fn,arm:F.fn[3]==='Armageddemon',par:par&&par.lv>l0&&par.lv<=l1?par:null};
  {const steps=[1,2,3].filter(s=>F.dv[s]).map(s=>`Lv ${F.dv[s]}${F.fn[s]?F.op[s].length>1?` into <select class="qxfm" style="display:inline-block;width:auto;min-height:0;padding:2px 24px 2px 8px;margin:2px 0" data-s="${s}" aria-label="${STN[s]} form">${F.op[s].map(n=>`<option${n===F.fn[s]?' selected':''}>${n}</option>`).join('')}</select>`:` into <span class="dg" data-dg="${F.fn[s]}">${F.fn[s]}</span>`:''}`),el=$('qxdvl');
   el.innerHTML=steps.length?`Digivolves at ${steps.join(', then ')}.${sp0?' Growth grades change to each new form&rsquo;s.':' Pick a Digimon in <b>Growth grades of</b> to see what it digivolves into.'}${custom?' <b>(your levels)</b>':''}`:'It doesn&rsquo;t digivolve before its Max level.';
   el.querySelectorAll('.qxfm').forEach(x=>x.onchange=()=>{FPICK[x.dataset.s]=x.value;render()});
   if(c.arm)el.innerHTML+=` <b>Armageddemon:</b> his first 10 level ups from Lv 42 (or right after the fusion, if he was fused later) grow Attack and Defense like Lv 38&ndash;41, about +1.5 a level instead of +0.5. This counts them from your starting level, so if he already had them, the result is too high.`;
   const fin=F.last||sp0;if(fin)$('qxrr').innerHTML=`: <span class="dg" data-dg="${fin}">${fin}</span> at Max level`}
  const cq=num('qxcq',0,110)??50,cur=sum(c,q,true,true),z=sum(c,0,true),hd=sum(c,100,true),og=sum(c,-1,true),cm=cq===q?cur:sum(c,cq,true);
  // your digivolve levels vs digivolving on time
  if(F0){const c0={...c,dv:F0.dv,clsR:F0.clsR,fn:F0.fn},b0=sum(c0,q,true),NMS=['HP','MP','Attack','Defense','Speed'];
   const ch=[1,2,3].filter(s=>s>r0&&DVL[s]!==DVDEF[s]&&F0.dv[s]).map(s=>DVL[s]==null||!F.dv[s]?`not digivolving to ${STN[s]}`:`digivolving to ${STN[s]} at Lv ${DVL[s]} instead of ${DVDEF[s]}`);
   const d=NMS.map((n,k)=>[n,Math.round(cur[k].avg-b0[k].avg)]).filter(x=>x[1]);
   c.dvcmp=ch.length?`${ch.join(' and ').replace(/^./,m=>m.toUpperCase())} gives ${d.length?d.map(([n,v])=>`about <b class="${v>0?'qxup':'qxdn'}">${Math.abs(v)} ${v>0?'more':'less'}</b> ${n}`).join(', ').replace(/, ([^,]*)$/,' and $1'):'the same stats'} at Max level than digivolving on time (Lv 11, 21, 31).`:''}
  LASTQ={c,q,cq,cur,z,hd,og,cm,nm:F.last||(resOf()||{}).n||'it'};cw.hidden=false;drawQ()}
 // ---- pictures for the Result ----
 if(!$('qxpop')){const d=document.createElement('div');d.id='qxpop';d.className='qxpop';d.hidden=true;d.setAttribute('role','tooltip');document.body.appendChild(d)}
 

 let LASTQ=null,CH=2;
 const tip=t=>`<button type="button" class="qi" aria-label="What is this?" data-tip="${t.replace(/"/g,'&quot;')}">i</button>`;
 // the Quality slider panel stays put while you drag, so it's updated in place
 function qslRender(q){const p=$('qxqsl');if(q==null){p.hidden=true;return}p.hidden=false;const r=$('qxqr');if(document.activeElement!==r)r.value=q;
  const w=[0,1,2,3].map(i=>(LO[i]*(100-q)+HI[i]*q)/100);
  $('qxqv').innerHTML=`<span class="qsbig">Quality ${q}</span>${tag(q)}${q>=95?'<span class="qsm">foil effect</span>':''}`;
  $('qxrb').innerHTML=w.map((v,i)=>`<div style="flex:0 0 ${v}%;background:${TC[i]}" title="${['Lowest','Low','High','Highest'][i]} roll: ${pct(v)}">${v>=8?pct(v):''}</div>`).join('');
  $('qxqt').innerHTML=`Every stat gain gets <b>+${(q/10).toFixed(1).replace(/\.0$/,'')} %</b> bonus growth${tip('After each level-up roll, the gain grows by Quality ÷ 1000: +10 % at 100, +7.7 % at 77. The leftover fraction is saved for that stat, so it adds up to whole points later. A 12 HP gain at Quality 100 gives 13 and saves 0.2.')}, and the best roll comes up <b>${pct(w[3])}</b> of the time (25 % in the original game)${tip('Each level-up, every stat gains from one of 4 rolls, lowest to highest. At Quality 0 the chances are 50 / 30 / 15 / 5 %, at Quality 100 they are 5 / 15 / 30 / 50 %, and everything between is a straight line.')}.`}
 function fmt(v){return Math.round(v).toLocaleString('en-US')}
 function drawQ(){const L=LASTQ;if(!L)return;const {c,q,cq,cur,z,hd,og,cm,nm}=L,o=$('qxo'),o2=$('qxo2'),Lv=c.l1-c.l0;
  // 6: one-line summary
  const tot=a=>a.reduce((s,r)=>s+r.avg,0),dPct=Math.round((tot(cur)-tot(cm))/tot(cm)*100);
  let h=`<div class="qxsum">At <b>Quality ${q}</b>, ${nm} should reach about <b>${fmt(cur[0].avg)} HP</b>, <b>${fmt(cur[2].avg)} Attack</b> and <b>${fmt(cur[3].avg)} Defense</b> at Max level ${c.l1}${cq!==q?`, about <b>${Math.abs(dPct)} % ${dPct>=0?'more':'less'}</b> in total than at Quality ${cq}`:''}.${(()=>{const P=c.par;if(!P)return '';const i=P.lv-c.l0-1,at=k=>cur.cv[k][i],ks=[0,2,3];
   const mine=ks.map(k=>`${fmt(at(k))} ${['HP','','Attack','Defense'][k]}`).join(', ').replace(/, ([^,]*)$/,' and $1');
   if(!P.st)return `<br><span class="qxpar2">At <b>Lv ${P.lv}</b> (its parents&rsquo; level) it has about ${mine}. Add the parents&rsquo; stats in step 1 to compare.</span>`;
   const d=ks.map(k=>{const v=Math.round(at(k)-P.st[k]);return `<b class="${v>=0?'qxup':'qxdn'}">${v>=0?'+':''}${v}</b> ${['HP','','Attack','Defense'][k]}`}).join(', ').replace(/, ([^,]*)$/,' and $1');
   return `<br><span class="qxpar2">At <b>Lv ${P.lv}</b> (its parents&rsquo; level) it has about ${mine}: ${d} compared with ${P.nm} (${ks.map(k=>P.st[k]).join(' / ')}).</span>`})()}${c.dvcmp?`<br><span class="qxpar2">${c.dvcmp}</span>`:''}</div>`;
  // 2: growth chart
  h+=`<div class="qxch"><div class="qxchh"><b>Growth from Lv ${c.l0} to ${c.l1}</b>${tip('Average of 4,000 simulated level-ups. The shaded band around your line is where 80 % of them land. The grey area is everything from Quality 0 to Quality 100.')}<span class="qxchips" role="group" aria-label="Stat">${NM.map((n,k)=>`<button type="button" class="qbtn${k===CH?' on':''}" data-ch="${k}">${n}</button>`).join('')}</span></div><div class="qxsvg" id="qxsvg"></div>`+
   `<div class="qxleg"><span><i class="l1"></i>Quality ${q}</span>${cq!==q?`<span><i class="l2"></i>Quality ${cq}</span>`:''}<span><i class="lg"></i>Quality 0 to 100</span><span><i class="lo"></i>Original game</span>${c.dv.some(Boolean)?'<span><i class="ld"></i>Digivolves</span>':''}${c.par?`<span><i class="lp"></i>Parents&rsquo; level${c.par.st?' (dot: their stat)':''}</span>`:''}</div></div>`;
  o.innerHTML=h;chart();
  // 3: compare two Qualities
  let h2=`<div class="qxcmp">${cq===q?`<div class="bcl">Pick a different Quality above to compare.</div>`:NM.map((n,k)=>{const d=cur[k].avg-cm[k].avg,mx=Math.max(...NM.map((_,j)=>Math.abs(cur[j].avg-cm[j].avg)),1),w=Math.abs(d)/mx*50;
   return `<div class="qxbr"><span class="qxbn">${n}</span><span class="qxbt"><span class="qxbm"></span><span class="qxbv ${d>=0?'pos':'neg'}" style="width:${w}%"></span></span><span class="qxbd">${d>=0?'+':'&minus;'}${fmt(Math.abs(d))}</span><span class="qxbx">${fmt(cur[k].avg)} vs ${fmt(cm[k].avg)}</span></div>`}).join('')}</div>`;
  // 5: where Attack and Defense only grow on the best roll
  const w3=(LO[3]*(100-q)+HI[3]*q)/100,cells=[];let zone=0,first=null;
  for(let lv=c.l0+1;lv<=c.l1;lv++){const la=lv-(rankAt(c,lv)*10+1),bo=la>=11,dv=[1,2,3].some(s=>c.dv[s]===lv-1&&lv>1);if(bo){zone++;if(first==null)first=lv}cells.push(`<span class="qxsc${bo?' bo':''}${dv?' dv':''}" title="Lv ${lv}: ${bo?`Attack and Defense grow only on the best roll (${pct(w3)})`:'Attack and Defense grow every level'}"></span>`)}
  h2+=`<div class="qxst"><div class="qxchh"><b>When Attack and Defense still grow</b>${tip('Early in each stage Attack and Defense grow every level. About 11 levels into a stage they only grow when the best roll comes up, so a higher Quality keeps growing where a low one almost stops. Digivolving starts a new stage and adds 30 Max HP and 30 Max MP.')}</div>`+
   `<div class="qxstrip" style="grid-template-columns:repeat(${Lv},minmax(0,1fr))">${cells.join('')}</div><div class="qxstl"><span>Lv ${c.l0+1}</span><span>Lv ${c.l1}</span></div>`+
   `<div class="qxleg"><span><i class="sg"></i>Grows every level</span><span><i class="sb"></i>Only on the best roll</span></div>`+
   `<div class="bcl">${zone?`For <b>${zone} of the ${Lv} levels</b>${first?` (from Lv ${first})`:''}, Attack and Defense only grow on the best roll: about <b>${(zone*w3/100).toFixed(1).replace(/\.0$/,'')}</b> of those levels at Quality ${q}, against ${(zone*.05).toFixed(1).replace(/\.0$/,'')} at Quality 0 and ${(zone*.5).toFixed(1).replace(/\.0$/,'')} at Quality 100.`:'Attack and Defense grow every level in this range, so Quality mostly changes how big each gain is.'}</div></div>`;
  // the full table stays for exact numbers
  h2+=`<details class="qxtd"><summary>All numbers (table)</summary><div class="qtab"><table><thead><tr><th>Stat</th><th>Start</th><th>Quality ${q}</th>${cq!==q?`<th>Quality ${cq}</th>`:''}<th>Quality 0</th><th>Quality 100</th><th>Original game</th></tr></thead><tbody>`+
   cur.map((r,k)=>`<tr><td>${NM[k]}</td><td>${c.st[k]}</td><td class="qv">${f(r.avg)}<small>usually ${f(r.lo)} to ${f(r.hi)}</small></td>${cq!==q?`<td>${f(cm[k].avg)}</td>`:''}<td>${f(z[k].avg)}</td><td>${f(hd[k].avg)}</td><td>${f(og[k].avg)}</td></tr>`).join('')+
   `</tbody></table></div><p class="bcl" style="margin:0">Each number is the average of ${RUNS.toLocaleString('en-US')} simulated level-ups. &ldquo;Usually&rdquo; is where 80 % of them land. &ldquo;Original game&rdquo; is the unmodded game (25 % rolls, no bonus growth).</p></details>`;
  o2.innerHTML=h2}
 function chart(){const L=LASTQ,box=$('qxsvg');if(!L||!box)return;const {c,q,cq,cur,z,hd,og,cm}=L,k=CH,n=c.l1-c.l0+1,W=Math.max(280,Math.round(box.clientWidth||640)),H=W<480?210:250,P={l:W<480?34:44,r:W<480?38:56,t:12,b:26};
  const lv=i=>c.l0+i,ser=a=>[c.st[k],...a.cv[k]],Y=ser(cur),Z=ser(z),HD=ser(hd),OG=ser(og),CM=ser(cm),LO2=[c.st[k],...cur.lo[k]],HI2=[c.st[k],...cur.hi[k]];
  const PV=c.par&&c.par.st?c.par.st[k]:null,ymax=Math.max(...HD,...HI2,...OG,PV??-Infinity)*1.04,ymin=Math.min(...Z,c.st[k],PV??Infinity)*0.96,x=i=>P.l+(W-P.l-P.r)*i/(n-1),y=v=>P.t+(H-P.t-P.b)*(1-(v-ymin)/((ymax-ymin)||1));
  const path=a=>a.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(''),area=(a,b)=>path(a)+b.map((v,i)=>`L${x(b.length-1-i).toFixed(1)},${y(b[b.length-1-i]).toFixed(1)}`).join('')+'Z';
  const tk=[];{const st=(ymax-ymin)/4;for(let i=0;i<=4;i++)tk.push(ymin+st*i)}
  const xt=[];{const step=Math.max(1,Math.ceil((n-1)/(W<480?5:8)));for(let i=0;i<n;i+=step)xt.push(i);if(xt[xt.length-1]!==n-1){if(n-1-xt[xt.length-1]<step*0.6)xt.pop();xt.push(n-1)}}
  const dv=[1,2,3].filter(s=>c.dv[s]>c.l0&&c.dv[s]<=c.l1).map(s=>({i:c.dv[s]-c.l0,s}));
  let sv=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${NM[k]} from Lv ${c.l0} to ${c.l1}">`+
   tk.map(v=>`<line class="gr" x1="${P.l}" x2="${W-P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${P.l-6}" y="${y(v)+4}" text-anchor="end">${fmt(v)}</text>`).join('')+
   xt.map(i=>`<text class="ax" x="${x(i)}" y="${H-8}" text-anchor="middle">${lv(i)}</text>`).join('')+
   dv.map(d=>`<line class="dvl" x1="${x(d.i)}" x2="${x(d.i)}" y1="${P.t}" y2="${H-P.b}"/><text class="ax" x="${x(d.i)+4}" y="${P.t+10}">${(c.fn&&c.fn[d.s])||STN[d.s]}</text>`).join('')+
   (c.par?(()=>{const px=x(c.par.lv-c.l0),lbl=`${c.par.nm} Lv ${c.par.lv}`,right=px>W-P.r-120;return `<line class="pvl" x1="${px}" x2="${px}" y1="${P.t}" y2="${H-P.b}"/><text class="ax pvt" x="${right?px-4:px+4}" y="${H-P.b-6}"${right?' text-anchor="end"':''}>${lbl}</text>`})():'')+
   `<path class="rg" d="${area(HD,Z)}"/><path class="og" d="${path(OG)}"/><path class="b1" d="${area(HI2,LO2)}"/>`+
   (cq!==q?`<path class="s2" d="${path(CM)}"/>`:'')+`<path class="s1" d="${path(Y)}"/>`+
   `<text class="dl" x="${W-P.r+6}" y="${y(Y[n-1])+4}">${fmt(Y[n-1])}</text>`+(cq!==q&&Math.abs(y(CM[n-1])-y(Y[n-1]))>11?`<text class="dl d2" x="${W-P.r+6}" y="${y(CM[n-1])+4}">${fmt(CM[n-1])}</text>`:'')+
   (PV!=null?`<circle class="pvd" cx="${x(c.par.lv-c.l0)}" cy="${y(PV)}" r="5"><title>${c.par.nm}: ${PV} ${NM[k]}</title></circle>`:'')+`<line class="hx" id="qxhx" x1="0" x2="0" y1="${P.t}" y2="${H-P.b}" visibility="hidden"/><circle class="hp1" id="qxh1" r="4" visibility="hidden"/>${cq!==q?'<circle class="hp2" id="qxh2" r="4" visibility="hidden"/>':''}`+
   `<rect x="${P.l}" y="0" width="${W-P.l-P.r}" height="${H}" fill="transparent" id="qxhit"/></svg><div class="qxtt" id="qxtt" hidden></div>`;
  box.innerHTML=sv;const svg=box.querySelector('svg'),tt=$('qxtt'),hx=$('qxhx'),h1=$('qxh1'),h2=$('qxh2');
  const show=e=>{const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*W,i=Math.max(0,Math.min(n-1,Math.round((px-P.l)/(W-P.l-P.r)*(n-1))));
   hx.setAttribute('x1',x(i));hx.setAttribute('x2',x(i));hx.setAttribute('visibility','visible');h1.setAttribute('cx',x(i));h1.setAttribute('cy',y(Y[i]));h1.setAttribute('visibility','visible');if(h2){h2.setAttribute('cx',x(i));h2.setAttribute('cy',y(CM[i]));h2.setAttribute('visibility','visible')}
   tt.innerHTML=`<b>Lv ${lv(i)}</b><span><i class="l1"></i>Quality ${q}: ${fmt(Y[i])}</span>${cq!==q?`<span><i class="l2"></i>Quality ${cq}: ${fmt(CM[i])}</span>`:''}<span><i class="lg"></i>0 to 100: ${fmt(Z[i])}&ndash;${fmt(HD[i])}</span><span><i class="lo"></i>Original: ${fmt(OG[i])}</span>`;tt.hidden=false;
   const bx=box.getBoundingClientRect(),ox=e.clientX-bx.left;tt.style.left=Math.min(bx.width-tt.offsetWidth-4,Math.max(4,ox+12))+'px';tt.style.top='8px'};
  const hide=()=>{tt.hidden=true;[hx,h1,h2].forEach(e=>e&&e.setAttribute('visibility','hidden'))};
  const hit=$('qxhit');hit.addEventListener('mousemove',show);hit.addEventListener('mouseleave',hide);hit.addEventListener('touchstart',e=>show(e.touches[0]),{passive:true});hit.addEventListener('touchmove',e=>show(e.touches[0]),{passive:true})}
 $('qv').addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(b){CH=+b.dataset.ch;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));chart();return}
  const t=e.target.closest('.qi');const pop=$('qxpop');if(t){e.preventDefault();if(pop._for===t&&!pop.hidden){pop.hidden=true;return}pop.textContent=t.dataset.tip;pop.hidden=false;pop._for=t;const r=t.getBoundingClientRect();pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,r.left-20))+'px';pop.style.top=(r.bottom+window.scrollY+6)+'px';return}
  if(!e.target.closest('#qxpop'))pop.hidden=true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=$('qxpop');if(p)p.hidden=true}});
 {let rt=null,lw=0;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const b=$('qxsvg');if(b&&b.clientWidth!==lw){lw=b.clientWidth;chart()}},150)})}
 // the slider and the Quality box are the same value
 $('qxqr').addEventListener('input',()=>{const v=$('qxqr').value;$('qxq').value=v;qslRender(+v);sched()});

 const sched=()=>{clearTimeout(tmr);tmr=setTimeout(render,120)};
 setTimeout(()=>{try{const L=[...PL.map(d=>({n:d.n,t:dty(d.n),l:d.l})),...ME.map(d=>({n:d.n,t:dty(d.n),l:'Mega'}))].filter((d,i,a)=>a.findIndex(e=>e.n===d.n)===i);['qxna','qxnb','qxgn'].forEach(id=>{const i=$(id);ac(i,id==='qxgn'?[...RK,...XRK].map(d=>({n:d.n,t:dty(d.n),l:'Rookie'})).concat(L).filter(d=>growOf(d.n)):L);i.addEventListener('acpick',sched)})}catch(e){}},0);
 $('qv').addEventListener('input',sched);$('qv').addEventListener('change',sched);
 render();
})();

/* ---- DigiBank ---- */
(()=>{
 const $=id=>document.getElementById(id),BK='dw2-bank',TK='dw2-teams',HK='dw2-bankh',UK='dw2-bankui';let MEM=null,TM=null,HI=null,subs=[],HUSH=0;
 const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}},st=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const get=()=>{if(MEM)return MEM;MEM=ld(BK,[]);if(!Array.isArray(MEM))MEM=[];MEM.forEach(o=>{if(o&&o.mv)o.mv=o.mv.map(MVFIX);if(o&&o.hm)o.hm=o.hm.map(MVFIX)});return MEM};
 const teams=()=>{if(TM)return TM;TM=ld(TK,[]);if(!Array.isArray(TM))TM=[];return TM};
 const hist=()=>{if(HI)return HI;HI=ld(HK,[]);if(!Array.isArray(HI))HI=[];return HI};
 const saveT=()=>{st(TK,TM)};
 // batch(): many adds or updates in a row (an import) save and redraw once at the end, not after every Digimon
 let BATCH=0;const save=()=>{if(BATCH)return;st(BK,MEM);subs.forEach(f=>{try{f()}catch(e){}});if(!$('bank').hidden)render()},batch=fn=>{BATCH++;try{return fn()}finally{BATCH--}};
 const quiet=()=>Date.now()<HUSH,hush=ms=>{HUSH=Date.now()+(ms||1500)};
 const log=(k,t,id)=>{if(quiet()&&k!='dna'&&k!='code'&&k!='evo'&&k!='csv'&&k!='clear'&&k!='undo')return;const H=hist(),now=Date.now(),l=H[0];
  if(k=='lv'&&l&&l.k=='lv'&&l.id===id&&now-l.at<6e5){l.t=t;l.at=now}else H.unshift({k,t,id,at:now});H.length=Math.min(H.length,200);st(HK,H);if(!$('bank').hidden)renderH()};
 // game-only spellings are stored under the page's name (the export says RustTyranomon)
 const SPFIX={RustTyranomon:'RustTyrannomon'};
 const canon=v=>{const n=PROP[(v||'').trim().toLowerCase()];return n?(SPFIX[n]||n):null};
 const num=(v,lo,hi)=>{v=String(v==null?'':v).trim();if(v==='')return null;const x=parseInt(v);return x>=lo&&x<=hi?x:null};
 // moves: a Digimon learns a move only once it's at that move's stage (and level). Moves above its stage are carried hidden (hm).
 window.MVSTG=(()=>{let M=null;return m=>{if(!M){M={};MVD.forEach(r=>{if(r[7].length)M[r[0]]=r[1]})}return M[m]}})();
 // a move on the "to learn" list is learned at the normal move levels once the Digimon is at that move's stage: EL 12 Champion, 22 Ultimate, 32 Mega.
 // Moves at or below the stage it started at after its DNA (bl) come one level-up later: EL 2 / 12 / 22.
 window.MVLL=(g,bl)=>Math.max(bl||1,[1,11,21,31][{Rookie:0,Champion:1,Ultimate:2,Mega:3}[g]]??1)+1;
 window.mvWhen=(name,m,bl,ml)=>{m=MVFIX(m);const g=MVSTG(m),st=ST[KEY(canon(name)||name)],SG={Rookie:0,Champion:1,Ultimate:2,Mega:3};if(!g)return '';const L=MVLL(g,bl);return st!=null&&SG[g]>st?`as ${/^[AEIOU]/.test(g)?'an':'a'} ${g}, from Lv ${L}`:ml&&L>ml?`needs Lv ${L}, above its Max level`:`from Lv ${L}`};
 // At the first three levels of a stage only some waiting moves are learned, so they stay on the list until all of them are
 // certain. A move that is on the list twice counts twice. Its own move after digivolving comes first and isn't counted.
 // More than 12 at once don't fit the New / Known window ("over"): some of them may only be in its memory.
 window.mvSplit=(name,lv,moves,bl,ml)=>{const st=ST[KEY(canon(name)||name)],SG={Rookie:0,Champion:1,Ultimate:2,Mega:3},own=window.MVOWN?.(name),L=(moves||[]).map(MVFIX);
  const tag=L.map(m=>{const g=MVSTG(m);if(!g||st==null||lv==null&&SG[g]<=st)return 'K';if(SG[g]>st||lv<MVLL(g,bl))return 'H';return m!==own&&Math.floor(lv/10)===Math.floor(MVLL(g,bl)/10)?'W':'K'}),n=tag.filter(t=>t==='W').length;
  let w='H',over=false;if(n){const p=mvPlan(n,Math.max(Math.floor(lv/10)*10+2,Math.floor(lv/10)===Math.floor((bl||1)/10)?bl+1:0));if(lv>=p.lv){if(p.over)over=true;else w='K'}}
  const is=(i,t)=>(tag[i]==='W'?w:tag[i])===t;return {mv:[...new Set(L.filter((m,i)=>is(i,'K')))],hm:L.filter((m,i)=>is(i,'H')),over:over?[...new Set(L.filter((m,i)=>tag[i]==='W'))]:[]}};
 // A Digimon knows 12 moves at most. Waiting moves it should have learned by now, but that don't all fit, stay waiting
 // until the player says what the game shows: nothing is dropped or picked for them.
 const MVMAX=12,mvReady=o=>{if(!o.hm||!o.hm.length)return [];const sp=mvSplit(o.n,o.lv,o.hm,o.bl,o.ml),un=L=>L.filter(m=>!(o.mv||[]).includes(m)),L=un(sp.mv);return [...new Set([...((o.mv||[]).length+L.length>MVMAX?L:[]),...un(sp.over)])]};
 // the waiting moves to show: each name once, without the ones it already knows
 const hmShow=o=>[...new Set(o.hm||[])].filter(m=>!(o.mv||[]).includes(m)),hmN=(o,m)=>{const n=(o.hm||[]).filter(x=>x===m).length;return n>1?` &times;${n}`:''};
 // the level by which n waiting moves are all learned, from the first level-up that teaches them
 const mvPlan=(n,lv)=>{let over=false;for(;;lv++){const t=lv%10===2?Math.floor(n/4)+1:lv%10===3?Math.floor(n/3)+1:lv%10===4?Math.floor(n/2)+1:n;if(t>12)over=true;n-=t;if(n<=0)return {lv,over}}};
 // a Digimon's own move (each one has one, at its own stage)
 window.MVNAT=(()=>{let M=null;return n=>{if(!M){M={};MVD.forEach(r=>r[7].forEach(x=>{const k=KEY(canon(x)||x);(M[k]=M[k]||[]).push(r[0])}))}return M[KEY(canon(n)||n)]||[]}})();
 // DNA moves: the result starts with its own move and the strongest parent move (highest power) at its stage or below.
 // If its own move is the strongest, or none has power, it starts with only its own. The rest go on its "to learn" list in the
 // parents' order (first parent's move 1, second parent's move 1, first parent's move 2 ...), twice when both parents know it.
 // Moves of equal power: the one that comes first in that order. The page can't be sure of the order in the game, so "tie" lists them.
 window.dnaMoves=(name,lv,A,B,first)=>{const st=ST[KEY(canon(name)||name)],SG={Rookie:0,Champion:1,Ultimate:2,Mega:3},own=MVNAT(name),fx=L=>[...new Set((L||[]).map(MVFIX))],a=fx(A),b=fx(B),o=[],PW={};MVD.forEach(r=>PW[r[0]]=r[6]||0);
  for(let i=0;i<Math.max(a.length,b.length);i++){if(i<a.length)o.push(a[i]);if(i<b.length)o.push(b[i])}
  const can=o.filter(m=>SG[MVSTG(m)]<=st&&PW[m]>0),top=Math.max(0,...can.map(m=>PW[m])),names=[...new Set(can.filter(m=>PW[m]===top))];
  let pick=names.length>1?(names.includes(first)?first:null):names[0]||null;if(own.includes(pick))pick=null;
  return {mv:[...own,...(pick?[pick]:[])],hm:o.filter(m=>!own.includes(m)&&m!==pick&&!NOPASS.has(m)),first:pick,tie:names.length>1&&!names.includes(first)?names:null}};
 const add=e=>{const n=canon(e.n);if(!n)return null;const o={id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),n,lv:num(e.lv,1,99),ml:num(e.ml,1,99),q:num(e.q,0,110),dp:num(e.dp,0,99)||0,mv:(e.mv||[]).map(MVFIX),...((e.hm||[]).length?{hm:e.hm.map(MVFIX)}:{}),...(e.bl>1?{bl:num(e.bl,1,99)}:{}),use:e.use!==false,fav:!!e.fav,fr:!!e.fr&&!(num(e.dp,0,99)>0),...(e.mlu?{mlu:1}:{}),...(e.dpu?{dpu:1}:{}),...(Array.isArray(e.pa)&&e.pa.filter(Boolean).length?{pa:e.pa.filter(Boolean).slice(0,2).map(v=>canon(String(v))||String(v))}:{}),...(e.ch&&e.ch.c!=null?{ch:{c:num(e.ch.c,0,999),m:num(e.ch.m,0,999)}}:{}),...(e.st&&typeof e.st==='object'?{st:{hp:num(e.st.hp,0,9999),mp:num(e.st.mp,0,9999),at:num(e.st.at,0,9999),df:num(e.st.df,0,9999),sp:num(e.st.sp,0,9999)}}:{}),...(e.sx&&e.st?{sx:1}:{}),...(e.sc&&e.st?{sc:1}:{}),at:Date.now()};get().push(o);log('add',`Added ${n}${o.lv?' (Lv '+o.lv+')':''}`,o.id);save();return o};
 const upd=(id,p)=>{const o=get().find(x=>x.id===id);if(!o)return null;const n0=o.n,l0=o.lv;if(p.n!=null){const n=canon(p.n);if(n)o.n=n}['lv','ml'].forEach(k=>{if(k in p)o[k]=num(p[k],1,99)});if('q' in p)o.q=num(p.q,0,110);if('dp' in p)o.dp=num(p.dp,0,99)||0;if(o.ml!=null)delete o.mlu;if('dp' in p&&p.dp!==''&&p.dp!=null)delete o.dpu;if(p.ok){delete o.mlu;delete o.dpu}if(p.mv)o.mv=p.mv;if(p.hm)o.hm=p.hm;if('bl' in p){if(p.bl>1)o.bl=num(p.bl,1,99);else delete o.bl}
  // stats: a whole set, or one at a time from the card editor (st.hp, st.at, ...)
  if(p.st&&typeof p.st==='object')o.st={hp:num(p.st.hp,0,9999),mp:num(p.st.mp,0,9999),at:num(p.st.at,0,9999),df:num(p.st.df,0,9999),sp:num(p.st.sp,0,9999)};
  Object.keys(p).forEach(k=>{if(/^st\.(hp|mp|at|df|sp)$/.test(k)){o.st=o.st||{hp:null,mp:null,at:null,df:null,sp:null};o.st[k.slice(3)]=num(p[k],0,9999);if(Object.values(o.st).every(v=>v==null))delete o.st}});
  // stats are for one level and form: a new set (import, or worked out) makes them current; a level-up or digivolve without new stats makes them out of date
  if(p.st&&typeof p.st==='object'){delete o.sx;if(p.sc)o.sc=1;else delete o.sc}else if(o.st&&((('lv' in p)&&o.lv!==l0)||o.n!==n0))o.sx=1;
  if(Object.keys(p).some(k=>/^st\./.test(k)))delete o.sc;
  // a Digimon with DP has been in a DNA Digivolve, so it can't be Fresh
  if((o.dp||0)>0&&o.fr)o.fr=false;
  // a move on its "to learn" list is learned once it's at that move's stage and level
  if(o.hm&&o.hm.length){const sp=mvSplit(o.n,o.lv,o.hm,o.bl,o.ml),mv=[...new Set([...(o.mv||[]),...sp.mv])];if(mv.length<=MVMAX||mv.length===(o.mv||[]).length){if(sp.mv.length)o.mv=mv;o.hm=sp.hm}if(!o.hm.length)delete o.hm}
  if(Array.isArray(p.hist))o.hist=p.hist.slice(-30);if('use' in p)o.use=!!p.use;if('fav' in p)o.fav=!!p.fav;if('fr' in p)o.fr=!!p.fr&&!((o.dp||0)>0);
  if(o.n!==n0)log('evo',sti(o.n)>sti(n0)&&sti(o.n)<9?`${n0} digivolved to ${o.n}`:`${n0} is now ${o.n}`,id);
  else if(o.lv!==l0&&o.lv!=null&&l0!=null)log('lv',`${o.n} Lv ${l0} → ${o.lv}`,id);
  save();return o};
 const del=(id,o={})=>{const L=get(),i=L.findIndex(x=>x.id===id);if(i>=0){const x=L[i],n=x.n,slots=[];L.splice(i,1);let ch=0;teams().forEach((t,ti)=>t.m=t.m.map((m,si)=>m===id?(ch=1,slots.push([ti,si]),null):m));if(ch)saveT();log('rm',`Removed ${n}`,id);save();
  if(o.undo&&window.toast)toast(`Removed ${n} from your bank.`,()=>{get().splice(Math.min(i,get().length),0,x);const T=teams();slots.forEach(([ti,si])=>{if(T[ti]&&!T[ti].m[si])T[ti].m[si]=id});saveT();const H=hist();if(H[0]&&H[0].k=='rm'&&H[0].id===id){H.shift();st(HK,H)}save()})}};
 const STL=[...RK,...XRK].map(d=>({n:d.n,t:dty(d.n),l:'Rookie'})).concat(PL,ME.map(d=>({n:d.n,t:dty(d.n),l:'Mega'}))).filter((d,i,a)=>a.findIndex(e=>KEY(e.n)==KEY(d.n))==i);
 const stg=n=>{const s=ST[KEY(n)];return s==null?'':STN[s]},sti=n=>{const s=ST[KEY(n)];return s==null?9:s};
 const TYP=['Vaccine','Data','Virus'],TCV=['--v','--d','--i'],BEAT=[2,0,1],WEAK=[1,2,0];
 const tyi=n=>{const t=dty(n);return t==null?null:+t},spc=n=>{const r=SPO[(n||'').toLowerCase()];return r?r[1]:null};
 const tcs=n=>{const t=tyi(n);return t==null?'':`--tc:var(${TCV[t]})`};
 const isMax=x=>x.lv!=null&&x.ml!=null&&x.lv>=x.ml;
 const MVN={};MVD.forEach(r=>{if(r[7]&&r[7].length)MVN[r[0].toLowerCase()]=r});
 const SOM={Rookie:0,Champion:1,Ultimate:2,Mega:3},MVL=Object.values(MVN).sort((a,b)=>SOM[a[1]]-SOM[b[1]]||a[0].localeCompare(b[0])).map(r=>({n:r[0],t:null,p:r[7][0],q:r[0]+' '+r[7].join(' ')+' '+r[1],l:`${r[1]} move &middot; ${r[7].join(', ')}`}));
 const mvOK=v=>{const r=MVN[(v||'').trim().toLowerCase()];return r?r[0]:null},esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let ADDMV=[];const chipsAdd=()=>{$('bkmvc').innerHTML=ADDMV.map((m,i)=>`<span class="bchip">${esc(m)}<button type="button" data-i="${i}" aria-label="Remove ${esc(m)}">&times;</button></span>`).join('')};
 $('bkmvc').onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;ADDMV.splice(+b.dataset.i,1);chipsAdd()};
 ac($('bkmvq'),MVL);const addMvF=()=>{const m=mvOK($('bkmvq').value);if(!m)return;if(!ADDMV.includes(m)){if(ADDMV.length>=MVMAX){if(window.toast)toast(`A Digimon knows at most ${MVMAX} moves. Remove one first.`);return}ADDMV.push(m)}$('bkmvq').value='';$('bkmvq').dispatchEvent(new Event('input'));const sg=$('bkmvq').parentNode.querySelector('.sug');if(sg)sg.style.display='none';chipsAdd()};
 $('bkmvq').addEventListener('acpick',addMvF);$('bkmvq').addEventListener('keydown',e=>{if(e.key=='Enter')addMvF()});
 /* view + filters (remembered per browser) */
 const UI=Object.assign({v:'g',st:[],ty:[],x:[],dp:null},ld(UK,{}));if(typeof UI.dp!='number')UI.dp=null;UI.x=(UI.x||[]).filter(k=>k!='dp2');UI.el=UI.el||[];UI.ro=UI.ro||[];UI.r=UI.r||{};if(UI.dp!=null){UI.r.dp0=UI.r.dp1=UI.dp;UI.dp=null}const saveUI=()=>st(UK,UI);
 const FX=[['fav','★ Favourites'],['team','In a team'],['max','Maxed'],['nomax','Not maxed'],['fresh','Fresh'],['used','Not fresh'],['need','Needs details'],['chain','Used in chain'],['nochain','Not used in chain']];
 const ROLES=[['mn','Main'],['fd','Fodder'],['mu','Must use'],['nu','Don&rsquo;t use']],RG=[['lv0','lv1','Level'],['ml0','ml1','Max level'],['q0',null,'Quality from'],['dp0','dp1','DP']];
 let SELM=false,SELS=new Set(),LASTL=[];
 const inTeam=id=>teams().filter(t=>t.m.includes(id)).map(t=>t.n);
 function renderF(){const R=UI.r,nr=Object.keys(R).filter(k=>R[k]!=null).length,nf=UI.st.length+UI.ty.length+UI.x.length+UI.el.length+UI.ro.length+nr,fb=$('bkfb'),op=!$('bkfp').hidden;fb.innerHTML='Filters'+(nf?`<span class="n">${nf}</span>`:'');fb.classList.toggle('on',op);fb.setAttribute('aria-expanded',op);
  const on=(g,v)=>UI[g].includes(v)?' on':'',B=(g,v,t,c)=>`<button type="button" data-g="${g}" data-v="${v}" class="${on(g,v)}"${c&&!UI[g].includes(v)?` style="color:${c}"`:''}>${t}</button>`,G=(t,h)=>`<div class="bkfg"><div class="bcah">${t}</div><div class="bkfl">${h}</div></div>`;
  const els=[...new Set(get().map(x=>spc(x.n)).filter(z=>z&&z!='None'))].sort();
  const html=G('Stage',STN.map((n,i)=>B('st',i,n)).join(''))+G('Type',TYP.map((n,i)=>B('ty',i,n,'rgb(var('+TCV[i]+'))')).join(''))+(els.length?G('Element',els.map(e=>B('el',e,e,EC[e])).join('')):'')+G('Status',FX.map(([k,n])=>B('x',k,n)).join(''))+G('DNA Chain role',ROLES.map(([k,n])=>B('ro',k,n)).join(''));
  const fl=$('bkfl');if(fl.dataset.h!==html){fl.innerHTML=html;fl.dataset.h=html}
  const rr=$('bkfrr');if(!rr.dataset.b){rr.dataset.b=1;rr.innerHTML=`<div class="bcah">Ranges</div><div class="bkfrg">${RG.map(([a,b,l])=>`<label class="fl"><span>${l}</span><span class="bkrg"><input type="number" min="0" max="110" inputmode="numeric" data-r="${a}" placeholder="${b?'from':'min'}" aria-label="${l}${b?' from':''}">${b?`<span>&ndash;</span><input type="number" min="0" max="110" inputmode="numeric" data-r="${b}" placeholder="to" aria-label="${l} to">`:''}</span></label>`).join('')}</div>`}
  rr.querySelectorAll('input[data-r]').forEach(i=>{if(document.activeElement!==i)i.value=R[i.dataset.r]??''});
  document.querySelectorAll('#bank [data-bv]').forEach(b=>b.classList.toggle('on',b.dataset.bv===UI.v))}
 function renderA(n,t,q){const R=UI.r,C=[];const ch=(g,v,l)=>C.push(`<button type="button" data-g="${g}" data-v="${v}">${l} &times;</button>`);
  UI.st.forEach(i=>ch('st',i,STN[i]));UI.ty.forEach(i=>ch('ty',i,TYP[i]));UI.el.forEach(e=>ch('el',e,e));UI.x.forEach(k=>ch('x',k,(FX.find(f=>f[0]==k)||[0,k])[1]));UI.ro.forEach(k=>ch('ro',k,(ROLES.find(f=>f[0]==k)||[0,k])[1]));
  RG.forEach(([a,b,l])=>{const x=R[a],y=b?R[b]:null;if(x==null&&y==null)return;C.push(`<button type="button" data-rr="${[a,b].filter(Boolean).join(',')}">${l} ${x!=null&&y!=null?(x===y?x:x+'&ndash;'+y):x!=null?x+'+':'up to '+y} &times;</button>`)});
  const e=$('bkact');e.hidden=!C.length&&!q;e.innerHTML=`<span class="bcl">Showing ${n} of ${t}</span>${C.join('')}${C.length?'<button type="button" class="clr" data-g="clr">Clear filters</button>':''}`}
 function renderB(){const e=$('bkbulk');e.hidden=!SELM;if(!SELM)return;const n=SELS.size,d=n?'':' disabled';
  e.innerHTML=`<b>${n} selected</b><button class="qbtn" type="button" data-b="all">Select all shown</button>${n?'<button class="qbtn" type="button" data-b="none">Clear</button>':''}<span class="sep"></span><button class="qbtn" type="button" data-b="use1"${d}>Use in chain</button><button class="qbtn" type="button" data-b="use0"${d}>Don&rsquo;t use in chain</button><button class="qbtn" type="button" data-b="fav1"${d}>&#9733; Favourite</button><button class="qbtn" type="button" data-b="fav0"${d}>Unfavourite</button><button class="qbtn bkdanger" type="button" data-b="rm"${d}>Remove</button><span class="sep"></span><button class="qbtn" type="button" data-b="done">Done</button>`;
  $('bkselb').classList.toggle('on',SELM);$('bkselb').setAttribute('aria-pressed',String(SELM))}
 const fClick=e=>{const b=e.target.closest('button[data-g]');if(!b)return;const g=b.dataset.g;
  if(g=='clr'){UI.st=[];UI.ty=[];UI.x=[];UI.el=[];UI.ro=[];UI.r={};UI.dp=null}else{const v=(g=='st'||g=='ty')?+b.dataset.v:b.dataset.v,a=UI[g],i=a.indexOf(v);if(i>=0)a.splice(i,1);else{a.push(v);if(g=='x'){if(v=='max')UI.x=UI.x.filter(z=>z!='nomax');if(v=='nomax')UI.x=UI.x.filter(z=>z!='max');if(v=='chain')UI.x=UI.x.filter(z=>z!='nochain');if(v=='nochain')UI.x=UI.x.filter(z=>z!='chain')}}}
  saveUI();render()};$('bkfl').addEventListener('click',fClick);
 $('bkact').addEventListener('click',e=>{const r=e.target.closest('[data-rr]');if(r){r.dataset.rr.split(',').forEach(k=>delete UI.r[k]);saveUI();render();return}fClick(e)});
 $('bkfrr').addEventListener('input',e=>{const i=e.target.closest('input[data-r]');if(!i)return;const v=parseInt(i.value);if(isNaN(v))delete UI.r[i.dataset.r];else UI.r[i.dataset.r]=Math.max(0,v);saveUI();render()});
 document.querySelectorAll('#bank [data-bv]').forEach(b=>b.onclick=()=>{UI.v=b.dataset.bv;saveUI();render()});
 function renderS(){const L=get(),sc=[0,0,0,0],tc=[0,0,0];let qs=0,qn=0,mx=0,fv=0;
  L.forEach(x=>{const s=sti(x.n);if(s<4)sc[s]++;const t=tyi(x.n);if(t!=null)tc[t]++;if(x.q!=null){qs+=x.q;qn++}if(isMax(x))mx++;if(x.fav)fv++});
  if(!L.length){$('bksum').innerHTML='';return}
  const T=(v,l,c)=>`<span><b${c?` style="color:rgb(var(${c}))"`:''}>${v}</b> ${l}</span>`;
  $('bksum').innerHTML=T(L.length,'Digimon')+STN.map((n,i)=>sc[i]?T(sc[i],n):'').join('')+TYP.map((n,i)=>tc[i]?T(tc[i],n,TCV[i]):'').join('')+(qn?T(Math.round(qs/qn),'avg Quality'):'')+(mx?T(mx,'maxed'):'')+(fv?T(fv,'★'):'')}
 let MVOPEN=new Set();
function planOf(id){try{const P=JSON.parse(localStorage.getItem('dw2-bc-proj')||'{}');const F=(p=>!!p&&!!p.fo&&(!!p.foU||((p.d&&p.d.done)||[]).length>0));for(const n of Object.keys(P))if(F(P[n])&&(P[n].res||[]).includes(id))return n}catch(e){}return ''}
function card(x,ed){const p=PIC[KEY(x.n)],t=tyi(x.n),sp=spc(x.n),tn=inTeam(x.id),fo=x.q!=null&&x.q>=95;
  return `<div class="bkc${fo?' foilc':''}${SELS.has(x.id)?' sel':''}" data-id="${x.id}" style="${tcs(x.n)}">${ed?'':selBox(x)}${p?`<img class="bki" src="${p}" alt="">`:'<span class="bki"></span>'}<div class="bknm"><span class="dg" data-dg="${x.n}">${x.n}</span></div>
   <button type="button" class="bkstar${x.fav?' on':''}" data-a="fav" aria-pressed="${!!x.fav}" aria-label="${x.fav?'Remove from favourites':'Add to favourites'}" title="${x.fav?'Favourite':'Add to favourites'}">${x.fav?'★':'☆'}</button>
   <div class="bkbd">${stg(x.n)?`<span class="sg">${stg(x.n)}</span>`:''}${t!=null?`<span style="color:rgb(var(${TCV[t]}))">${TYP[t]}</span>`:''}${sp&&sp!='None'?`<span style="color:${EC[sp]}">${sp}</span>`:''}${x.fr?'<span class="fr" title="Never been in a battle">Fresh</span>':''}${mvFlag(x)}${x.mlu||x.dpu?`<span class="nd" title="Imported from a screenshot: ${[x.mlu&&'Max level',x.dpu&&'DP'].filter(Boolean).join(' and ')} not filled in yet">Needs ${[x.mlu&&'Max level',x.dpu&&'DP'].filter(Boolean).join(' + ')}</span>`:''}${planOf(x.id)?`<span class="rsv" title="Reserved by a saved plan you are following">Plan: ${esc(planOf(x.id))}</span>`:''}${tn.map(n=>`<span class="tm">${esc(n)}</span>`).join('')}</div>
   ${ed?'':`<div class="bkst"><span class="${isMax(x)?'mx':''}">Lv ${x.lv??'?'}${isMax(x)?' ✓':''}</span><span class="${isMax(x)?'mx':''}">Max ${x.ml??'?'}</span>${fo?`<span class="foil">${qBars(x.q)}Q ${x.q}</span>`:`<span>${x.q!=null?qBars(x.q):''}Q ${x.q??'?'}</span>`}<span>DP ${x.dp}</span></div>${x.st?`<div class="bkss" aria-label="Stats"><span>HP ${x.st.hp??'?'}</span><span>MP ${x.st.mp??'?'}</span><span>Atk ${x.st.at??'?'}</span><span>Def ${x.st.df??'?'}</span><span>Spd ${x.st.sp??'?'}</span>${x.sx?'<span class="bkold" title="These stats are from before it levelled up or digivolved. Import it again to update them.">out of date</span>':x.sc?'<span class="bkcalc" title="Worked out from its DNA parents with the game&rsquo;s own formula. Importing it replaces them with the game&rsquo;s values.">from DNA</span>':''}</div>`:''}${(x.pa&&x.pa.length)||x.ch?`<div class="bkpa">${x.pa&&x.pa.length?`<span>Parents: ${x.pa.map(n=>PIC[KEY(n)]?`<span class="dg" data-dg="${esc(n)}">${esc(n)}</span>`:esc(n)).join(' + ')}</span>`:''}${x.ch?`<span>Chips ${x.ch.c}${x.ch.m!=null?' / '+x.ch.m:''}</span>`:''}</div>`:''}`}`+
   (ed?`<div class="bke"><label>Level<input data-f="lv" type="number" min="1" max="99" value="${x.lv??''}"></label><label>Max level<input data-f="ml" type="number" min="1" max="99" value="${x.ml??''}"></label><label>Quality<input data-f="q" type="number" min="0" max="110" value="${x.q??''}"></label><label>DP<input data-f="dp" type="number" min="0" max="99" value="${x.dp}"></label>${[['hp','HP'],['mp','MP'],['at','Attack'],['df','Defense'],['sp','Speed']].map(([k,l])=>`<label>${l}<input data-f="st.${k}" type="number" min="0" max="9999" value="${x.st&&x.st[k]!=null?x.st[k]:''}"></label>`).join('')}${x.mlu||x.dpu?'<button class="qbtn" type="button" data-a="ok" title="The values shown are right">Details are right</button>':''}</div>`:'')+
   (ed?`<div class="bkdv"><label>Digivolve into<input class="bkdvi" placeholder="Next stage" autocomplete="off" aria-label="Digivolve into"></label><button class="qbtn" type="button" data-a="dv">Digivolve</button>${x.hist&&x.hist.length?`<button class="qbtn bkrv" type="button" data-a="rv" title="Go back to the form it was before its last digivolution">Revert to ${esc(x.hist[x.hist.length-1])}</button>`:''}<small class="bkdvm" aria-live="polite"></small></div>`:'')+
   (ed?`<div class="bkmve">${(x.mv||[]).map((m,i)=>`<span class="bchip">${esc(m)}<button type="button" data-mi="${i}" aria-label="Remove ${esc(m)}">&times;</button></span>`).join('')}<input class="bkmvi" placeholder="Add a move it knows" autocomplete="off" aria-label="Add a move it knows"></div>${(x.hm||[]).length?`<div class="bkmve bkhmv"><span class="bcl">To learn (moves from its DNA parents, learned as it levels up at their stage):</span>${hmShow(x).map(m=>`<span class="bchip bchh" title="${esc(m)} is a${/^U/.test(MVSTG(m)||'')?'n':''} ${MVSTG(m)||''} move">${esc(m)}${hmN(x,m)} <small>${mvWhen(x.n,m,x.bl,x.ml)}</small><button type="button" data-hmi="${esc(m)}" aria-label="Remove ${esc(m)}">&times;</button></span>`).join('')}</div>`:''}${mvPick(x)}${(L=>L.length?`<div class="bcl" style="grid-column:1/-1">Add ${L.map(esc).join(' or ')} only if listed as known in your game.</div>`:'')((window.MVEXTRA?.(x.n)||[]).filter(m=>!(x.mv||[]).includes(m)))}`:'')+
   (!ed&&((x.mv||[]).length||(x.hm||[]).length)?`<div class="bkmvt"><button class="bkmvb" type="button" data-a="mvt" aria-expanded="${MVOPEN.has(x.id)}">Moves (${(x.mv||[]).length}${hmShow(x).length?` + ${hmShow(x).length} to learn`:''}) ${MVOPEN.has(x.id)?'▴':'▾'}</button>${MVOPEN.has(x.id)?`<div class="bkmvs">${(x.mv||[]).map(m=>`<span>${esc(m)}</span>`).join('')}${hmShow(x).map(m=>`<span class="bkhm" title="On its to learn list: a${/^U/.test(MVSTG(m)||'')?'n':''} ${MVSTG(m)||''} move">${esc(m)} <small>to learn, ${mvWhen(x.n,m,x.bl,x.ml)}</small></span>`).join('')}</div>`:''}</div>`:'')+
   `<div class="bka"><label><input type="checkbox" data-a="use"${x.use===false?'':' checked'}> Use in chain</label>${ed?`<label class="bkfrl"><input type="checkbox" data-a="fr"${x.fr?' checked':''}> Fresh</label>`:''}<button class="qbtn" type="button" data-a="ed">${ed?'Done':'Edit'}</button><button class="qbtn" type="button" data-a="rm">Remove</button></div></div>`}
 const mvFlag=x=>(x.mv||[]).length>MVMAX?`<span class="nd bkmf" title="A Digimon knows at most ${MVMAX} moves">Check moves: ${x.mv.length} listed, ${MVMAX} fit</span>`:mvReady(x).length?`<span class="nd bkmf" title="It should have learned more moves than fit in its ${MVMAX} places">Choose moves: ${MVMAX} places</span>`:'';
 const mvPick=x=>{const n=(x.mv||[]).length,R=mvReady(x),W=hmShow(x).filter(m=>SOM[MVSTG(m)]<=sti(x.n)&&(x.lv||0)>=MVLL(MVSTG(m),x.bl)),L=R.length?R:isMax(x)?W:[];if(!L.length||n>MVMAX)return '';
  const free=MVMAX-n,row=m=>`<label><span>${esc(m)}</span><select data-mr="${esc(m)}" aria-label="Did it learn ${esc(m)}?"><option value="">Not decided</option>${n<MVMAX?'<option value="+">It knows it now</option>':x.mv.map(k=>`<option value="${esc(k)}">Replaced ${esc(k)}</option>`).join('')}<option value="-">Declined (only in its memory now)</option></select></label>`;
  return `<div class="bkmve bkmpk"><span class="bcl"><b>${L.length} waiting move${L.length>1?'s':''}, ${free||'no'} free place${free===1?'':'s'}.</b> Set what your game shows. Until then they stay under To learn.${isMax(x)?' It&rsquo;s at its Max level, so it has no level-ups left to learn them.':''} If you left a move out in the New / Known window, choose <b>Declined</b>: it won&rsquo;t be offered at level-ups any more, but Wizardmon can bring it back for 1 Microprocessor.</span>${L.map(row).join('')}</div>`};
 const selBox=x=>SELM?`<label class="bksl"><input type="checkbox" data-a="sel"${SELS.has(x.id)?' checked':''} aria-label="Select ${esc(x.n)}"></label>`:'';
 const lrow=x=>{const p=PIC[KEY(x.n)],t=tyi(x.n),sp=spc(x.n),S=x.st||{};return `<div class="bkc bkr${SELS.has(x.id)?' sel':''}" data-id="${x.id}"><span class="bkrn">${selBox(x)}<span><span class="dg" data-dg="${x.n}">${x.n}</span><small>${stg(x.n)||''}${t!=null?` &middot; <span style="color:rgb(var(${TCV[t]}))">${TYP[t]}</span>`:''}${sp&&sp!='None'?` &middot; <span style="color:${EC[sp]}">${sp}</span>`:''}${x.fr?' &middot; Fresh':''}${inTeam(x.id).length?' &middot; In a team':''}${mvFlag(x)?' &middot; '+mvFlag(x):''}</small></span></span><span class="${isMax(x)?'mx':''}">${x.lv??'?'}</span><span class="c2">${x.ml??'?'}</span><span>${x.q??'?'}</span><span class="c2">${x.dp||0}</span><span class="c3">${S.hp??''}</span><span class="c3">${S.mp??''}</span><span>${S.at??''}</span><span class="c3">${S.df??''}</span><span class="c2">${S.sp??''}</span><span class="bkra"><button type="button" class="bkstar${x.fav?' on':''}" data-a="fav" aria-pressed="${!!x.fav}" aria-label="${x.fav?'Remove from favourites':'Add to favourites'}">${x.fav?'★':'☆'}</button><label class="bkrc" title="Use in chain"><input type="checkbox" data-a="use"${x.use===false?'':' checked'}><span>Chain</span></label><button class="qbtn" type="button" data-a="ed">Edit</button></span></div>`};
 let editing=null;
 const evoOpts=n=>{const ALLD=[...RK,...CH,...UL,...ME,...STL];return (window.__levelUpOf?window.__levelUpOf(n):[]).map(k=>ALLD.find(d=>KEY(d.n)===k)).filter(Boolean).filter((d,i,a)=>a.findIndex(z=>KEY(z.n)===KEY(d.n))===i).map(d=>({n:d.n,t:dty(d.n),l:stg(d.n)||''}))};
 function render(){const g=$('bkg'),q=$('bks').value.trim().toLowerCase(),o=$('bko').value;let L=get().slice();
  $('bkcnt').textContent=L.length?`(${L.length})`:'';renderF();renderS();renderT();renderH();
  if(q)L=L.filter(x=>x.n.toLowerCase().includes(q)||(x.mv||[]).some(m=>m.toLowerCase().includes(q)));
  if(UI.st.length)L=L.filter(x=>UI.st.includes(sti(x.n)));
  if(UI.ty.length)L=L.filter(x=>UI.ty.includes(tyi(x.n)));if(UI.dp!=null)L=L.filter(x=>(x.dp||0)===UI.dp);
  const XF={fav:x=>x.fav,team:x=>inTeam(x.id).length,max:isMax,nomax:x=>!isMax(x),fresh:x=>x.fr,used:x=>!x.fr,need:x=>x.mlu||x.dpu||!!mvFlag(x),chain:x=>x.use!==false,nochain:x=>x.use===false};UI.x.forEach(k=>{if(XF[k])L=L.filter(XF[k])});
  if(UI.el.length)L=L.filter(x=>UI.el.includes(spc(x.n)));
  if(UI.ro.length){let C={};try{C=JSON.parse(localStorage.getItem('dw2-bc2')||'{}')||{}}catch(e){}const S={mn:new Set(C.mains||[]),fd:new Set(C.fods||[]),mu:new Set(C.pins||[]),nu:new Set(C.skips||[])};L=L.filter(x=>UI.ro.some(k=>S[k]&&S[k].has(x.id)))}
  {const R=UI.r,rg=(v,a,b)=>(R[a]==null||(v!=null&&v>=R[a]))&&(R[b]==null||(v!=null&&v<=R[b]));L=L.filter(x=>rg(x.lv,'lv0','lv1')&&rg(x.ml,'ml0','ml1')&&rg(x.q,'q0',null)&&rg(x.dp||0,'dp0','dp1'))}
  renderA(L.length,get().length,q);LASTL=L.map(x=>x.id);renderB();
  const c={name:(a,b)=>a.n.localeCompare(b.n),stage:(a,b)=>sti(b.n)-sti(a.n)||a.n.localeCompare(b.n),lv:(a,b)=>(b.lv||0)-(a.lv||0),q:(a,b)=>(b.q??-1)-(a.q??-1),dp:(a,b)=>b.dp-a.dp,new:(a,b)=>b.at-a.at,ml:(a,b)=>(b.ml||0)-(a.ml||0),...Object.fromEntries(['at','df','sp','hp'].map(k=>['s'+k,(a,b)=>((b.st||{})[k]??-1)-((a.st||{})[k]??-1)]))}[o]||((a,b)=>b.at-a.at);L.sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||c(a,b));
  if(!get().length){g.innerHTML='<div class="bkempty">Your bank is empty. Add a Digimon above, or press Send to bank on a Digimon in the DNA Chain.</div>';return}
  if(!L.length){g.innerHTML='<div class="bkempty">No Digimon match your search or filters.</div>';return}
  if(UI.v=='s'){const G={};L.forEach(x=>{const s=sti(x.n);(G[s]=G[s]||[]).push(x)});
   g.innerHTML=Object.keys(G).map(Number).sort((a,b)=>(b==9?-1:b)-(a==9?-1:a)).map(s=>`<h5 class="bkgh">${s==9?'Other':STN[s]}<span>${G[s].length}</span></h5><div class="bkg">${G[s].map(x=>card(x,editing===x.id)).join('')}</div>`).join('')}
  else if(UI.v=='l')g.innerHTML=`<div class="bkl"><div class="bklh"><span>Digimon</span><span>Lv</span><span class="c2">Max</span><span>Q</span><span class="c2">DP</span><span class="c3">HP</span><span class="c3">MP</span><span>Atk</span><span class="c3">Def</span><span class="c2">Spd</span><span></span></div>${L.map(x=>editing===x.id?card(x,true):lrow(x)).join('')}</div>`;
  else g.innerHTML=`<div class="bkg">${L.map(x=>card(x,editing===x.id)).join('')}</div>`;
  const di=g.querySelector('.bkdvi');if(di){const dO=get().find(z=>z.id===di.closest('.bkc').dataset.id);const opts=dO?evoOpts(dO.n):[];di.placeholder=opts.length?'Pick one of '+opts.length:'No level-up digivolution';di.disabled=!opts.length;di.closest('.bkdv').querySelector('[data-a="dv"]').disabled=!opts.length;ac(di,opts);di.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();g.querySelector('[data-a="dv"]').click()}})}
  const ei=g.querySelector('.bkmvi');if(ei){ac(ei,MVL);const id=ei.closest('.bkc').dataset.id,go=()=>{const m=mvOK(ei.value);if(!m)return;const o=get().find(z=>z.id===id);if(o&&!(o.mv||[]).includes(m)){if((o.mv||[]).length>=MVMAX){if(window.toast)toast(`It already has ${o.mv.length} moves. Remove one first.`);return}upd(id,{mv:[...(o.mv||[]),m]})}render();const n=$('bkg').querySelector('.bkmvi');if(n)n.focus()};ei.addEventListener('acpick',go);ei.addEventListener('keydown',e=>{if(e.key=='Enter')go()})}}
 $('bkg').addEventListener('click',e=>{const hb=e.target.closest('button[data-hmi]');if(hb){const id=hb.closest('.bkc').dataset.id,o=get().find(z=>z.id===id);if(o){upd(id,{hm:(o.hm||[]).filter(m=>m!==hb.dataset.hmi)})}render();return}const mb=e.target.closest('button[data-mi]');if(mb){const id=mb.closest('.bkc').dataset.id,o=get().find(z=>z.id===id);if(o){const mv=(o.mv||[]).slice();mv.splice(+mb.dataset.mi,1);upd(id,{mv})}return}const b=e.target.closest('button[data-a]');if(!b)return;const id=b.closest('.bkc').dataset.id;
  if(b.dataset.a=='mvt'){MVOPEN.has(id)?MVOPEN.delete(id):MVOPEN.add(id);render();return}
  if(b.dataset.a=='fav'){const o=get().find(z=>z.id===id);if(o)upd(id,{fav:!o.fav})}if(b.dataset.a=='ok'){upd(id,{ok:1});render()}
  if(b.dataset.a=='ed'){editing=editing===id?null:id;render()}
  if(b.dataset.a=='rv'){const o=get().find(x=>x.id===id),h=(o&&o.hist)||[];if(!h.length)return;const prev=h[h.length-1];upd(id,{n:prev,hist:h.slice(0,-1)});editing=id;render();if(window.toast)toast('Reverted to '+prev+'.')}
  if(b.dataset.a=='dv'){const card=b.closest('.bkc'),inp=card.querySelector('.bkdvi'),msg=card.querySelector('.bkdvm'),o=get().find(x=>x.id===id),opts=o?evoOpts(o.n):[],typed=inp.value.trim(),pick=opts.find(d=>d.n.toLowerCase()===typed.toLowerCase());if(!pick){msg.textContent=!typed?'Pick the Digimon it digivolves into.':opts.length?typed+' is not a level-up digivolution of '+o.n+'. Pick one from the list.':o.n+' has no level-up digivolution.';inp.focus();return}const n=pick.n;upd(id,{n,hist:[...(o.hist||[]),o.n],...((o.hm||[]).length&&o.lv?{bl:Math.max(o.bl||1,o.lv)}:{})});editing=id;render();if(window.toast)toast('Digivolved to '+n+'. Lv and Max level are kept, so check them.')}
  if(b.dataset.a=='rm'){if(b.dataset.sure){if(editing===id)editing=null;del(id,{undo:1})}else{b.dataset.sure=1;b.textContent='Tap again to remove'}}});
 $('bkg').addEventListener('change',e=>{const c=e.target;const id=c.closest('.bkc')&&c.closest('.bkc').dataset.id;if(!id)return;if(c.dataset.mr){const o=get().find(z=>z.id===id),m=c.dataset.mr,v=c.value;if(!o||!v)return;if(v==='-'){upd(id,{hm:(o.hm||[]).filter(z=>z!==m)});render();return}const kept=(o.mv||[]).filter(z=>z!==v);if(kept.length<MVMAX){const hm=(o.hm||[]).slice();hm.splice(hm.indexOf(m),1);upd(id,{mv:[...kept,m],hm})}render();return}if(c.dataset.a=='sel'){c.checked?SELS.add(id):SELS.delete(id);c.closest('.bkc').classList.toggle('sel',c.checked);renderB();return}if(c.dataset.a=='use')upd(id,{use:c.checked});else if(c.dataset.a=='fr'){upd(id,{fr:c.checked});render()}else if(c.dataset.f){upd(id,{[c.dataset.f]:c.value});if((c.dataset.f=='ml'||c.dataset.f=='dp')&&document.querySelector('#bkg .bkc[data-id="'+id+'"] .nd'))render()}});
 $('bkfb').onclick=()=>{$('bkfp').hidden=!$('bkfp').hidden;renderF()};
 $('bkselb').onclick=()=>{SELM=!SELM;if(!SELM)SELS.clear();render()};
 $('bkbulk').addEventListener('click',e=>{const b=e.target.closest('button[data-b]');if(!b||b.disabled)return;const a=b.dataset.b,ids=[...SELS];
  if(a=='all'){LASTL.forEach(i=>SELS.add(i));render();return}if(a=='none'){SELS.clear();render();return}if(a=='done'){SELM=false;SELS.clear();render();return}
  if(a=='use1'||a=='use0'){batch(()=>ids.forEach(i=>upd(i,{use:a=='use1'})));save();render();return}
  if(a=='fav1'||a=='fav0'){batch(()=>ids.forEach(i=>upd(i,{fav:a=='fav1'})));save();render();return}
  if(a=='rm'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=`Tap again to remove ${ids.length}`;return}
   const L=get(),before=L.slice(),T0=JSON.stringify(teams());if(editing&&SELS.has(editing))editing=null;batch(()=>ids.forEach(i=>del(i)));save();SELS.clear();render();
   if(window.toast)toast(`Removed ${ids.length} Digimon from your bank.`,()=>{L.splice(0,L.length,...before);const T=teams();T.splice(0,T.length,...JSON.parse(T0));saveT();save();render()})}});$('bks').addEventListener('input',render);$('bko').addEventListener('change',render);
 /* teams */
 const mini=x=>{const p=PIC[KEY(x.n)],t=tyi(x.n),sp=spc(x.n);return `${p?`<img src="${p}" alt="">`:''}<b>${x.n}</b><small>${stg(x.n)}${x.lv?' · Lv '+x.lv:''}</small><small>${t!=null?`<span style="color:rgb(var(${TCV[t]}))">${TYP[t]}</span>`:''}${sp&&sp!='None'?` · <span style="color:${EC[sp]}">${sp}</span>`:''}</small>`};
 function anal(M){if(!M.length)return '';const tys=M.map(x=>tyi(x.n)).filter(t=>t!=null),sps=M.map(x=>spc(x.n)).filter(s=>s&&s!='None');
  const P=(n,col)=>`<span class="p" style="color:${col}">${n}</span>`,TC=i=>`rgb(var(${TCV[i]}))`;
  const cnt=a=>a.reduce((o,k)=>(o[k]=(o[k]||0)+1,o),{});
  const tStr=[...new Set(tys.map(t=>BEAT[t]))],tW=cnt(tys.map(t=>WEAK[t]));
  const SST=s=>Object.keys(SWK).filter(k=>SWK[k].includes(s));
  const sStr=[...new Set(sps.flatMap(SST))],sW=cnt(sps.flatMap(s=>SWK[s]||[]));
  const wk=(o,f)=>Object.keys(o).sort((a,b)=>o[b]-o[a]).map(k=>f(k,o[k])).join('')||'<span class="bcl">nothing</span>';
  const thin=[];if(M.length==3&&new Set(tys).size==1)thin.push(`All three are ${TYP[tys[0]]}.`);Object.entries(tW).forEach(([k,v])=>{if(v>=2)thin.push(`${v} of ${M.length} are weak to ${TYP[k]}.`)});Object.entries(sW).forEach(([k,v])=>{if(v>=2)thin.push(`${v} of ${M.length} are weak to ${k}.`)});
  return `<div class="tma"><div><span class="lb">Strong vs</span>${tStr.map(t=>P(TYP[t],TC(t))).join('')}${sStr.map(s=>P(s,EC[s])).join('')||(tStr.length?'':'<span class="bcl">nothing</span>')}</div>
   <div><span class="lb">Weak to</span>${wk(tW,(k,v)=>P(TYP[k]+(v>1?' ×'+v:''),TC(k)))}${Object.keys(sW).map(k=>P(k+(sW[k]>1?' ×'+sW[k]:''),EC[k])).join('')}</div>
   ${thin.length?`<div class="warn">⚠ ${thin.join(' ')}</div>`:''}${M.length<3?`<div class="bcl">${3-M.length} slot${M.length==2?'':'s'} left.</div>`:''}</div>`}
 function renderT(){const T=teams(),B=get(),byId=Object.fromEntries(B.map(x=>[x.id,x]));
  if(!T.length){$('tmg').innerHTML=`<div class="bkempty">No teams yet. Press <b>+ New team</b>${B.length?'':' after adding Digimon to your bank'}.</div>`;return}
  const opts=B.slice().sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||sti(b.n)-sti(a.n)||a.n.localeCompare(b.n));
  $('tmg').innerHTML=T.map((t,ti)=>{const M=t.m.map(id=>byId[id]).filter(Boolean);
   return `<div class="tmc" data-t="${ti}"><div class="tmh"><input value="${esc(t.n)}" aria-label="Team name" data-tn maxlength="30"><button class="qbtn" type="button" data-ta="rm">Delete</button></div><div class="tms">`+
    [0,1,2].map(i=>{const x=byId[t.m[i]];if(x)return `<div class="tmsl f" style="${tcs(x.n)}"><button class="x" type="button" data-ta="out" data-i="${i}" aria-label="Take ${x.n} out">&times;</button>${mini(x)}</div>`;
     const av=opts.filter(o=>!t.m.includes(o.id));return `<div class="tmsl"><select data-i="${i}" aria-label="Pick slot ${i+1}"><option value="">${av.length?'+ Pick':'Bank is empty'}</option>${av.map(o=>`<option value="${o.id}">${o.fav?'★ ':''}${o.n}${o.lv?' · Lv '+o.lv:''}${o.q!=null?' · Q '+o.q:''}</option>`).join('')}</select></div>`}).join('')+`</div>${anal(M)}</div>`}).join('')}
 $('tmadd').onclick=()=>{const T=teams();if(T.length>=12)return;let k=T.length+1;while(T.some(t=>t.n=='Team '+k))k++;T.push({n:'Team '+k,m:[null,null,null]});saveT();log('tm',`Made Team ${k}`);render()};
 $('tmg').addEventListener('change',e=>{const c=e.target,tc=c.closest('.tmc');if(!tc)return;const t=teams()[+tc.dataset.t];if(!t)return;
  if(c.matches('select')&&c.value){t.m[+c.dataset.i]=c.value;saveT();const x=get().find(z=>z.id===c.value);if(x)log('tm',`${x.n} joined ${t.n}`);render()}
  if(c.matches('[data-tn]')){const n=c.value.trim().slice(0,30)||t.n;if(n!==t.n){log('tm',`Renamed ${t.n} to ${n}`);t.n=n;saveT();render()}}});
 $('tmg').addEventListener('click',e=>{const b=e.target.closest('button[data-ta]');if(!b)return;const ti=+b.closest('.tmc').dataset.t,T=teams(),t=T[ti];if(!t)return;
  if(b.dataset.ta=='out'){t.m[+b.dataset.i]=null;saveT();render()}
  if(b.dataset.ta=='rm'){if(b.dataset.sure){T.splice(ti,1);saveT();log('tm',`Deleted ${t.n}`);render();if(window.toast)toast(`Deleted ${t.n}.`,()=>{teams().splice(Math.min(ti,teams().length),0,t);saveT();render()})}else{b.dataset.sure=1;b.textContent='Tap again'}}});
 /* history */
 const KN={dna:'DNA',add:'Added',rm:'Removed',lv:'Level',evo:'Evolve',tm:'Team',code:'Code'};
 const fmt=t=>{const d=new Date(t);try{return d.toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return d.toISOString().slice(0,16)}};
 function renderH(){const H=hist();$('bkhc').textContent=H.length?`(${H.length})`:'';$('bkhx').hidden=!H.length;
  $('bkhl').innerHTML=H.length?H.slice(0,100).map(h=>`<li><time>${fmt(h.at)}</time><span class="k ${h.k}">${KN[h.k]||h.k}</span><span>${esc(h.t)}</span></li>`).join(''):'<li class="bcl">Nothing yet. Adding, DNA Digivolving, levelling and team changes show up here.</li>'}
 $('bkhx').onclick=()=>{const b=$('bkhx');if(b.dataset.sure){HI=[];st(HK,HI);delete b.dataset.sure;b.textContent='Clear history';renderH()}else{b.dataset.sure=1;b.textContent='Tap again to clear'}};
 ac($('bkn'),STL);
 const msg=m=>{$('bkmsg').textContent=m};
 const doAdd=()=>{const n=canon($('bkn').value);if(!n){msg('Pick a Digimon from the list.');return}add({n,lv:$('bkl').value,ml:$('bkm').value,q:$('bkq').value,dp:$('bkd').value,fr:$('bkfr').checked,mv:ADDMV.slice()});$('bkfr').checked=false;ADDMV=[];chipsAdd();['bkn','bkl','bkm','bkq','bkd'].forEach(i=>$(i).value='');$('bkn').dispatchEvent(new Event('input'));const sg=$('bkn').parentNode.querySelector('.sug');if(sg)sg.style.display='none';msg(`Added ${n}.`);render()};
 $('bkadd').onclick=doAdd;
 ['bkn','bkl','bkm','bkq','bkd'].forEach((id,i,a)=>$(id).addEventListener('keydown',e=>{if(e.key!='Enter')return;e.preventDefault();if(id=='bkn'){const sg=$('bkn').parentNode.querySelector('.sug');const f=sg&&sg.style.display!='none'&&sg.querySelector('div[data-n]');if(f&&!canon($('bkn').value)){$('bkn').value=f.dataset.n;$('bkn').dispatchEvent(new Event('input'))}if(sg)sg.style.display='none'}if(i<a.length-1)$(a[i+1]).focus();else doAdd()}));
 $('bkmvq').addEventListener('keydown',e=>{if(e.key=='Enter'&&!$('bkmvq').value.trim()){e.preventDefault();doAdd()}});
 const enc=o=>'k1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))),dec=c=>{try{c=c.trim();if(!c.startsWith('k1-'))return null;return JSON.parse(decodeURIComponent(escape(atob(c.slice(3)))))}catch(e){return null}};
 $('bkcopy').onclick=()=>{const B=get(),ix=Object.fromEntries(B.map((x,i)=>[x.id,i])),T=teams().map(t=>({n:t.n,m:t.m.map(id=>id in ix?ix[id]:null)}));const c=enc({b:B.map(({n,lv,ml,q,dp,mv,hm,bl,st,sx,sc,use,fav,fr,mlu,dpu})=>({n,lv,ml,q,dp,mv,...((hm||[]).length?{hm}:{}),...(bl>1?{bl}:{}),...(st?{st}:{}),...(st&&sx?{sx:1}:{}),...(st&&sc?{sc:1}:{}),use,fav,...(fr?{fr:1}:{}),...(mlu?{mlu:1}:{}),...(dpu?{dpu:1}:{})})),t:T});const f=()=>{$('bkcode').value=c;$('bkcode').select();msg('Press Ctrl+C to copy the selected code.')};if(navigator.clipboard)navigator.clipboard.writeText(c).then(()=>msg('Bank code copied. Paste it on another device with “Load code”.')).catch(f);else f()};
 // loading a code into a bank that already has Digimon asks first: replace the bank, or add to it (skipping Digimon you already have)
 $('bkload').onclick=()=>{const D=dec($('bkcode').value),L=Array.isArray(D)?D:D&&Array.isArray(D.b)?D.b:null;if(!L){msg('That code didn’t work. Bank codes start with k1-.');return}
  if(!get().length){loadCode(D,L,'a');return}
  let q=$('bkldq');if(!q){q=document.createElement('div');q.id='bkldq';q.className='bkldq';$('bkload').closest('.bct').after(q)}
  q.innerHTML=`<span>This code has <b>${L.length}</b> Digimon and your bank has <b>${get().length}</b>.</span> <button class="qbtn" type="button" data-m="r">Replace my bank</button> <button class="qbtn" type="button" data-m="a">Add to my bank</button> <button class="qbtn" type="button" data-m="x">Cancel</button>`;q.hidden=false;
  q.onclick=e=>{const b=e.target.closest('button[data-m]');if(!b)return;q.hidden=true;if(b.dataset.m!=='x')loadCode(D,L,b.dataset.m)}};
 function loadCode(D,L,mode){hush(3000);let rep=0;if(mode==='r'){snapUndo('code');rep=get().length;get().length=0;teams().length=0;saveT()}
  const ms=a=>JSON.stringify((a||[]).map(MVFIX).sort()),same=(x,e)=>x.n===canon(e.n)&&x.lv===num(e.lv,1,99)&&x.ml===num(e.ml,1,99)&&x.q===num(e.q,0,110)&&(x.dp||0)===(num(e.dp,0,99)||0)&&ms(x.mv)===ms(e.mv)&&ms(x.hm)===ms(e.hm)
  &&(x.bl||1)===(e.bl||1)&&['hp','mp','at','df','sp'].every(k=>x.st?.[k]==null||e.st?.[k]==null||x.st[k]===num(e.st[k],0,9999));
  // Only pre-existing copies can satisfy an Add import. Match each at most once.
 const existing=mode==='a'?get().slice():[];
 let n=0,sk=0;
 const map=L.map(e=>{
   const i=existing.findIndex(x=>same(x,e));
   if(i>=0){sk++;return existing.splice(i,1)[0].id}
   const o=add(e);if(o)n++;return o?o.id:null
 });
  let tn=0;if(D&&Array.isArray(D.t)){const T=teams();D.t.forEach(t=>{if(T.length>=12||!t)return;let nm=String(t.n||'Team').slice(0,30);if(T.some(x=>x.n===nm)){let k=2;while(T.some(x=>x.n===nm+' ('+k+')'))k++;nm=nm+' ('+k+')'}const m=[0,1,2].map(i=>{const j=(t.m||[])[i];return j!=null&&map[j]?map[j]:null});T.push({n:nm,m});tn++});saveT()}
  log('code',`${mode==='r'?'Replaced the bank with':'Loaded'} ${n} Digimon${tn?' and '+tn+' team'+(tn>1?'s':''):''} from a bank code`);$('bkcode').value='';msg(mode==='r'?`Replaced your bank (${rep} Digimon) with ${n} Digimon${tn?' and '+tn+' team'+(tn>1?'s':''):''} from the code.`:`Added ${n} Digimon${tn?' and '+tn+' team'+(tn>1?'s':''):''} from the code.${sk?` ${sk} already in your bank ${sk>1?'were':'was'} skipped.`:''}`);save();render();undoBar()}
 // undo for Clear DigiBank and for Replace (CSV or bank code): the bank and teams as they were, kept until you undo or dismiss it
 const BKU='dw2-bk-undo',undoGet=()=>{try{return JSON.parse(localStorage.getItem(BKU)||'null')}catch(e){return null}};
 function snapUndo(why,label){try{localStorage.setItem(BKU,JSON.stringify({at:Date.now(),why,label:label||'',n:get().length,b:get(),t:teams()}))}catch(e){}}
 function undoBar(){const el=$('bkundo'),u=undoGet();if(!el)return;if(!u){el.hidden=true;el.innerHTML='';return}
  const when=new Date(u.at).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
  el.hidden=false;el.innerHTML=`<span>${u.why==='dna'?`You DNA Digivolved ${esc(u.label)}`:u.why==='clear'?`You cleared your DigiBank (${u.n} Digimon)`:`You replaced your DigiBank (${u.n} Digimon)`} on ${esc(when)}.</span> <button class="qbtn" type="button" data-u="y">Undo</button> <button class="qbtn" type="button" data-u="x">Keep it this way</button>`}
 $('bkundo').addEventListener('click',e=>{const b=e.target.closest('button[data-u]');if(!b)return;const u=undoGet();
  if(b.dataset.u==='y'&&u){hush(3000);get().length=0;(u.b||[]).forEach(x=>get().push(x));teams().length=0;(u.t||[]).forEach(x=>teams().push(x));saveT();log('undo',u.why==='dna'?`Undid the DNA Digivolve of ${u.label}`:`Undid the ${u.why==='clear'?'clear':'replace'}: ${get().length} Digimon are back`);save();render()}
  try{localStorage.removeItem(BKU)}catch(e){}undoBar()});
 // Clear DigiBank, after an "Are you sure?"
 $('bkclr').onclick=()=>{const q=$('bkclrq'),n=get().length,t=teams().length;q.hidden=false;
  if(!n&&!t){q.innerHTML='<span>Your DigiBank is already empty.</span>';return}
  q.innerHTML=`<span><b>Are you sure?</b> This removes all <b>${n}</b> Digimon${t?` and ${t} team${t>1?'s':''}`:''} from your DigiBank. You can undo it right after.</span> <button class="qbtn bkdanger" type="button" data-c="y">Yes, clear my DigiBank</button> <button class="qbtn" type="button" data-c="x">Cancel</button>`;
  q.querySelector('[data-c="x"]').focus()};
 $('bkclrq').addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b)return;const q=$('bkclrq');
  if(b.dataset.c==='y'){const n=get().length;snapUndo('clear');hush(3000);get().length=0;teams().length=0;saveT();log('clear',`Cleared the DigiBank (${n} Digimon)`);save();render();undoBar();q.innerHTML=`<span>Cleared ${n} Digimon. Use <b>Undo</b> at the top of Your Digimon to bring them back.</span>`;$('bkundo').scrollIntoView({block:'center'})}
  else{q.hidden=true;q.innerHTML=''}});
 // move names from a file: the game's spellings, old page spellings, any capitals or spacing
 const MVK=(()=>{let M=null;return t=>{if(!M){M={};const k=x=>String(x).toLowerCase().replace(/[^a-z0-9]/g,'');MVD.forEach(r=>{M[k(r[0])]=r[0]});if(typeof MVREN!=='undefined')for(const o in MVREN)M[k(o)]=MVREN[o]}return M[String(t).toLowerCase().replace(/[^a-z0-9]/g,'')]||null}})();
 // one Digimon from a file -> a bank entry (or null if the name isn't known)
 // a game name can fit two Digimon (M-Tyrannomon = MasterTyrannomon or MetalTyrannomon): the export's Type and Stage pick the right one
 const TYN={vaccine:0,data:1,virus:2},STN2={rookie:0,champion:1,ultimate:2,mega:3};
 const pickSp=(raw,ty,stg)=>{const k=raw.toLowerCase(),c=[...new Set(Object.keys(ST).map(x=>TNAME[x]||x))].filter(n=>n&&(n.toLowerCase()===k||(typeof ALTS==='function'&&ALTS(n).some(a=>a.toLowerCase()===k))));
  if(c.length<2)return canon(raw);const f=c.filter(n=>(ty==null||dgType(KEY(n),n)===ty)&&(stg==null||ST[KEY(n)]===stg));return f.length===1?(canon(f[0])||f[0]):canon(raw)};
 const fromFile=(o,bad,badMv)=>{const raw=(o.name||'').trim();if(!raw)return null;const n=pickSp(raw,o.ty,o.stg);if(!n){bad.push(raw);return null}
  const mv=[];(o.moves||[]).forEach(m=>{m=(m||'').trim();if(!m)return;const k=MVK(m);if(k){if(!mv.includes(k))mv.push(k)}else if(!badMv.includes(m))badMv.push(m)});
  const st=o.st&&Object.values(o.st).some(x=>x!=null)?o.st:null;
  return {n,lv:o.lv,ml:o.ml,q:o.q,dp:o.dp||0,...(o.pa&&o.pa.length?{pa:o.pa}:{}),...(o.ch?{ch:o.ch}:{}),...(mv.length?{mv}:{}),...(st?{st}:{}),...(st&&o.sx?{sx:1}:{}),...(st&&o.sc?{sc:1}:{}),...(o.exp!=null?{fr:o.exp===0&&!(o.dp>0)}:{})}};
 // TXT import: the DW2 Online "Digimon export" file. One block per Digimon, "Key: value" lines, a blank line between them:
 //   Name: Gazimon / Species: Gazimon / Stage: Rookie / Type: Virus / Level: 6 / Max Level: 13 / DP: 0
 //   HP: 69 / 69 / MP: 77 / 77 / Attack: 40 / Defense: 35 / Speed: 27 / Quality: 38 / EXP: 109
 //   Skills: E-Stun Blast (8 MP), Bolt Strike (6 MP)
 // Species is the Digimon (Name is only used if Species is missing). Max HP and MP are kept; Place, Parents, Chips and current HP/MP aren't stored.
 function parseTXT(text){const L=text.replace(/^﻿/,'').split(/\r?\n/),recs=[];let cur=null;
  const int=v=>{const m=String(v).match(/-?\d+/);return m?+m[0]:null},mx=v=>{const m=String(v).match(/\d+\s*\/\s*(\d+)/);return m?+m[1]:int(v)};
  L.forEach(line=>{const m=line.match(/^\s*([A-Za-z][A-Za-z ]*?)\s*:\s*(.*?)\s*$/);if(!m)return;const k=m[1].toLowerCase().replace(/\s+/g,' '),v=m[2];
   if(k==='name'){cur={nm:v,moves:[],st:{}};recs.push(cur);return}
   if(!cur)return;
   switch(k){case 'species':cur.sp=v;break;case 'type':cur.ty=TYN[v.toLowerCase()];break;case 'stage':cur.stg=STN2[v.toLowerCase()];break;
    case 'level':cur.lv=int(v);break;case 'max level':cur.ml=int(v);break;case 'dp':cur.dp=int(v);break;case 'quality':cur.q=int(v);break;case 'exp':cur.exp=int(v);break;
    case 'hp':cur.st.hp=mx(v);break;case 'mp':cur.st.mp=mx(v);break;case 'attack':cur.st.at=int(v);break;case 'defense':cur.st.df=int(v);break;case 'speed':cur.st.sp=int(v);break;
    case 'parents':cur.pa=v&&v!=='-'?v.split(',').map(x=>x.trim()).filter(Boolean):[];break;case 'chips':{const m=v.match(/(\d+)\s*\/\s*(\d+)/);cur.ch=m?{c:+m[1],m:+m[2]}:(int(v)!=null?{c:int(v),m:null}:null);break}
    case 'skills':cur.moves=v&&v!=='-'?v.split(/,(?![^()]*\))/).map(x=>x.replace(/\(\s*\d+\s*MP\s*\)/i,'').trim()).filter(Boolean):[];break}});
  if(!recs.length)return {err:'No Digimon found. It should be DW2 Online&rsquo;s Digimon export, with lines like &ldquo;Name: Agumon&rdquo; and &ldquo;Level: 5&rdquo;.'};
  const ok=[],bad=[],badMv=[];recs.forEach(o=>{const e=fromFile({name:o.sp||o.nm,ty:o.ty,stg:o.stg,lv:o.lv,ml:o.ml,q:o.q,dp:o.dp,exp:o.exp,st:o.st,moves:o.moves,pa:o.pa,ch:o.ch},bad,badMv);if(e)ok.push(e)});return {ok,bad,badMv}}
 const parseFile=text=>parseTXT(text);
 let CSVP=null;
 $('bkcsvb').onclick=()=>$('bkcsvf').click();
 $('bkcsvf').onchange=()=>{const f=$('bkcsvf').files[0];if(!f)return;$('bkcsvn').textContent=f.name;const rd=new FileReader();
  rd.onload=()=>{$('bkcsvf').value='';impText(String(rd.result||''),f.name)};
  rd.readAsText(f)};
 // read a roster (from a file or pasted) and show the preview with Add / Replace / Cancel
 function impText(text,src){const P=parseFile(text),q=$('bkcsvq');q.hidden=false;const f={name:src};
   if(P.err){CSVP=null;q.innerHTML=`<span>${P.err}</span>`;return}CSVP=P;const n=P.ok.length,have=get().length;
   const badT=P.bad.length?` <span>${P.bad.length} name${P.bad.length>1?'s weren&rsquo;t':' wasn&rsquo;t'} recognised and will be skipped: ${P.bad.map(esc).join(', ')}.</span>`:'';
   const nm=P.ok.reduce((s,e)=>s+((e.mv||[]).length),0),badM=P.badMv&&P.badMv.length?` <span>${P.badMv.length} move name${P.badMv.length>1?'s weren&rsquo;t':' wasn&rsquo;t'} recognised and will be left off: ${P.badMv.map(esc).join(', ')}.</span>`:'';
   if(!n){q.innerHTML=`<span>None of those Digimon could be read.</span>${badT}`;return}
   q.innerHTML=`<span>Found <b>${n}</b> Digimon${nm?` and <b>${nm}</b> known moves`:''} in ${esc(f.name)}.${have?` Your bank has <b>${have}</b>.`:''}</span>${badT}${badM} `+(have?`<button class="qbtn" type="button" data-i="u" title="Match these to the Digimon already in your bank and update them, keeping your saved chains, favourites and teams">Update my bank</button> <button class="qbtn" type="button" data-i="a">Add to my bank</button> <button class="qbtn" type="button" data-i="r">Replace my bank</button>`:`<button class="qbtn" type="button" data-i="a">Add ${n} Digimon</button>`)+` <button class="qbtn" type="button" data-i="x">Cancel</button>`}
 // Update: each imported Digimon is matched to one already in the bank (same Quality, same parents when both are known,
 // same species or a form it digivolves into, same level or higher) and updated in place, so its ID stays the same
 let RMX=null,REV=null;
 const leftH=R=>{const left=R.B0.filter(x=>!R.used.has(x.id)&&get().some(z=>z.id===x.id));RMX=left.map(x=>x.id);if(!left.length)return '';
  return ` <span>${left.length} Digimon in your bank ${left.length>1?'weren&rsquo;t':'wasn&rsquo;t'} in the import (sold, released, or used in a DNA Digivolve?): ${left.slice(0,12).map(x=>`${esc(x.n)}${x.lv?' Lv '+x.lv:''}`).join(', ')}${left.length>12?'&hellip;':''}.</span> <button class="qbtn" type="button" data-i="rmx">Remove ${left.length>1?'them':'it'}</button> <button class="qbtn" type="button" data-i="x">Keep ${left.length>1?'them':'it'}</button>`};
 const evoReach=(a,b)=>{const ka=KEY(a),kb=KEY(b);if(ka===kb)return 0;let fr=[a],seen=new Set([ka]);for(let d=1;d<=3&&fr.length;d++){const nx=[];fr.forEach(n=>{const k=Object.keys(DE).find(x=>KEY(x)===KEY(n));(k?DE[k]:[]).forEach(c=>{const kc=KEY(c[0]);if(!seen.has(kc)){seen.add(kc);nx.push(c[0])}})});if(nx.some(n=>KEY(n)===kb))return d;fr=nx}return -1};
 // matching runs in passes, strictest first, so a loose hand-added entry can't grab the wrong Digimon:
 //  1 same species + same Quality, 2 same species with no Quality typed, 3 a form it has digivolved into, only when its Quality or parents confirm it.
 //  Near matches (same species, Quality a few points off or a slightly lower level) aren't applied: they're listed for you to tick.
 const pk=a=>(a||[]).map(KEY).sort().join('|'),paOK=(x,e)=>!(x.pa&&x.pa.length&&e.pa&&e.pa.length&&pk(x.pa)!==pk(e.pa)),lvOK=(x,e)=>x.lv==null||e.lv==null||e.lv>=x.lv;
 function applyUp(x,e){upd(x.id,{n:e.n,lv:e.lv,ml:e.ml,q:e.q,dp:e.dp||0,mv:(e.mv||[]).map(MVFIX),...(e.st?{st:e.st}:{}),ok:1});
  const o=get().find(z=>z.id===x.id);if(o){if(e.pa&&e.pa.length)o.pa=e.pa.map(v=>canon(String(v))||String(v));if(e.ch)o.ch={c:num(e.ch.c,0,999),m:num(e.ch.m,0,999)};o.fr=!!e.fr&&!(o.dp>0)}}
 function updateFrom(L){const B0=get().slice(),used=new Set(),done=new Set();let up=0,ad=0;
  const pass=ok=>L.forEach((e,i)=>{if(done.has(i))return;let best=null,bs=1e9;B0.forEach(x=>{if(used.has(x.id)||!paOK(x,e)||!lvOK(x,e))return;const sc=ok(x,e);if(sc==null)return;if(sc<bs){bs=sc;best=x}});
   if(best){used.add(best.id);done.add(i);applyUp(best,e);up++}});
  const same=(x,e)=>KEY(x.n)===KEY(e.n),dl=(x,e)=>Math.abs((e.lv||0)-(x.lv||0))+((x.dp||0)===(e.dp||0)?0:20);
  pass((x,e)=>same(x,e)&&x.q!=null&&x.q===e.q?dl(x,e):null);
  pass((x,e)=>same(x,e)&&x.q==null?dl(x,e):null);
  pass((x,e)=>{if(same(x,e))return null;const conf=(x.q!=null&&x.q===e.q)||(x.pa&&x.pa.length&&e.pa&&e.pa.length&&pk(x.pa)===pk(e.pa));if(!conf)return null;const d=evoReach(x.n,e.n);return d>0?d*100+dl(x,e):null});
  // near matches to review
  const rev=[];L.forEach((e,i)=>{if(done.has(i))return;let best=null,bs=1e9;B0.forEach(x=>{if(used.has(x.id)||!same(x,e)||!paOK(x,e))return;const dq=x.q!=null&&e.q!=null?Math.abs(x.q-e.q):0,dv=x.lv!=null&&e.lv!=null?x.lv-e.lv:0;if(dq>5||dv>3)return;const sc=dq+Math.max(0,dv)*2;if(sc<bs){bs=sc;best=x}});
   if(best){used.add(best.id);done.add(i);rev.push({x:best,e})}});
  L.forEach((e,i)=>{if(!done.has(i)&&add(e))ad++});
  return {up,ad,rev,B0,used}}
 // paste box: the roster text copied in game
 $('bkpgo').onclick=()=>{const t=$('bkpt').value;if(!t.trim()){$('bkpt').focus();return}$('bkcsvn').textContent='';impText(t,'the pasted text');$('bkpt').value=''};
 {const cb=$('bkpcb');if(!(navigator.clipboard&&navigator.clipboard.readText))cb.hidden=true;else cb.onclick=async()=>{try{const t=await navigator.clipboard.readText();if(!t.trim()){$('bkpm').textContent='Your clipboard is empty. Copy your roster in game first.';return}$('bkpm').textContent='';$('bkpt').value=t;$('bkpgo').click()}catch(e){$('bkpm').textContent='The browser didn\u2019t allow reading the clipboard. Paste into the box instead (Ctrl+V, or long-press and Paste).';}}}
 $('bkcsvq').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;const q=$('bkcsvq'),P=CSVP;CSVP=null;
  if(b.dataset.i==='rmx'){const ids=RMX||[];RMX=null;if(!ids.length)return;snapUndo('csv');hush(3000);batch(()=>ids.forEach(id=>del(id)));log('csv',`Removed ${ids.length} Digimon that weren't in the import`);save();render();undoBar();q.innerHTML=`<span>Removed ${ids.length} Digimon. You can undo it at the top of Your Digimon.</span>`;return}
  if(b.dataset.i==='rva'){const R=REV;REV=null;if(!R)return;hush(3000);let up=0,ad=0;BATCH++;try{R.rev.forEach((r,k)=>{const c=q.querySelector(`input[data-r="${k}"]`);if(c&&c.checked){applyUp(r.x,r.e);up++}else{R.used.delete(r.x.id);if(add(r.e))ad++}})}finally{BATCH--}
   log('csv',`Import review: ${up} matched, ${ad} added`);save();render();undoBar();q.innerHTML=`<span>Matched <b>${up}</b>${ad?` and added <b>${ad}</b> new`:''}.</span>`+leftH(R);return}
  if(b.dataset.i==='x'||!P){q.hidden=true;q.innerHTML='';$('bkcsvn').textContent='';return}
  if(b.dataset.i==='u'){hush(3000);snapUndo('csv');const R=batch(()=>updateFrom(P.ok));log('csv',`Updated the bank from an import: ${R.up} updated, ${R.ad} added`);save();render();undoBar();$('bkcsvn').textContent='';
   const head=`<span>Updated <b>${R.up}</b> Digimon${R.ad?` and added <b>${R.ad}</b> new`:''}. Your saved chains, favourites and teams still point at the same Digimon.${P.bad.length?` Skipped ${P.bad.length} unrecognised name${P.bad.length>1?'s':''}.`:''}</span>`;
   if(R.rev.length){REV=R;const f=x=>`${esc(x.n)} Q${x.q??'?'} Lv${x.lv??'?'}`;
    q.innerHTML=head+` <div class="bkrev"><b>Are these the same Digimon?</b> They&rsquo;re close but not exact (a typo in your bank?). Ticked ones are updated with the game&rsquo;s numbers; unticked ones are added as new.`+R.rev.map((r,k)=>`<label class="bkrvr"><input type="checkbox" data-r="${k}" checked> ${f(r.x)} <small>(your bank)</small> &rarr; ${f(r.e)} <small>(game)</small></label>`).join('')+`<button class="qbtn" type="button" data-i="rva">Apply</button></div>`;return}
   q.innerHTML=head+leftH(R);return}
  const mode=b.dataset.i;hush(3000);let rep=0;if(mode==='r'){snapUndo('csv');rep=get().length;get().length=0;teams().length=0;saveT()}
  // adding: skip ones already in the bank with exactly the same details
  const same=(x,e)=>x.n===e.n&&x.lv===num(e.lv,1,99)&&x.ml===num(e.ml,1,99)&&x.q===num(e.q,0,110)&&(x.dp||0)===(e.dp||0)&&JSON.stringify(x.st||null)===JSON.stringify(e.st?{hp:num(e.st.hp,0,9999),mp:num(e.st.mp,0,9999),at:num(e.st.at,0,9999),df:num(e.st.df,0,9999),sp:num(e.st.sp,0,9999)}:null)&&(x.mv||[]).slice().sort().join('|')===(e.mv||[]).slice().sort().join('|');
  let n=0,sk=0;const used=new Set(),before=get().slice();batch(()=>P.ok.forEach(e=>{if(mode==='a'){const x=before.find(x=>!used.has(x.id)&&same(x,e));if(x){used.add(x.id);sk++;return}}if(add(e))n++}));
  log('csv',mode==='r'?`Replaced the bank with ${n} Digimon from a file`:`Added ${n} Digimon from a file`);save();render();undoBar();
  q.innerHTML=`<span>${mode==='r'?`Replaced your bank (${rep} Digimon) with <b>${n}</b> Digimon. You can undo it at the top of Your Digimon.`:`Added <b>${n}</b> Digimon.${sk?` ${sk} already in your bank ${sk>1?'were':'was'} skipped.`:''}`}${P.bad.length?` Skipped ${P.bad.length} unrecognised name${P.bad.length>1?'s':''}.`:''}</span>`;$('bkcsvn').textContent=''});
 // DNA Digivolve two bank Digimon: the result's name, stage, starting Level, Max level, Quality, DP, stats and moves, by the same rules as DNA Stats
 const STG=n=>ST[KEY(n)];
 // a bank Digimon picker that looks like the site's other dropdowns: picture, type-coloured name, small details
 function picker(el,ph){el.classList.add('bkpk');el.innerHTML=`<button type="button" class="bkpb" id="${el.id}b" aria-haspopup="listbox" aria-expanded="false"><span class="bkpv"></span><span class="bkpc" aria-hidden="true">&#9662;</span></button><div class="sug bkps" role="listbox"></div>`;
  el.value='';el._items=[];const b=el.querySelector('.bkpb'),L=el.querySelector('.bkps');
  const row=o=>{const p=PIC[KEY(o.n)],t=tyi(o.n);return `${p?`<img class="sgi" src="${p}" alt="">`:'<span class="sgi"></span>'}<span class="${t!=null?'t'+t:''}">${t!=null?IC[t]:''}${esc(o.n)}</span> <small>${o.meta}</small>`};
  const close=()=>{L.style.display='none';b.setAttribute('aria-expanded','false')};
  const open=()=>{if(b.disabled)return;L.innerHTML=el._items.map(o=>`<div role="option" tabindex="-1" data-id="${o.id}"${o.id===el.value?' aria-selected="true" class="on"':''}>${row(o)}</div>`).join('');L.style.display='block';b.setAttribute('aria-expanded','true');const c=L.querySelector('.on')||L.querySelector('[role=option]');if(c){c.focus();c.scrollIntoView({block:'nearest'})}};
  b.onclick=()=>L.style.display==='block'?close():open();
  b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
  L.addEventListener('click',e=>{const d=e.target.closest('[data-id]');if(!d)return;el.set(d.dataset.id,true);close();b.focus()});
  L.addEventListener('keydown',e=>{const o=[...L.querySelectorAll('[role=option]')],i=o.indexOf(document.activeElement);
   if(e.key==='ArrowDown'){e.preventDefault();(o[i+1]||o[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(o[i-1]||o[o.length-1]).focus()}
   else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(document.activeElement.dataset.id)document.activeElement.click()}else if(e.key==='Escape'||e.key==='Tab'){close();if(e.key==='Escape')b.focus()}});
  document.addEventListener('click',e=>{if(!el.contains(e.target))close()});
  el.set=(id,fire)=>{el.value=id||'';const o=el._items.find(x=>x.id===el.value);el.querySelector('.bkpv').innerHTML=o?row(o):`<span class="bkph">${el._ph}</span>`;if(fire)el.dispatchEvent(new Event('change'))};
  el.setItems=(items,empty)=>{el._items=items;b.disabled=!items.length;el._ph=items.length?ph:empty;if(!items.some(x=>x.id===el.value))el.value='';el.set(el.value,false)};
  el.setItems([],ph)}
 function fillDNA(){const A=$('bkdA'),B=$('bkdB');if(!A||!B)return;if(!A.set){picker(A,'Pick a Digimon');picker(B,'Pick a Digimon')}
  const L=get().filter(x=>STG(x.n)>=1).slice().sort((a,b)=>a.n.localeCompare(b.n)||(b.lv||0)-(a.lv||0)).map(x=>({id:x.id,n:x.n,meta:`Lv ${x.lv??'?'} · Q ${x.q??'?'} · DP ${x.dp||0}`}));
  A.setItems(L,'No Champions or higher in your DigiBank yet');B.setItems(L,'No Champions or higher in your DigiBank yet')}
 subs.push(fillDNA);fillDNA();
 // DNA Stats: pick a parent from the DigiBank to fill in its name, Level, Quality and stats
 function fillQX(){['a','b'].forEach(x=>{const el=$('qxbk'+x);if(!el)return;if(!el.set)picker(el,'Pick one of your Digimon');
  const L=get().filter(o=>STG(o.n)>=1).slice().sort((a,b)=>a.n.localeCompare(b.n)||(b.lv||0)-(a.lv||0)).map(o=>({id:o.id,n:o.n,meta:`Lv ${o.lv??'?'} · Q ${o.q??'?'} · DP ${o.dp||0}${o.st?'':' · no stats'}`}));
  el.setItems(L,'Your DigiBank has no Champions or higher yet')})}
 subs.push(fillQX);fillQX();
 ['a','b'].forEach(x=>{const el=$('qxbk'+x);if(!el)return;el.addEventListener('change',()=>{const o=get().find(z=>z.id===el.value);if(!o)return;
  const put=(id,v)=>{const f=$(id);if(!f)return;f.value=v==null?'':String(v);f.dispatchEvent(new Event('input',{bubbles:true}));f.dispatchEvent(new Event('change',{bubbles:true}))};
  put('qxn'+x,o.n);put('qxl'+x,o.lv);put('qxq'+x,o.q);put('qxd'+x,o.dp);['hp','mp','at','df','sp'].forEach((k,i)=>put('qxp'+x+i,o.st?o.st[k]:''));
  document.querySelectorAll('.sug').forEach(s=>s.style.display='none')})});
 // Jogress (2.4.0): higher of each stat +30 HP/MP, higher DP, better Quality, moves of both (12 known, the rest waiting), level of the parent
 // with the higher stat total, that parent's Max level + the other one's Level / 5. Her own move is queued (datamine 2027-01-02).
 function jogR(n,A,B){const SK=['hp','mp','at','df','sp'],full=x=>x.st&&!x.sx&&SK.every(k=>x.st[k]!=null),F=full(A)&&full(B),sum=x=>SK.reduce((s,k)=>s+x.st[k],0);
  const ma=F&&sum(A)!==sum(B)?(sum(A)>sum(B)?A:B):A.lv===B.lv&&A.ml===B.ml?A:null,ot=ma===A?B:A,lv=ma?ma.lv:A.lv===B.lv?A.lv:null,ml=ma&&ma.ml!=null?Math.min(99,ma.ml+Math.floor(ot.lv/5)):null,q=A.q==null||B.q==null?null:Math.max(A.q,B.q),dp=Math.max(A.dp||0,B.dp||0);
  const st=F?Object.fromEntries(SK.map((k,i)=>[k,Math.min(i<2?1200:2000,Math.max(A.st[k],B.st[k])+(i<2?30:0))])):null;
  const kn=[...new Set([...(A.mv||[]),...(B.mv||[])])].filter(m=>!NOPASS.has(m)),mv=kn.slice(0,MVMAX),hm=[...new Set([...kn.slice(MVMAX),...hmShow(A),...hmShow(B)])].filter(m=>!mv.includes(m)&&!NOPASS.has(m)).concat('Chaos Degradation');
  return {jog:1,n,stg:3,lv,ml,q,dp,st,mv,hm,first:null,tie:null,lost:[],hasL:true}}
 window.jogRes=jogR;
 function dnaOf(A,B){const sA=STG(A.n),sB=STG(B.n);if(!(sA>=1&&sB>=1))return {err:'Rookies can&rsquo;t be DNA Digivolved. Pick two Champions or higher.'};
  const ra=ALL.find(d=>KEY(d.n)===KEY(A.n)),rb=ALL.find(d=>KEY(d.n)===KEY(B.n));if(!ra||!rb)return {err:'One of these Digimon isn&rsquo;t in the DNA table.'};
  const J=jogOf(ra.n,rb.n);if(J&&(A.lv==null||B.lv==null))return {err:`Add both parents&rsquo; Levels first: with both at Lv ${JOG[J].lv}+ they make ${J}.`};if(J&&A.lv>=JOG[J].lv&&B.lv>=JOG[J].lv)return jogR(J,A,B);
  const r=combine(ra,rb,Math.max(A.dp||0,B.dp||0)+1),n=canon(String(r.nm))||String(r.nm),rs=r.same||r.swap?r.lv:Math.min(sA,sB)===1?0:(sA===3&&sB===3)?2:1,stg=STG(n)!=null?STG(n):rs,lv=[1,11,21,31][stg]||1;
  const la=A.lv,lb=B.lv,hasL=la!=null&&lb!=null,hi=hasL?Math.max(la,lb):null,lo=hasL?Math.min(la,lb):null,ml=hasL?Math.min(99,hi+Math.floor(lo/5)):null;
  // Chaos: DNA passes on the Quality without the Chaos 10, and the child is Chaos (+10) when either parent is
  const cA=isChaos(A.n,A.q),cB=isChaos(B.n,B.q),qa=A.q==null?null:Math.max(0,A.q-(cA?10:0)),qb=B.q==null?null:Math.max(0,B.q-(cB?10:0)),
   q0=!hasL?null:la>lb?qa:lb>la?qb:(qa==null?qb:qb==null?qa:Math.max(qa,qb)),q=q0==null?null:q0+(cA||cB?10:0),dp=Math.min(99,Math.max(A.dp||0,B.dp||0)+1);
  const full=x=>x.st&&['hp','mp','at','df','sp'].every(k=>x.st[k]!=null);let st=null;
  // the game's builder (picked by the child's stage); stats marked out of date aren't used
  if(full(A)&&full(B)&&!A.sx&&!B.sx&&window.dnaStart)st=dnaStart(A.st,B.st,stg);
  const sp=dnaMoves(n,lv,A.mv,B.mv),lost=[...new Set([...hmShow(A),...hmShow(B)])].filter(m=>!sp.mv.includes(m)&&!sp.hm.includes(m));
  return {n,stg,lv,ml,q,dp,st,mv:sp.mv,hm:sp.hm,first:sp.first,tie:sp.tie,lost,hasL,hi,lo,la,lb}}
 let DNAR=null;
 $('bkdgo').onclick=()=>{const o=$('bkdres'),ia=$('bkdA').value,ib=$('bkdB').value;DNAR=null;
  if(!ia||!ib){o.innerHTML='<div class="bcl">Pick both parents first.</div>';return}if(ia===ib){o.innerHTML='<div class="bcl">Pick two different Digimon.</div>';return}
  const A=get().find(x=>x.id===ia),B=get().find(x=>x.id===ib),big=[A,B].find(x=>(x.mv||[]).length>MVMAX),R=big?{err:`Your ${esc(big.n)} has ${big.mv.length} known moves listed, but a Digimon knows at most ${MVMAX}. Edit it and remove the ones it doesn&rsquo;t know in the game first.`}:dnaOf(A,B);if(R.err){o.innerHTML=`<div class="bcl">${R.err}</div>`;return}DNAR={ia,ib,R};
  const SN=['Rookie','Champion','Ultimate','Mega'],stx=R.st?`<div class="bkss"><span>HP ${R.st.hp}</span><span>MP ${R.st.mp}</span><span>Atk ${R.st.at}</span><span>Def ${R.st.df}</span><span>Spd ${R.st.sp}</span></div>`:'<div class="bcl">Add HP, MP, Attack, Defense and Speed to both parents (Edit on their cards) to get its starting stats.</div>';
  o.innerHTML=`<div class="bkdnar"><div class="bkdnah"><b>${esc(R.n)}</b><span class="sg">${SN[R.stg]||''}</span></div>`+
   `<div class="bkst"><span>Lv ${R.lv??'?'}</span><span>Max ${R.ml??'?'}</span><span>${R.q!=null?qBars(R.q):''}Q ${R.q??'?'}</span><span>DP ${R.dp}</span></div>${stx}`+
   `${R.mv.length?`<div class="bcl">Starts with: ${R.mv.map(m=>esc(m)+(m===R.first?' <small>(the parents&rsquo; strongest move at its stage)</small>':'')).join(', ')}</div>`:''}${R.tie?`<div class="bkmpk"><label><span class="bcl">${R.tie.map(esc).join(' and ')} are equally strong. The game takes the one that comes first: first parent&rsquo;s move 1, second parent&rsquo;s move 1, first parent&rsquo;s move 2, and so on.</span><select id="bkdtie" aria-label="Which move did it start with?"><option value="">Which one did it start with?</option>${R.tie.map(m=>`<option value="${esc(m)}">${MVNAT(R.n).includes(m)?'Only its own move':esc(m)}</option>`).join('')}</select></label></div>`:''}${R.hm.length?`<div class="bcl">To learn: ${[...new Set(R.hm)].map(m=>`${esc(m)} ${hmN(R,m)} (${mvWhen(R.n,m,R.lv)})`).join(', ')}. It learns these as it levels up, once it&rsquo;s at the move&rsquo;s stage.</div>`:''}${R.lost.length?`<div class="bcl">Lost: ${R.lost.map(esc).join(', ')} (moves a parent hadn&rsquo;t learned yet)</div>`:''}`+
   `<div class="bcl">${R.jog?`<b>Jogress.</b> The main parent is the one with the higher stat total. ${R.lv==null||R.ml==null?'Add current stats and a Max level to both parents to get her Level and Max level. ':'Her Level is the main parent&rsquo;s, and her Max level is the main parent&rsquo;s + the other one&rsquo;s Level &divide; 5. '}Chaos Degradation is on her waiting list. When she gets X-Aura isn&rsquo;t confirmed, so add it on her card once she knows it.${R.hm.length>1&&R.mv.length>=MVMAX?' Which 12 moves she starts with can differ, so check them in the game.':''}`:R.hasL?`Max level = ${R.hi} + (${R.lo} &divide; 5 = ${Math.floor(R.lo/5)}) = ${R.ml}. Quality comes from the ${R.la===R.lb?'better of the two (both are the same level)':'higher-level parent'}. DP = the higher parent&rsquo;s DP + 1. It starts at Level ${R.lv} as ${R.stg===2?'an':'a'} ${SN[R.stg]}.`:'Add both parents&rsquo; Levels to get its Max level and Quality.'}</div>`+
   `<div class="bct"><button class="qbtn" type="button" data-d="add">Add ${esc(R.n)} to my DigiBank</button><button class="qbtn" type="button" data-d="x">Cancel</button></div><div class="bcl">Adding it removes ${esc(A.n)} and ${esc(B.n)} from your DigiBank, like in the game. You can undo it.</div></div>`};
 $('bkdres').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const o=$('bkdres');
  if(b.dataset.d==='x'||!DNAR){DNAR=null;o.innerHTML='';return}
  if(DNAR.R.tie){const e=$('bkdtie');if(!e||!e.value){if(e)e.focus();if(window.toast)toast('Choose which move it started with first.');return}const a0=get().find(x=>x.id===DNAR.ia),b0=get().find(x=>x.id===DNAR.ib);if(a0&&b0)Object.assign(DNAR.R,dnaMoves(DNAR.R.n,DNAR.R.lv,a0.mv,b0.mv,e.value))}
  const {ia,ib,R}=DNAR,A=get().find(x=>x.id===ia),B=get().find(x=>x.id===ib);DNAR=null;if(!A||!B){o.innerHTML='<div class="bcl">One of the parents is no longer in your DigiBank.</div>';return}
  const label=`${A.n} + ${B.n} into ${R.n}`;snapUndo('dna',label);hush(3000);del(ia);del(ib);
  const x=add({n:R.n,lv:R.lv,ml:R.ml,q:R.q,dp:R.dp,mv:R.mv,hm:R.hm,bl:R.lv,...(R.jog&&R.ml==null?{mlu:1}:{}),pa:[A.n,B.n],...(R.st?{st:R.st,sc:1}:{})});log('dna',`DNA Digivolved ${label}`,x&&x.id);save();render();undoBar();fillDNA();
  o.innerHTML=`<div class="bcl">Added <b>${esc(R.n)}</b> (Lv ${R.lv??'?'}, Max ${R.ml??'?'}, DP ${R.dp}). ${esc(A.n)} and ${esc(B.n)} were removed. Use <b>Undo</b> at the top of Your Digimon to put them back.</div>`});
 undoBar();
 window.DWB={get,add,upd,del,render,on:f=>subs.push(f),log,hush};
})();
/* ---- DNA Chain ---- */
(()=>{
 const ALLK={};ALL.forEach(d=>{ALLK[KEY(d.n)]=d});window.__bcALLK=ALLK;
 const DISP=k=>NICE(TNAME[k]||CNAME[k]||k),ML=99,EVL=[11,21,31],SKL=[0,12,22,32];
 // a newly caught Digimon's usual Max level by stage: Rookie, Champion, Ultimate, Mega. The calc raises it with DNA (higher Max + lower Max / 5) as the chain needs.
 // Max level of a fresh catch at the lowest level of its stage (in-game data: Rookie Lv 1, Champion Lv 11, Ultimate Lv 21, Mega Lv 31)
 const CMX=[13,19,27,33];
 // a fresh catch's stats by stage and level, the same for every species (in-game data): [level, Max level, HP, MP, Attack, Defense, Speed]
 // every level a stage can be caught at (Rookie 1-20, Champion 11-30, Ultimate 21-99, Mega 31-99), checked against the game's code; Max level is the lowest a
 // catch can get at that level. Ultimates and Megas caught above Lv 38 get weaker stats (Lv 50 86 %, Lv 60 75 %, Lv 99 56 %); this table already has that
 const rowL0=(st,lv)=>(CATCHT[st]||[]).find(r=>r[0]===lv),mlAt0=(st,lv)=>{const r=rowL0(st,lv);return r?r[1]:CMX[st]},
  // a catch at Lv 28 or higher gets Max level +2, +3 or +4 at random; routes plan with the lowest
  mlT=(st,lv)=>{const m=mlAt0(st,lv);return lv>=28&&m<99?`${m}&ndash;${Math.min(99,m+2)}`:String(m)};
 const CATCHT=[[[1,13,26,25,24,24,13],[2,13,34,30,33,32,20],[3,14,40,38,40,40,27],[4,14,49,44,50,52,31],[5,14,68,61,50,52,42],[6,17,77,70,50,52,43],[7,17,86,80,51,52,45],[8,18,95,90,52,53,46],[9,18,104,99,53,54,48],[10,19,113,109,54,55,49],[11,19,122,119,55,56,51],[12,20,131,128,56,57,52],[13,20,140,138,57,58,54],[14,21,149,148,58,59,55],[15,21,159,158,59,60,57],[16,22,160,159,59,60,57],[17,22,161,160,59,60,57],[18,26,161,161,60,60,57],[19,26,162,161,60,60,57],[20,27,163,162,60,60,57]],[[11,19,96,96,59,60,47],[12,20,111,112,59,60,47],[13,20,135,135,59,60,53],[14,21,159,159,63,63,59],[15,21,183,182,68,68,65],[16,22,184,183,68,68,65],[17,22,185,184,68,68,65],[18,26,186,185,69,68,65],[19,26,187,186,69,68,65],[20,27,187,187,69,68,65],[21,27,187,187,69,68,65],[22,28,187,187,69,68,65],[23,28,187,187,69,68,65],[24,29,192,193,74,74,65],[25,29,201,202,78,79,65],[26,30,211,212,83,85,65],[27,30,213,213,85,85,65],[28,30,216,214,86,85,65],[29,31,218,215,88,85,65],[30,32,220,216,90,85,65]],[[21,27,216,215,80,79,75],[22,28,216,215,80,79,75],[23,28,216,215,80,79,75],[24,29,221,221,85,85,75],[25,29,232,233,90,91,75],[26,30,242,244,95,97,75],[27,30,245,245,97,97,75],[28,30,248,246,99,97,75],[29,31,251,248,101,97,75],[30,32,254,249,103,97,75],[31,33,254,249,103,97,75],[32,34,254,249,103,97,75],[33,35,254,249,107,104,75],[34,36,254,250,115,114,75],[35,37,264,261,123,124,75],[36,38,270,267,127,128,75],[37,39,277,273,131,132,75],[38,40,283,279,135,137,75],[39,41,286,282,137,139,74],[40,42,290,285,140,142,73],[41,43,292,288,142,144,72],[42,44,296,290,144,146,72],[43,45,296,290,145,147,72],[44,46,299,292,147,149,72],[45,47,301,295,149,151,72],[46,48,304,297,151,154,72],[47,49,306,300,154,156,72],[48,50,305,299,154,156,72],[49,51,307,301,156,158,72],[50,52,309,302,158,159,72],[51,53,311,304,159,161,72],[52,54,313,305,161,162,71],[53,55,311,303,160,162,70],[54,56,312,304,162,163,70],[55,57,313,305,163,165,70],[56,58,315,306,164,166,70],[57,59,315,307,165,167,70],[58,60,313,304,164,166,69],[59,61,317,308,167,169,69],[60,62,318,309,168,170,69],[61,63,323,314,171,173,70],[62,64,324,314,172,173,70],[63,65,328,318,175,177,71],[64,66,328,319,175,178,70],[65,67,333,323,178,181,71],[66,68,333,323,179,181,71],[67,69,338,327,182,184,72],[68,70,337,327,182,184,71],[69,71,342,331,185,187,72],[70,72,342,331,185,187,72],[71,73,346,335,188,190,72],[72,74,346,334,188,191,72],[73,75,350,339,191,193,73],[74,76,350,338,191,193,72],[75,77,354,342,194,196,73],[76,78,353,341,194,196,73],[77,79,357,345,196,198,73],[78,80,356,344,196,198,73],[79,81,361,348,199,201,73],[80,82,359,347,198,201,73],[81,83,364,351,201,204,74],[82,84,362,349,200,203,72],[83,85,366,353,203,206,73],[84,86,364,351,202,205,73],[85,87,369,355,205,207,73],[86,88,367,354,205,207,73],[87,89,370,357,207,209,73],[88,90,369,355,206,208,73],[89,91,372,359,209,211,73],[90,92,370,357,208,210,73],[91,93,374,360,210,213,73],[92,94,372,358,209,211,73],[93,95,375,361,211,214,73],[94,96,372,359,210,212,73],[95,97,377,362,212,215,73],[96,98,373,359,211,213,72],[97,99,377,363,213,216,73],[98,99,374,360,212,215,72],[99,99,378,364,215,217,73]],[[31,33,292,286,119,112,87],[32,34,292,286,119,112,87],[33,35,292,286,123,120,87],[34,36,292,287,132,132,87],[35,37,303,300,141,143,87],[36,38,311,307,146,148,87],[37,39,318,314,150,152,87],[38,40,325,321,155,157,87],[39,41,329,324,158,160,86],[40,42,333,328,160,163,85],[41,43,337,331,163,165,84],[42,44,340,335,167,168,83],[43,45,341,334,168,170,82],[44,46,344,337,170,172,82],[45,47,346,340,172,174,83],[46,48,350,343,175,177,83],[47,49,352,345,177,180,83],[48,50,352,344,177,179,82],[49,51,354,346,180,181,82],[50,52,356,348,181,184,82],[51,53,358,350,183,186,82],[52,54,360,351,185,187,82],[53,55,358,348,184,186,81],[54,56,359,349,186,188,81],[55,57,360,351,188,190,81],[56,58,362,352,188,191,81],[57,59,363,353,190,192,81],[58,60,360,349,189,191,79],[59,61,365,354,193,195,80],[60,62,366,355,193,195,80],[61,63,372,360,197,199,81],[62,64,372,361,198,200,80],[63,65,378,366,201,203,82],[64,66,378,366,202,204,81],[65,67,383,371,205,208,82],[66,68,383,371,205,208,82],[67,69,388,376,209,211,82],[68,70,389,376,210,212,82],[69,71,394,381,213,215,83],[70,72,393,380,213,216,82],[71,73,399,385,217,219,83],[72,74,398,385,217,219,83],[73,75,403,389,220,222,84],[74,76,402,388,220,223,83],[75,77,407,393,223,225,84],[76,78,406,392,223,225,83],[77,79,411,397,226,229,84],[78,80,410,396,226,228,83],[79,81,415,400,229,231,84],[80,82,413,399,228,231,83],[81,83,418,403,232,234,85],[82,84,416,401,231,233,84],[83,85,421,406,234,236,85],[84,86,419,404,233,236,84],[85,87,423,408,236,239,85],[86,88,422,406,235,238,84],[87,89,426,411,238,241,84],[88,90,424,408,237,240,84],[89,91,428,412,240,243,84],[90,92,426,410,239,241,84],[91,93,430,414,242,244,85],[92,94,427,411,240,243,84],[93,95,432,415,243,246,84],[94,96,429,412,242,244,84],[95,97,433,417,244,247,84],[96,98,430,413,243,246,83],[97,99,434,417,246,248,84],[98,99,431,414,244,246,83],[99,99,435,418,246,249,84]]];window.__CATCHT=CATCHT;window.__CATCHTN=CATCHT.map(x=>x.map(r=>r.slice()));window.__CATCHTDW={"2":[[21,27,216,215,80,79,75],[22,28,216,215,80,79,75],[23,28,216,215,80,79,75],[24,29,221,221,85,85,75],[25,29,232,233,90,91,75],[26,30,242,244,95,97,75],[27,30,245,245,97,97,75],[28,30,248,246,99,97,75],[29,31,251,248,101,97,75],[30,32,254,249,103,97,75],[31,33,254,249,103,97,75],[32,34,254,249,103,97,75],[33,35,254,249,107,104,75],[34,36,254,250,115,114,75],[35,37,264,261,123,124,75],[36,38,270,267,127,128,75],[37,39,277,273,131,132,75],[38,40,283,279,135,137,75],[39,41,289,285,139,141,75],[40,42,296,291,143,145,75],[41,43,302,297,147,149,75],[42,44,309,303,151,153,76],[43,45,315,309,155,157,77],[44,46,322,315,159,161,78],[45,47,328,321,163,165,79],[46,48,335,327,167,170,80],[47,49,341,334,172,174,81],[48,50,347,340,176,178,82],[49,51,354,346,180,182,83],[50,52,360,352,184,186,84],[51,53,367,358,188,190,85],[52,54,373,364,192,194,85],[53,55,372,362,192,194,84],[54,56,374,364,194,195,84],[55,57,376,366,195,198,84],[56,58,375,364,195,198,83],[57,59,376,366,197,199,83],[58,60,374,364,196,199,82],[59,61,380,369,200,202,83],[60,62,382,371,202,204,83],[61,63,387,377,206,207,84],[62,64,385,374,205,206,83],[63,65,390,379,208,211,84],[64,66,391,380,209,212,84],[65,67,397,385,213,215,85],[66,68,398,386,214,216,85],[67,69,404,391,217,220,86],[68,70,404,391,218,221,85],[69,71,410,396,221,224,86],[70,72,410,397,222,225,86],[71,73,415,402,225,228,87],[72,74,411,397,223,227,86],[73,75,416,403,227,230,86],[74,76,417,403,228,230,86],[75,77,422,408,231,234,87],[76,78,422,408,232,234,87],[77,79,427,412,235,237,88],[78,80,426,412,235,237,87],[79,81,432,417,238,240,88],[80,82,431,416,238,241,88],[81,83,436,421,241,244,88],[82,84,430,414,238,241,86],[83,85,435,419,241,244,87],[84,86,434,418,241,244,87],[85,87,439,423,244,247,87],[86,88,438,422,244,247,87],[87,89,442,426,247,250,88],[88,90,441,425,247,249,87],[89,91,446,429,250,253,88],[90,92,444,428,249,252,87],[91,93,449,432,252,255,88],[92,94,441,424,248,251,86],[93,95,445,429,251,254,87],[94,96,443,427,250,253,86],[95,97,448,431,253,255,87],[96,98,446,429,252,255,87],[97,99,450,433,255,258,87],[98,99,448,431,254,257,87],[99,99,452,435,257,259,87]],"3":[[31,33,292,286,119,112,87],[32,34,292,286,119,112,87],[33,35,292,286,123,120,87],[34,36,292,287,132,132,87],[35,37,303,300,141,143,87],[36,38,311,307,146,148,87],[37,39,318,314,150,152,87],[38,40,325,321,155,157,87],[39,41,333,328,160,162,87],[40,42,340,335,164,167,87],[41,43,348,342,169,171,87],[42,44,355,349,174,176,87],[43,45,363,356,179,181,88],[44,46,370,363,183,185,89],[45,47,377,370,188,190,91],[46,48,385,377,193,195,92],[47,49,392,384,197,200,93],[48,50,400,391,202,204,94],[49,51,407,398,207,209,95],[50,52,414,405,211,214,96],[51,53,422,412,216,219,97],[52,54,429,418,221,223,98],[53,55,428,416,220,223,97],[54,56,430,419,223,226,97],[55,57,432,421,225,228,97],[56,58,431,419,224,227,96],[57,59,433,421,226,229,96],[58,60,431,418,226,229,95],[59,61,437,424,231,233,96],[60,62,439,426,232,234,96],[61,63,446,432,236,239,97],[62,64,442,429,235,238,95],[63,65,449,435,239,242,97],[64,66,450,436,240,243,97],[65,67,456,442,245,247,98],[66,68,458,443,245,249,98],[67,69,464,449,250,252,98],[68,70,465,450,251,254,98],[69,71,471,456,255,258,99],[70,72,472,456,256,259,99],[71,73,478,462,260,262,99],[72,74,473,457,258,260,99],[73,75,479,463,261,264,100],[74,76,479,463,262,265,99],[75,77,485,468,266,268,100],[76,78,485,468,266,269,100],[77,79,491,474,270,273,100],[78,80,491,474,270,273,100],[79,81,496,479,274,277,101],[80,82,496,478,274,277,100],[81,83,502,484,278,281,102],[82,84,494,477,274,277,100],[83,85,500,482,278,281,101],[84,86,499,481,278,281,100],[85,87,504,486,281,285,101],[86,88,503,485,281,284,100],[87,89,509,490,284,287,101],[88,90,508,489,284,287,100],[89,91,513,494,287,291,101],[90,92,511,492,287,290,101],[91,93,516,497,290,293,102],[92,94,507,488,285,289,100],[93,95,513,493,289,292,100],[94,96,510,491,288,291,100],[95,97,515,496,291,294,100],[96,98,513,493,290,293,99],[97,99,518,498,293,296,100],[98,99,515,495,292,295,99],[99,99,520,500,295,298,101]]};window.__setDW=on=>{[2,3].forEach(st=>CATCHT[st].forEach((r,i)=>{const src=on?window.__CATCHTDW[st].find(x=>x[0]===r[0]):window.__CATCHTN[st][i];if(src)src.forEach((v,j)=>r[j]=v)}))};
 const pr=x=>{if(x.endsWith('+'))return[+x.slice(0,-1),1e9];const a=x.split('-');return[+a[0],+(a[1]??a[0])]};
 const DEK={};let CAP=1;
 // 2.3.0: a form is open when DP >= the lowest DP of its range, with no upper limit. Highest first, like the game's preselected one:
 // find() gives the form the game picks by itself, some()/filter() every form you can choose.
 Object.keys(DE).forEach(p=>{DEK[KEY(p)]=DE[p].map(c=>{const r=pr(c[1]);CAP=Math.max(CAP,r[1]<1e9?r[1]+1:r[0]);return{k:KEY(c[0]),lo:r[0],hi:1e9,h0:r[1],dp:r[0]+'+'}}).sort((a,b)=>b.lo-a.lo)});
 const openF=(k,d)=>(DEK[k]||[]).filter(e=>d>=e.lo);
 // 2.3.0: a DP swap is a choice. swTo = the child the game preselects, isKid = can this DNA (table result r, child DP d) give k?
 const swTo=(r,d)=>{const s=swOf(CNAME[r]||TNAME[r]||r);return s&&d>=s.dp&&ST[KEY(s.t)]!=null?KEY(s.t):r},isKid=(r,d,k)=>r===k||swTo(r,d)===k;
 window.__levelUpOf=n=>(DEK[KEY(n)]||[]).map(e=>e.k);
 const dnaK=Object.keys(ALLK),RT={},red=d=>down(d,[]);
 dnaK.forEach(a=>{RT[a]={};dnaK.forEach(b=>{if(jogOf(ALLK[a].n,ALLK[b].n))return;// 2.4.0: at Lv 31+ this pair makes a Jogress Mega, so no route relies on its normal child
 const S=sameLine(ALLK[a],ALLK[b]);if(S){const r=KEY(S.nm);if(ST[r]!=null)RT[a][b]=r;return}{const O=ownDNA(ALLK[a],ALLK[b]);if(O){const r=KEY(O.nm);if(ST[r]!=null)RT[a][b]=r;return}}let x=ALLK[a],y=ALLK[b];while(x&&y&&x.lv>y.lv)x=red(x);while(x&&y&&y.lv>x.lv)y=red(y);if(!x||!y)return;
  const i=x.g.charCodeAt(0)-65,j=y.g.charCodeAt(0)-65,code=MX[x.lv][i].substr(j*2,2),nm=LV[x.lv].res[code];if(!nm)return;const r=KEY(nm);if(ST[r]==null)return;RT[a][b]=r})});
 // Jogress (2.4.0) in the chain: it is a DNA step with its own rules (jogOf): both parents Lv 31+, no +1 DP, the better Quality, every move kept.
 // The pair is only in the table while the target is that Jogress Digimon (setJog, at the start of each search), so no other route can use it.
 let JGON=null;const setJog=k=>{JGON=JOGK.has(k)?k:null;Object.keys(JOG).forEach(n=>{const a=KEY(JOG[n].a),b=KEY(JOG[n].b);[[a,b],[b,a]].forEach(([x,y])=>{if(JGON===KEY(n))RT[x][y]=KEY(n);else delete RT[x][y]})})},
  dUp=(a,b)=>jogOf(a,b)?0:1,jogLow=(a,b,lo)=>{const j=jogOf(a,b);return !!j&&lo<JOG[j].lv};
 // every Rookie, including ones added after the original list (XRK), so new Rookies show up in the suggestions
  const OWNL=[...RK,...XRK].map(d=>({n:d.n,t:dty(d.n),l:'Rookie'})).concat(PL);
 window.bsLv=()=>{const v=parseInt((document.getElementById('bcsl')||{}).value);return v>=12&&v<=99?v:0};
 const SMC=document.getElementById('bcsm')||{checked:false},SMP=document.getElementById('bcsmp')||{value:'bal'},SMX=document.getElementById('bcsmx')||{checked:false},RF0=document.getElementById('bcrf0')||{checked:true},FDS=document.getElementById('bcfd')||{value:'a'},FES=document.getElementById('bcfe')||{value:'n'},CLS=document.getElementById('bclr')||{value:'1'},CCS=document.getElementById('bclc')||{value:'11'},CUS=document.getElementById('bclu')||{value:'21'},CMS=document.getElementById('bclm')||{value:'31'},CQS=document.getElementById('bccq')||{value:'48'},NWS=document.getElementById('bcnew')||{checked:false};
 const HQ=document.getElementById('bchq'),CC=document.getElementById('bccc'),CU=document.getElementById('bccu'),CM=document.getElementById('bccm')||{checked:false},own=document.getElementById('bcown'),T=document.getElementById('bct'),SK=document.getElementById('bcsk'),out=document.getElementById('bcout'),TM=document.getElementById('bctm'),ANY=document.getElementById('bcany'),VW=document.getElementById('bcvw');let DONE=new Set(),ODN=new Set(),VIEW='l';try{VIEW=localStorage.getItem('dw2-bcview')||'l'}catch(e){}

 const MVI={},MLV={Rookie:1,Champion:12,Ultimate:22,Mega:32};MVD.forEach(r=>{if(r[7].length)MVI[r[0]]=r});let MSEL=[];
 // Replay named late moves for the displayed route. The fast search keeps
 // conservative stage flags. A skipped inheritance is not necessarily a
 // missing move at the end, especially when both parents have a copy.
 const lateTeachers=new Map();
 for(const [name,r] of Object.entries(MVI)){
// Final Main checks also need Rookie and Champion teachers.
  for(const n of r[7]){
   const k=KEY(PROP[n.toLowerCase()]||n);
   if(!lateTeachers.has(k))lateTeachers.set(k,[]);
   lateTeachers.get(k).push(name);
  }
 }
// Wild moves besides a Digimon's own one, the moves some Megas get as soon as
// they are reached, and second moves that join the "to learn" list.
const WILD_EXTRA={"monzaemon":["Air Attack"],"kabuterimon":["Super Shocker"],"whamon":["Hydro Blaster"],"etemon":["Sonic Crusher"],"digitamamon":["Waking Dream"],"phoenixmon":["V-Wing Blade"],"h-kabuterimon":["Giga Blaster","Super Shocker"],"panjyamon":["Beast King Fist"],"metaletemon":["Concert Crush"],"flarerizamon":["Meteor Wing"],"warumonzaemon":["Fire Blast"],"hyogamon":["Ice Blast"],"p-sukamon":["Party Time"],"dokunemon":["Electro Thread"],"shimaunimon":["Solar Ray"],"redvegiemon":["Party Time"],"j-mojyamon":["Icicle Shot"],"n-drimogemon":["Iron Drill Spin"],"goburimon":["Bolt Strike"],"mudfrigimon":["Beast King Fist"],"piddomon":["Lightning Paw"],"vermillimon":["Volcanic Strike"],"tekkamon":["Big Bang Boom"],"morishellmon":["Hydro Blaster"],"icemon":["Icicle Shot"],"akatorimon":["Blaze Blast"],"tsukaimon":["Boom Bubble"],"clearagumon":["Toy Flame"],"icedevimon":["Icicle Shot"],"darkrizamon":["Hyper Heat"],"sandyanmamon":["Pummel Peck"],"bluemeramon":["Metal Fireball"],"gururumon":["Air Attack"],"saberdramon":["Meteor Wing"],"soulmon":["Grisly Wing"],"waruseadramon":["Lightning Spear"],"meteormon":["Rock Fist"],"jijimon":["Icicle Shot"],"tinmon":["Thunder Ray"],"m-tyrannomon":["Blaze Blast"],"d-tyrannomon":["Brown Stinger"],"devidramon":["Friendly Fire"],"baihumon":["Bronze Cannon","Iron Claws"],"omnimon":["Garuru Cannon","Omega Heal"],"diaboromon":["Paradise Lost","Alias Fake"],"m-kabuterimon":["Super Shocker"],"garudamon":["Meteor Wing"],"magnaangemon":["Fist of Fate"],"seraphimon":["Lightning Blade"],"marineangemon":["Tidal Wave"],"mushroomon":["Rain of Pollen"],"marinedevimon":["Hydro Blaster"],"okuwamon":["Fossil Bite"],"venommyotismon":["Grisly Wing"],"c-seadramon":["Brown Stinger"],"c-wargreymon":["Giga Blaster"],"neocrimson":["GigaScissorClaw","Fungus Cruncher"],"chaosdramon":["Pulse Blast"],"sakuyamon mm":["Talisman of Light"],"gallantmon cm":["Crimson Overdrive"],"omnimon zwart":["Garuru Cannon","Omega Heal"]};
const AT_ONCE={"phoenixmon":["V-Wing Blade"],"h-kabuterimon":["Super Shocker"],"metaletemon":["Concert Crush"],"jijimon":["Icicle Shot"],"baihumon":["Bronze Cannon","Iron Claws"],"omnimon":["Garuru Cannon","Omega Heal"],"diaboromon":["Paradise Lost","Alias Fake"],"seraphimon":["Lightning Blade"],"marineangemon":["Tidal Wave"],"venommyotismon":["Grisly Wing"],"c-seadramon":["Brown Stinger"],"c-wargreymon":["Giga Blaster"],"neocrimson":["GigaScissorClaw","Fungus Cruncher"],"chaosdramon":["Pulse Blast"]};
const SECOND={"beelstarmon":"Darkness Aura","gallantmon cm":"Crimson Overdrive","ebemon":"Brain Rupture","megagargomon":"Giant Missile","lilithmon":"Nazar Nail","mastemon":"X-Aura"};
// How many waiting moves a level-up teaches. At the first three levels of a stage
// it is only part of them; at any other level, or at Max level, all of them.
const learnCount=(n,lv,max)=>!n?0:lv>=max?n:lv%10===2?Math.floor(n/4)+1:lv%10===3?Math.floor(n/3)+1:lv%10===4?Math.floor(n/2)+1:n;
// A Digimon has 12 places for the moves it knows.
const MOVE_PLACES=12;
// Follow every move by name through a route, one use of a Digimon at a time.
// The order depends on what the player keeps and which parent comes first, so a move only counts as
// learned once nothing that can be learned is still waiting. Moves that might already be known still
// take up places in the next Digimon's list. A move both parents know is on that list twice.
// Full places: at a level-up in the front row the player chooses what to keep.
// Only level-ups count: a won battle at Max level is never relied on.
// What a new form brings needs a level-up after digivolving: a battle at Max level never replaces it.
// When a new Mega gets its wild form's extra moves isn't confirmed, so they never count as learned ("extra").
window.MVEXTRA=n=>AT_ONCE[KEY(PROP[(n||'').toLowerCase()]||n)]||[];
window.MVOWN=n=>{const k=KEY(PROP[(n||'').toLowerCase()]||n);return (lateTeachers.get(k)||[]).find(m=>!AT_ONCE[k]?.includes(m)&&SECOND[k]!==m)};
// The highest stage (0-3) of the moves in a list that a DNA can pass on.
window.__mvTop=L=>L.reduce((m,n)=>MVI[n]&&!NOPASS.has(n)?Math.max(m,Math.floor((MLV[MVI[n][1]]||1)/10)):m,0);
const moveStage=new Map();
function traceLateMoves(goal,how,rowOf,level,required=null,canFinish=null,leafRow=null,detail=true){
  const events=[],info=new Map(),byPath=new Map();
  const stage=n=>{let v=moveStage.get(n);if(v==null)moveStage.set(n,v=Math.floor((MLV[MVI[n]?.[1]]||1)/10));return v};
  const late=name=>required?required.has(name):MLV[MVI[name]?.[1]]>=22;
  const maxOf=x=>+x.split('|')[2]||Infinity;
  // How many moves on its list it can learn now. Each parent handed over 12 at most.
  const usable=u=>{let a=0,b=0,n=0;for(const [name,m] of u.pending)if(stage(name)<=ST[u.k]){a+=m.a||0;b+=m.b||0;n+=m.n??(m.a||m.b?0:1)}return Math.min(12,a)+Math.min(12,b)+n};
  const settle=(u,lv)=>{
    for(const [name,m] of [...u.pending])if(stage(name)<=ST[u.k]){
      u.pending.delete(name);
      if(m.sure){if(!u.known.has(name))u.known.set(name,{src:m.src,lv,bonus:m.bonus})}
      else if(!u.known.has(name))u.maybe.add(name);
    }
    u.left=0;
  };
  const next=(u,lv)=>{
    for(const [name,src] of u.next)if(!u.known.has(name))u.known.set(name,{src,lv,bonus:u.wild});
    u.next=[];
  };
  const taken=u=>{const t=new Set([...u.known.keys(),...u.maybe,...(u.extra||[])]);if(u.left<usable(u))for(const n of u.pending.keys())if(stage(n)<=ST[u.k])t.add(n);return t};
  const train=(u,to,max)=>{
    while(u.lv<to){
      u.lv++;u.grew=true;next(u,u.lv);
      const n=learnCount(u.left,u.lv,99);
      // The New / Known window shows 12 at most. Any more would only be in its memory.
      if(n>12)for(const [name,m] of u.pending)if(stage(name)<=ST[u.k])m.sure=false;
      u.left-=n;
      if(u.left<=0)settle(u,u.lv);
    }
    // No level-up left: what still waits can't be counted on. The game's code may add it silently after a won battle at
    // Max level, but nobody has seen that. So it's "maybe" there: never learned, but it can take a place in the next list.
    if(to>=max&&u.grew&&usable(u)){for(const [name,m] of u.pending)if(stage(name)<=ST[u.k])m.sure=false;settle(u,u.lv)}
  };
  const evolve=(u,k,path)=>{
    const before=usable(u);u.k=k;u.roomB=null;u.grew=false;
    u.extra=new Set((AT_ONCE[k]||[]).filter(n=>!u.known.has(n)));
    // With all places taken they may be on its list too, and count when the game works out how many it learns.
    const more=u.extra.size&&taken(u).size>MOVE_PLACES?u.extra.size:0;
    for(const name of lateTeachers.get(k)||[]){
      if(u.known.has(name)||u.extra.has(name))continue;
      if(SECOND[k]===name){if(!u.pending.get(name)?.sure)u.pending.set(name,{src:path,sure:true,bonus:u.wild})}
      else u.next=[[name,path]];// one place: an earlier own move still waiting there is replaced
    }
    u.left+=Math.max(0,usable(u)-before)+more;
  };
  const note=(x,path,u)=>{
    if(!detail)return;
    byPath.set(path,u);u.part=u.left<usable(u);
    let r=info.get(x);if(!r)info.set(x,r={at:new Map(),waiting:new Set(),battle:false,uses:0});
    r.uses++;r.battle=r.battle||!!u.battle;r.full=r.full||taken(u).size>=MOVE_PLACES;if(u.roomB&&(!r.roomB||u.roomB.n>r.roomB.n))r.roomB=u.roomB;r.extra=u.extra;
    // A move counts for this step only if every use of it has learned the move.
    if(r.uses===1)for(const [name,m] of u.known)r.at.set(name,m.lv);
    else for(const [name,lv] of [...r.at])if(u.known.has(name))r.at.set(name,Math.max(lv,u.known.get(name).lv));else{r.at.delete(name);r.waiting.add(name)}
    for(const name of [...u.pending.keys(),...u.next.map(z=>z[0])])r.waiting.add(name);
  };
  // The Digimon as it is when this step starts, before training.
  function make(x,path){
    const h=how[x],k=x.split('|')[0],first=1+10*ST[k],done=leafRow?.(x,path);
    const u={k,lv:first,known:new Map(),maybe:new Set(),pending:new Map(),next:[],left:0,born:ST[k],wild:false,grew:false,extra:null};
    if(!h)return u;
    if(h.t==='have'||done){
      const r=done||rowOf(path,x),own=lateTeachers.get(k)||[];
      u.lv=Math.max(1,+r?.querySelector?.('.blv')?.value||r?._lv||(have0?.(x)??first));
      for(const name of r?._mv||[])u.known.set(name,{src:path,lv:0});
      for(const name of r?._hm||[]){const m=u.pending.get(name);if(m)m.n++;else if(name===MVOWN(DISP(k)))u.next=[[name,path]];else u.pending.set(name,{src:path,sure:!u.known.has(name),n:1})}
      // No move list entered: its own move is known once it's past the level that teaches it.
      for(const name of own)if(!u.known.has(name)&&!u.pending.has(name)&&!u.next.some(z=>z[0]===name)){
        if(AT_ONCE[k]?.includes(name))continue;
        if(u.lv<MLV[MVI[name][1]])u.next=[[name,path]];
        else if(!r?._mv?.length)u.known.set(name,{src:path,lv:0});
      }
      u.left=usable(u);
      u.born=Math.min(2,Math.floor(((r?._bl||1)-1)/10));
      u.grew=u.lv>Math.max(first,r?._bl||1);
    }else if(h.t==='catch'){
      u.lv=Number(/\|L(\d+)/.exec(x)?.[1])||first;
      u.wild=true;
      for(const name of [...(lateTeachers.get(k)||[]).filter(n=>SECOND[k]!==n),...(WILD_EXTRA[k]||[])])u.known.set(name,{src:path,lv:0,bonus:true});
      if(SECOND[k]&&!u.known.has(SECOND[k])){u.pending.set(SECOND[k],{src:path,sure:true,bonus:true});u.left=usable(u)}
    }else if(h.t==='evo'){
      const a=make(h.from,path+'e'),max=maxOf(x);
      train(a,Math.max(a.lv,EVL[ST[a.k]]||0),max);
      if(detail)note(h.from,path+'e',{...a,known:new Map(a.known),pending:new Map(a.pending)});
      evolve(a,k,path);
      return a;
    }else{
      const at=(y,q)=>{const v=make(y,q);train(v,Math.max(v.lv,level(y)),maxOf(y));note(y,q,v);return v};
      const a=at(h.a,path+'a'),b=at(h.b,path+'b'),own=lateTeachers.get(k)||[];
      // Jogress: nothing starts again. It keeps what both know and what both still had to learn, and its own moves wait.
      if(jogOf(a.k,b.k)){
        u.lv=Math.max(a.lv,b.lv);u.wild=a.wild&&b.wild;
        for(const v of [a,b])for(const [n,m] of v.known)if(!u.known.has(n))u.known.set(n,{src:m.src,lv:0,bonus:m.bonus});
        for(const v of [a,b]){for(const n of v.maybe)u.maybe.add(n);for(const [n,m] of [...v.pending,...v.next.map(z=>[z[0],{src:z[1],sure:true}])])if(!u.known.has(n)&&!u.pending.has(n))u.pending.set(n,{src:m.src,sure:m.sure,bonus:m.bonus,n:1})}
        for(const n of own)if(SECOND[k]===n)u.pending.set(n,{src:path,sure:true,bonus:true,n:1});else u.next=[[n,path]];
        u.left=usable(u);return u;
      }
      const put=(name,m,side)=>{const p=u.pending.get(name);if(p){p[side]=1;if(m.sure&&!p.sure)Object.assign(p,{src:m.src,sure:true,bonus:m.bonus})}else u.pending.set(name,{...m,[side]:1})};
      for(const [v,side] of [[a,'a'],[b,'b']]){
        for(const [name,m] of v.known)put(name,{src:m.src,sure:true,bonus:m.bonus},side);
        // Some of these may have been learned already, so they can take a place.
        for(const name of taken(v))if(!v.known.has(name))put(name,{src:path,sure:false},side);
      }
      for(const [s,v] of [[h.a,a],[h.b,b]]){
        // Its own next move isn't an inherited one: leaving it unlearned isn't a loss to the route.
        const waiting=[...v.pending].filter(([n,m])=>!m.bonus&&!v.known.has(n)).map(([n])=>n);
        for(const name of waiting)events.push({s,name,duplicate:!!u.pending.get(name)?.sure,path});
      }
      // Never passed on.
      NOPASS.forEach(n=>u.pending.delete(n));
      // It starts with its own move and the parents' strongest move at its stage. Not certain when two are equally strong.
      u.wild=a.wild&&b.wild;
      let top=0,best=[];
      for(const name of u.pending.keys())if(stage(name)<=ST[k]){const w=MVI[name]?.[6]||0;if(w>top){top=w;best=[name]}else if(w===top&&w>0)best.push(name)}
      for(const name of own){u.pending.delete(name);u.known.set(name,{src:path,lv:0,bonus:u.wild})}
      const pick=best.length===1&&u.pending.get(best[0]);
      if(pick&&pick.sure){u.pending.delete(best[0]);u.known.set(best[0],{src:pick.src,lv:0,bonus:pick.bonus})}
      u.left=usable(u);
    }
    return u;
  }
  const have0=traceLateMoves.levelOf;
  const end=make(goal,''),from=end.lv;
  train(end,Math.max(end.lv,level(goal)),maxOf(goal));note(goal,'',end);
  const byParent=new Map(),waits=name=>!!end.pending.get(name)?.sure||end.next.some(z=>z[0]===name);
  // The level by which the final Digimon has certainly learned a waiting move in its present form (null: not in this form).
  const by=name=>{
    if(!waits(name))return null;
    const max=maxOf(goal),u={...end,known:new Map(end.known),maybe:new Set(end.maybe),pending:new Map(end.pending),next:end.next.slice()};
    while(u.lv<max&&u.lv<99){train(u,u.lv+1,max);if(u.known.has(name))return u.lv}
    return null;
  };
// Only the last child can finish a pending move without another DNA.
if(required)return [...required].every(name=>end.known.has(name)||
  (waits(name)&&canFinish?.(name,end.born)===true));
  if(detail)for(const {s,name,duplicate,path} of events){
   if(!late(name))continue;
   const source=end.known.get(name)?.src??(waits(name)&&end.lv>=(MLV[MVI[name]?.[1]]||1)?end.pending.get(name)?.src:null);
   const status=source==null?(waits(name)?'pending':'lost'):
    path.startsWith(source)?'relearned':duplicate&&source.startsWith(path)?'duplicate':'elsewhere';
   if(!byParent.has(s))byParent.set(s,new Map());
   const list=byParent.get(s);
   if(!list.has(status))list.set(status,new Set());
   list.get(status).add(name);
  }
  // Ultimate and Mega move groups that never come back later in the route. Only moves from the
  // player's own Digimon, or from lines that include one, count ("bonus" marks the rest).
  const lost=new Set();
  for(const {s,name,path} of events)if(late(name)&&!end.known.has(name)&&!waits(name))lost.add(path+'/'+s+'/'+stage(name));
  return Object.assign(byParent,{info,byPath,end,from,waits,by,extra:end.extra||new Set(),lost:lost.size});
 }
 // the search's budget is counted in work done, not seconds, so every device gets the same answer.
 // Each state taken off the queue counts 41.6 and each state put on it 0.0595; together that's about 1000 per ms on a typical computer
 let GS=0;const VNOW=()=>GS/1000;let SLICE_END=Infinity,IDLE=0;
 // moves are kept as bits per state: SKW learned + SKW still on the "to learn" list
 let SKW=4,SKM=15,SKS=256;const MVCAP=()=>6;
 const MQ=document.getElementById('bcmq'),MB=document.getElementById('bcmv');
 const mvMsg=t=>{const e=document.getElementById('bcmvn');if(e){e.innerHTML=t;e.hidden=!t}};
 const mvRen=(persist=true)=>{{const w=document.getElementById('bcmv4');if(w)w.hidden=MSEL.length<4}const c=document.getElementById('bcmvc');if(c){const cap=MVCAP();c.textContent=`${MSEL.length} of ${cap} moves`;MQ.placeholder=MSEL.length>=cap?'Move list is full':'Add a move, e.g. Beast King Fist'}if(MSEL.length<MVCAP())mvMsg('');MB.innerHTML=MSEL.map((mv,i)=>{const r=MVI[mv];return `<span class="bchip">${mv} <small>${r[7].join(' / ')}, Lv ${MLV[r[1]]}</small><button type="button" data-i="${i}" aria-label="Remove ${mv}">&times;</button></span>`}).join('');if(persist)store()};
 MB.onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;MSEL.splice(+b.dataset.i,1);mvRen()};
 const SO={Rookie:0,Champion:1,Ultimate:2,Mega:3},MOVL=Object.keys(MVI).filter(n=>!JOGMV.has(n)).sort((a,b)=>SO[MVI[a][1]]-SO[MVI[b][1]]||a.localeCompare(b)).map(n=>{const r=MVI[n];return{n:n,t:null,p:r[7][0],q:n+' '+r[7].join(' ')+' '+r[1],l:`${r[1]} move &middot; ${r[7].join(', ')} &middot; ${r[2]=='None'?'no element':r[2]} &middot; ${r[3]}`}});
 ac(MQ,MOVL);
 const addMv=()=>{const q=MQ.value.trim().toLowerCase(),mv=Object.keys(MVI).find(n=>n.toLowerCase()==q&&!JOGMV.has(n));if(!mv)return;if(!MSEL.includes(mv)){if(MSEL.length>=MVCAP()){mvMsg(`You can pick up to ${MVCAP()} moves.`);return}MSEL.push(mv)}MQ.value='';MQ.dispatchEvent(new Event('input'));mvRen()};
 MQ.addEventListener('acpick',addMv);
 MQ.addEventListener('keydown',e=>{if(e.key=='Enter')addMv()});
 let saved=null;try{saved=JSON.parse(localStorage.getItem('dw2-bc2')||'null')}catch(e){}
 // Digimon you can't find to catch: left out of every route until you undo it
 let NOCK=new Set(saved&&saved.nock||[]);window.__bcNOCK=()=>NOCK;
 const nockRen=()=>{const e=document.getElementById('bcnock');if(!e)return;e.hidden=!NOCK.size;e.innerHTML=NOCK.size?`<span class="bccn">Can&rsquo;t find</span>${[...NOCK].map(k=>`<button type="button" class="qbtn bnocx" data-k="${k}" title="Allow catching it again">${DISP(k)} &times;</button>`).join('')}`:''};
 const snap=()=>({m6:MVCAP()>=6,ub:!!(document.getElementById('bcub')||{}).checked,pins:[...own.querySelectorAll('.bcrow')].filter(r=>r._bk&&r.querySelector('.bmu').checked).map(r=>r._bid),mains:[...own.querySelectorAll('.bcrow')].filter(r=>r._bk&&r.querySelector('.bmn').checked).map(r=>r._bid),fods:[...own.querySelectorAll('.bcrow')].filter(r=>r._bk&&r.querySelector('.bfd').checked).map(r=>r._bid),rows:[...own.querySelectorAll('.bcrow')].filter(r=>!r._bk).map(r=>['.bnm','.bdp','.blv','.bml'].map(c=>r.querySelector(c).value).concat([r.querySelector('.bmu').checked,r._mv||[],r.querySelector('.bqy').value,r._bid||null,r.querySelector('.bnu').checked,r._hm||[],r._bl||1,r.querySelector('.bmn').checked,r.querySelector('.bfd').checked,r._bk?null:(r._st||null)])),skips:[...own.querySelectorAll('.bcrow')].filter(r=>r._bk&&r.querySelector('.bnu').checked).map(r=>r._bid),t:T.value,sk:SK.checked,cc2:CC.checked,cu2:CU.checked,cm2:!!CM.checked,hq:HQ.checked&&!SMC.checked,sm:!!SMC.checked,smp:SMP.value,sl:(document.getElementById('bcsl')||{}).value||'',smx:!!SMX.checked,fd:FDS.value,fe:FES.value,cl:CLS.value,ccl:CCS.value,cul:CUS.value,cml:CMS.value,cq:CQS.value,dw:!!(document.getElementById('bcdw')||{}).checked,nw:routeRules().buildNew,nock:[...NOCK],mv:MSEL,tm:TM.value,any:ANY.checked&&!SMC.checked,done:[...DONE],od:[...ODN].slice(-400),bs:(window.DWB?DWB.get().map(x=>x.id+'='+x.n).sort().join('|'):'')});
 // send one Digimon to the DigiBank (only when the button is pressed)
 const nrm=(v,lo,hi)=>{v=String(v==null?'':v).trim();if(v==='')return null;const x=parseInt(v);return x>=lo&&x<=hi?x:null};
 const toBank=r=>{if(!window.DWB)return 'none';const nm=r.querySelector('.bnm').value.trim(),n=PROP[nm.toLowerCase()];if(!n)return 'bad';
  const v={n,lv:r.querySelector('.blv').value,ml:r.querySelector('.bml').value,q:r.querySelector('.bqy').value,dp:r.querySelector('.bdp').value,mv:(r._mv||[]).slice(),hm:(r._hm||[]).slice(),bl:r._bl||1};
  const ms=a=>(a||[]).slice().sort().join('|'),same=x=>x.n===n&&x.lv===nrm(v.lv,1,99)&&x.ml===nrm(v.ml,1,99)&&x.q===nrm(v.q,0,110)&&(x.dp||0)===(nrm(v.dp,0,99)||0)&&ms(x.mv)===ms(v.mv);
  const B=DWB.get(),dup=B.find(x=>same(x));if(dup)return 'dup';
  if(r._bid&&B.some(x=>x.id===r._bid)){DWB.upd(r._bid,v);return 'upd'}
  const o=DWB.add(v);
  if(o){r._bid=o.id;
    // the bank sync may already have drawn a DigiBank row for this new entry; keep that one and drop the typed row
    const k=[...own.querySelectorAll('.bcrow')].find(z=>z!==r&&z._bk&&z._bid===o.id);
    if(k){r.remove()}
    return 'add'}
  return 'bad'};
 {const nk=document.getElementById('bcnock');if(nk)nk.addEventListener('click',e=>{const b=e.target.closest('.bnocx');if(!b)return;NOCK.delete(b.dataset.k);nockRen();store();moreSum()})}
 function smVis(){const o=document.getElementById('bcsmo');if(o)o.hidden=!SMC.checked;const w=document.getElementById('bcslw'),h=document.getElementById('bcslh'),ml=SMP.value==='ml';if(w)w.hidden=ml;if(h)h.hidden=ml;moreSum()}
 {const e=document.getElementById('bcsl');if(e){e.addEventListener('input',()=>store());e.addEventListener('change',()=>store())}SMP.addEventListener('change',smVis)}
 // the closed "More options" line lists what's switched on, so nothing is hidden by surprise
 // Keep each mode's preferences when switching tabs. Only visible choices constrain a search.
 function routeRules(){
   const best=SMC.checked;
   return {best, buildNew:best&&!!NWS.checked&&!NWS.closest?.('[hidden]'), noCatches:best&&SMX.checked, any:!best&&ANY.checked, highest:!best&&HQ.checked};
 }
 function moreSum(){const g=id=>document.getElementById(id),lv=(id,lo)=>{const e=g(id);return e&&+e.value>lo?' up to Lv '+e.value:''};
  // a catch level only matters when that stage can be caught: grey it out otherwise
  [['bclc',CC],['bclu',CU],['bclm',CM]].forEach(([id,cb])=>{const e=g(id);if(e){e.disabled=!cb.checked;e.title=cb.checked?'':'Tick this stage first: you can only set a level for Digimon you can catch'}});
  const e=g('bcmores');if(!e)return;const L=[],rules=routeRules();if(rules.noCatches)L.push("no catches");else{if(lv('bclr',1))L.push('Rookies'+lv('bclr',1));if(CC.checked)L.push('catch Champions'+lv('bclc',11));if(CU.checked)L.push('catch Ultimates'+lv('bclu',21));if(CM.checked)L.push('catch Megas'+lv('bclm',31));{const q=g('bccq');if(q&&q.value!=='48')L.push('catch Quality '+q.value);}}if(!SK.checked)L.push('own new move not needed');if(rules.any)L.push('any Digimon');if(rules.highest)L.push('highest Quality');if((TM.value||'').trim())L.push('Max level '+TM.value.trim()+'+');if(NOCK.size)L.push(NOCK.size+' can&rsquo;t find'.replace('&rsquo;','’'));e.textContent=L.length?'· '+L.join(' · '):''}
 const store=()=>{try{localStorage.setItem('dw2-bc2',JSON.stringify({...snap(),hq:HQ.checked,any:ANY.checked}))}catch(e){}if(typeof abRen=='function'&&!document.getElementById('bcabp').hidden)abRen()};
 let rid=0;
 function addRow(v){v=v||['','0','',''];const r=document.createElement('div');r.className='bcrow';const id=++rid;
  r.innerHTML=`<label class="bsl" title="Select"><input type="checkbox" class="bsel" aria-label="Select this Digimon"></label><span class="bpic"></span>`+
   `<input class="bnm" id="bcn${id}" placeholder="Digimon you have" autocomplete="off" aria-label="Digimon"><div class="bcsm"></div>`+
   `<div class="bf"><label for="bcd${id}">DP</label><input class="bdp" id="bcd${id}" type="number" min="0" step="1" inputmode="numeric" placeholder="0" aria-label="DP"></div>`+
   `<div class="bf"><label for="bcl${id}">Level</label><input class="blv" id="bcl${id}" type="number" min="1" max="99" step="1" inputmode="numeric" placeholder="8" aria-label="Level"></div>`+
   `<div class="bf"><label for="bcm${id}">Max level</label><input class="bml" id="bcm${id}" type="number" min="1" max="99" step="1" inputmode="numeric" placeholder="opt." aria-label="Max level"></div>`+
   `<div class="bf bfq"><label for="bcq${id}">Quality</label><span class="bqw"><span class="bqb"></span><input class="bqy" id="bcq${id}" type="number" min="0" max="110" step="1" inputmode="numeric" placeholder="opt." aria-label="Quality"></span></div>`+
   `<div class="bmuw"><label class="bpin bpmn" title="Main: follow this Digimon through the chain and use the training stops shown"><input class="bmn" id="bcmn${id}" type="checkbox" aria-label="Main"><span>Main</span></label><label class="bpin bpfd" title="Fodder: a partner for your Main, never the main line. Its moves may be lost"><input class="bfd" id="bcfd${id}" type="checkbox" aria-label="Fodder"><span>Fodder</span></label><label class="bpin" title="Must use in chain: the route has to include this Digimon"><input class="bmu" id="bcu${id}" type="checkbox" aria-label="Must use in chain"><span>Must use</span></label><label class="bpin bskp" title="Don&rsquo;t use: leave this Digimon out of the search for now"><input class="bnu" id="bcx${id}" type="checkbox" aria-label="Don&rsquo;t use in chain"><span>Don&rsquo;t use</span></label></div>`+
   `<button class="qbtn bmvt" type="button" aria-expanded="false" title="Moves it knows">Moves</button><button class="qbtn bsend" type="button" title="Save this Digimon to your DigiBank">Send to bank</button><button class="qbtn brm" type="button" aria-label="Remove" title="Remove">&times;</button>`+
   `<div class="bkm" hidden><span class="bkl">Moves it knows <small>(optional)</small></span><span class="bmvs bkc"></span><input class="bkq" id="bck${id}" placeholder="Add a move it already knows" autocomplete="off" aria-label="Add a move it already knows"></div>`+
   `<button class="qbtn bcok" type="button">Done</button>`;
  own.appendChild(r);r._mv=Array.isArray(v[5])?v[5].map(MVFIX).filter(m=>MVI[m]):[];r._hm=Array.isArray(v[9])?v[9].map(MVFIX).filter(m=>MVI[m]):[];r._bl=+v[10]||1;r._bid=v[7]||null;
  const kc=r.querySelector('.bkc'),kq=r.querySelector('.bkq'),hchips=()=>[...new Set(r._hm||[])].filter(mv=>!r._mv.includes(mv)).map(mv=>`<span class="bchip bchh" title="To learn: a${/^U/.test(MVI[mv][1])?'n':''} ${MVI[mv][1]} move">${mv} <small>to learn</small><button type="button" data-h="${mv}" aria-label="Remove ${mv}">&times;</button></span>`).join(''),kren=()=>{kc.innerHTML=r._mv.map((mv,i)=>`<span class="bchip">${mv}<button type="button" data-i="${i}" aria-label="Remove ${mv}">&times;</button></span>`).join('')+hchips();store()};r._kren=kren;
  kc.onclick=e=>{const hb=e.target.closest('button[data-h]');if(hb){r._hm=r._hm.filter(m=>m!==hb.dataset.h);kren();return}const b=e.target.closest('button[data-i]');if(!b)return;r._mv.splice(+b.dataset.i,1);kren()};
  const kadd=()=>{const t=kq.value.trim().toLowerCase(),mv=Object.keys(MVI).find(n=>n.toLowerCase()==t);if(!mv)return;if(!r._mv.includes(mv)){if(r._mv.length>=MOVE_PLACES){if(window.toast)toast(`It already has ${r._mv.length} moves. Remove one first.`);return}r._mv.push(mv)}kq.value='';kq.dispatchEvent(new Event('input'));kren()};
  kq.addEventListener('acpick',kadd);kq.addEventListener('keydown',e=>{if(e.key=='Enter')kadd()});const q=c=>r.querySelector(c);q('.bnm').value=v[0];q('.bdp').value=v[1];q('.blv').value=v[2];q('.bml').value=v[3];q('.bqy').value=v[6]!=null?v[6]:'';q('.bmu').checked=v[4]===true;q('.bnu').checked=v[8]===true;q('.bmn').checked=v[11]===true;q('.bfd').checked=v[12]===true;if(v[13]&&typeof v[13]==='object')r._st=v[13];ac(q('.bnm'),OWNL);ac(kq,MOVL);kc.innerHTML=r._mv.map((mv,i)=>`<span class="bchip">${mv}<button type="button" data-i="${i}" aria-label="Remove ${mv}">&times;</button></span>`).join('')+hchips();
  r.querySelectorAll('input').forEach(i=>i.addEventListener('input',store));q('.brm').onclick=()=>{const nx=r.nextSibling,nm=r.querySelector('.bnm').value.trim()||'that Digimon';r.remove();store();if(window.toast)toast(`Removed ${nm}.`,()=>{own.insertBefore(r,nx&&nx.parentNode===own?nx:null);store()})};
  q('.bsend').onclick=()=>{const b=q('.bsend'),res=toBank(r),M={add:'Sent ✓',upd:'Updated ✓',dup:'Already in bank',bad:'Pick a Digimon first',none:'Bank not available'};b.textContent=M[res];b.classList.toggle('ok',res=='add'||res=='upd');store();clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent='Send to bank';b.classList.remove('ok')},2200)};return r}
 if(saved&&saved.rows&&saved.rows.length)saved.rows.forEach(addRow);else addRow(['','','','']);
 // Restore all controls before rendering. During startup the bank rows are
 // still being linked, so rendering must not overwrite the stored selection.
 function restoreSettings(o){
  T.value=o.t||'';T._acSync?.();SK.checked=true;CC.checked=!!o.cc2;CU.checked=!!o.cu2;CM.checked=!!o.cm2;
  TM.value=o.tm||'';ANY.checked=!!o.any;HQ.checked=!!o.hq;
  SMC.checked=!!o.sm;RF0.checked=!o.sm;SMP.value=o.smp||'bal';if(!SMP.value)SMP.value='bal';
  const cap=document.getElementById('bcsl');if(cap)cap.value=o.sl||'';
  SMX.checked=!!o.smx;FDS.value=o.fd==='0'?'0':'a';FES.value=o.fe||'n';
  CLS.value=o.cl||'1';CCS.value=o.ccl||'11';CUS.value=o.cul||'21';CMS.value=o.cml||'31';
  CQS.value=['48','72','90','97'].includes(String(o.cq))?String(o.cq):'48';NWS.checked=!!o.nw&&!NWS.closest?.('[hidden]');
  NOCK=new Set(o.nock||[]);DONE=new Set(o.done||[]);ODN=new Set(o.od||[]);
  const moves=Array.isArray(o.mv)?o.mv:[];
  MSEL=[...new Set(moves.filter(m=>typeof m==='string').map(MVFIX).filter(m=>Object.hasOwn(MVI,m)))].slice(0,MVCAP());
  mvMsg('');mvRen(false);nockRen();smVis();window.__bcAdv?.();
 }
 if(saved)restoreSettings(saved);else{T.value='';smVis();nockRen()}
 TM.addEventListener('input',store);
 [ANY,HQ,CU,CC,CM].forEach(e=>e?.addEventListener?.('change',store));
 [SK,CC,CU,CM,ANY,HQ,TM].forEach(e=>e?.addEventListener?.(e===TM?'input':'change',moreSum));
 {const hb=document.getElementById('bchb'),hp=document.getElementById('bchp');if(hb&&hp)hb.onclick=()=>{hp.hidden=!hp.hidden;hb.setAttribute('aria-expanded',String(!hp.hidden))}}
 [SMC,SMP,SMX,RF0,FDS,FES,CLS,CCS,CUS,CMS,CQS,NWS].forEach(e=>e.addEventListener?.('change',()=>{smVis();store()}));
 ac(T,[...OWNL,...ME.map(d=>({n:d.n,t:dty(d.n),l:'Mega'}))].filter((d,i,a)=>a.findIndex(e=>KEY(e.n)==KEY(d.n))==i));T.addEventListener('input',store);SK.addEventListener('change',store);
 document.getElementById('bcadd').onclick=()=>{addRow().querySelector('.bnm').focus();store()};
 const key=v=>{const n=PROP[v.trim().toLowerCase()];return n?KEY(n):null};
 const dn=k=>`<span class="dg" data-dg="${DISP(k)}"><b>${DISP(k)}</b></span>`,yb='<span class="bdpb bcy">yours</span>',dpb=d=>`<span class="bdpb">DP ${d>=CAP?d+'+':d}</span>`,mlb=m=>`<span class="bdpb">Max level ${m>=ML?ML+'+':m}</span>`;
 // binary heap
 const H=[],hp=(c,s,x)=>{H.push([c,s,x]);let i=H.length-1;while(i){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},
  hpop=()=>{const t=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){const a=2*i+1,b=a+1;let m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m==i)break;[H[m],H[i]]=[H[i],H[m]];i=m}}return t};
 // show a message first so the page never looks frozen while a long search runs
 // while a search or the option checks run, the page is busy: show it on the button and ignore taps that pile up meanwhile
 let BUSYT=0;const SPIN='<span class="bspin" aria-hidden="true"></span>';
 const busy=(on,txt)=>{const b=document.getElementById('bcgo'),m=document.getElementById('bcmk');if(!b)return;clearTimeout(BUSYT);
  const set=v=>{if(!b.dataset.lb)b.dataset.lb=b.textContent;b.disabled=v;b.classList.toggle('isbusy',v);b.setAttribute('aria-busy',v?'true':'false');b.innerHTML=v?SPIN+(txt||'Searching&hellip;'):b.dataset.lb;if(m)m.disabled=v};
  if(on)set(true);else BUSYT=setTimeout(()=>set(false),60)};
 // run f once the browser has had a chance to draw the latest text
 const afterPaint=f=>{let d=0;const g=()=>{if(!d){d=1;f()}};try{requestAnimationFrame(()=>setTimeout(g,0))}catch(e){}setTimeout(g,120)};
 // The search runs in small pieces (about 40 ms each) so the page can scroll, redraw and take clicks in between.
 // Its time budget counts work done, not clock time, so the route found is the same as one long uninterrupted search.
 let CUR=null;const SLICE_MS=16;
 const nextTick=f=>{try{const ch=new MessageChannel();ch.port1.onmessage=()=>{ch.port1.close();f()};ch.port2.postMessage(0)}catch(e){setTimeout(f,0)}};
 // what the search reads: if any of it changes while a search runs, that search is cancelled (sorting or filtering the list doesn't count)
 const sigRow=(r,id)=>['.bnm','.bdp','.blv','.bml','.bqy'].map(c=>{const e=r.querySelector(c);return e?e.value:''}).concat([!!(r.querySelector('.bmn')||{}).checked,!!(r.querySelector('.bfd')||{}).checked,!!(r.querySelector('.bmu')||{}).checked,!!(r.querySelector('.bnu')||{}).checked,(r._mv||[]).join('+'),(r._hm||[]).join('+'),r._bl||1,id!=null?id:r._bid||'']).join('|');
 const sigRows=()=>{const R=[...own.querySelectorAll('.bcrow')].filter(r=>{const e=r.querySelector('.bnm');return e&&e.value.trim()}).map(r=>sigRow(r)).sort();return R};
 // the list as it would be with the route's deleted Digimon still in it: when that matches, the "missing" marks explain the whole change
 const goneSig=()=>{const D=[],G=goneOf();Object.keys(G).forEach(k=>(LAST.have[k].rows||[]).forEach(r=>{const e=r.querySelector('.bnm');if(isDel(r)&&e&&e.value.trim())D.push(sigRow(r,r._gone||r._bid||''))}));return JSON.stringify([...sigRows(),...D].sort())};
 const sigList=()=>JSON.stringify(sigRows());
 const sigSet=()=>{const c=id=>{const e=document.getElementById(id);return e?(e.type==='checkbox'?e.checked:e.value):null};return JSON.stringify([T.value,SK.checked,CC.checked,CU.checked,!!CM.checked,HQ.checked,ANY.checked,TM.value,MSEL,c('bcub'),c('bcresok'),c('bcsm'),c('bcsmp'),c('bcsl'),c('bcsmx'),c('bcfd'),c('bcfe'),c('bclr'),c('bclc'),c('bclu'),c('bclm'),c('bccq'),c('bcnew'),c('bcms'),c('bcdw'),[...NOCK].join(',')])};
 const sigNow=()=>JSON.stringify([sigRows(),sigSet()]);
 // the list as it was when the last search started: the route on screen is for that list
 let BASE_LSIG=null;
 // a search keeps using the Quality and stats each Digimon had when it started (rQ/rSt read these), so editing the list while it runs can't mix old and new numbers
 const stampRows=()=>own.querySelectorAll('.bcrow').forEach(r=>{const v=r.querySelector('.bqy');const t=v?v.value.trim():'';r._sq=t===''?null:parseInt(t);
  const b=r._bid&&window.DWB?DWB.get().find(x=>x.id===r._bid):null,S=(b&&b.st)||r._st;r._sst=S?['hp','mp','at','df','sp'].reduce((a,z)=>a+(+S[z]||0),0):0;r._sstOk=true});
 // a note on the route when the list no longer matches it (no new search by itself: you press Find Route)
 function staleCheck(){if(goneCheck())return;const old=out.querySelector('.bcstale');const run=!!CUR&&!PROBE,st=BASE_LSIG!=null&&(LAST||run)&&sigList()!==BASE_LSIG&&(run||goneSig()!==BASE_LSIG);
  if(!st){if(old)old.remove();return}
  const h=run?'<b>Your list changed while this was searching.</b> This search still uses your list from when you pressed <b>Find Route</b>. Press it again when it&rsquo;s done to include the change.'
   :'<b>Your list changed after this route was found</b>, so it may not fit any more. <button type="button" class="qbtn" data-k="refind">Find Route again</button>';
  if(old){if(old.dataset.k!==(run?'r':'d')){old.innerHTML=h;old.dataset.k=run?'r':'d'}return}
  out.insertAdjacentHTML('afterbegin',`<div class="bcw bcstale" data-k="${run?'r':'d'}">${h}</div>`)}
 {let ST=null;const q=()=>{clearTimeout(ST);ST=setTimeout(staleCheck,200)};own.addEventListener('input',q);own.addEventListener('change',q);try{new MutationObserver(q).observe(own,{childList:true})}catch(e){}}
 out.addEventListener('click',e=>{const b=e.target.closest('button[data-k="refind"]');if(b)document.getElementById('bcgo').click()});
 // stop whatever search is running, now (its own clean-up runs straight away)
 const cancelRun=()=>{const c=CUR;if(!c)return false;CUR=null;c.worker?.terminate();try{c.g.return()}catch(e){}try{c.done(null,'cancel')}catch(e){}return true};
 // drive a search generator; done(err, why) is called once at the end ('cancel' when stopped early)
 const drive=(g,done)=>{cancelRun();let sg0='';try{sg0=sigSet()}catch(e){}try{stampRows()}catch(e){}const me={g,done,sig:sg0,idleFrom:0,n:0};CUR=me;
  const step=()=>{if(CUR!==me)return;if(me.idleFrom)IDLE+=performance.now()-me.idleFrom;
   let sg='';try{sg=sigSet()}catch(e){}if(sg!==me.sig){CUR=null;me.worker?.terminate();try{g.return()}catch(e){}done(null,'changed');return}
   me.timer?.();
   SLICE_END=performance.now()+SLICE_MS;let r;
   try{r=g.next()}catch(e){CUR=null;me.worker?.terminate();SLICE_END=Infinity;done(e);return}
   SLICE_END=Infinity;if(r.done){CUR=null;me.worker?.terminate();done(null);return}
   if(typeof r.value==='function'){me.idleFrom=0;r.value(step);return}
   me.idleFrom=performance.now();
   // carry straight on (the browser still draws and scrolls between pieces), but every third piece also wait for a frame to be drawn,
   // so no browser can put off drawing for long (not when the tab is hidden: frames don't come then)
   if(document.hidden||++me.n%3)nextTick(step);else{let k=0;const go=()=>{if(!k){k=1;nextTick(step)}};try{requestAnimationFrame(go)}catch(e){}setTimeout(go,50)}};
  step()};
 const STOPB='<button type="button" class="bcstop" data-k="stop">Stop</button>';let SKIPT='',PIDX=-1;
 let SRC0=null,SRCN=null,QNB='',SMSW=null,SPART=false,HELD=null;const MKMAX=16;
  // "What can I make right now?": Anything, or only what your Main can become (MKMAIN); MKVER = most results it double-checks in one go
  let MKMAIN=false;try{MKMAIN=localStorage.getItem('dw2-mkmain')==='1'}catch(e){}const MKVER=60;
 const mainCheck=()=>{if(!LAST||!LAST.goal||LAST.mk||DONE.size||out.querySelector('.bcnomain'))return;const M=[...own.querySelectorAll('.bcrow')].filter(r=>r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked&&r.querySelector('.bnm').value.trim());if(!M.length)return;const U=new Set(Object.values(LAST.row||{}));if(M.some(r=>U.has(r)))return;
   if(LAST.src){out.insertAdjacentHTML('afterbegin',`<div class="bcw bcnomain"><b>This saved route doesn&rsquo;t use your Main (${E_(M.map(r=>r.querySelector('.bnm').value).join(', '))})</b>, because it was planned before you marked it. Press <b>Find Route</b> to plan one that does.</div>`);return}
   out.insertAdjacentHTML('afterbegin',`<div class="bcw bcnomain"><b>This route doesn&rsquo;t use your Main (${E_(M.map(r=>r.querySelector('.bnm').value).join(', '))}).</b> That shouldn&rsquo;t happen. Please press <b>Report a problem</b>.</div>`)};
  function solve(mode,fix,mkr){if(!solve._retry)window.__rpStart?.(mode,fix,mkr);if(solve._retry)solve._retry=false;else{HELD=null;solve._end=null;solve._deep=null;solve._last=null;solve._why=null;solve._from=performance.now();window.__bcLowCL=false;window.__bcMainOnly=false;window.__bcCEon=false}solve._args=[mode,fix,mkr];SRC0=LAST&&LAST.src||null;TABTOK++;LASTRES=null;mode=mode==='make'?'make':undefined;clearTimeout(solve._t);PTOK++;cancelRun();solve._pend=true;
  out.innerHTML='<div class="bcl bwait">'+SPIN+'Finding a route&hellip; '+STOPB+'</div>';busy(true,'Searching&hellip;');if(window.__bcUsed)__bcUsed(null);if(window.__bcStart)__bcStart();
  solve._t=setTimeout(()=>{solve._pend=false;NEXTP=null;try{BASE_LSIG=sigList()}catch(e){}let g;try{g=solveNow(mode,fix,mkr)}catch(e){out.innerHTML='<div class="bcw">Something went wrong finding that route.</div>';busy(false);throw e}
   drive(g,(err,why)=>{window.__rpEnd?.(err,why);if(KEEPY)setTimeout(restoreY,90);
    // Stop while looking for Best stats: keep the fastest route already shown
    if(why==='changed'&&SPART&&LAST){SPART=false;out.querySelectorAll('.bsmwait').forEach(x=>x.remove());out.insertAdjacentHTML('afterbegin','<div class="bcw">You changed your settings, so the search stopped. The route below is from before the change. Press <b>Find Route</b> to search again.</div>');busy(false);return}
    if((why==='cancel'||why==='kept')&&SPART&&LAST){SPART=false;out.querySelectorAll('.bsmwait').forEach(x=>x.remove());out.insertAdjacentHTML('afterbegin',why==='kept'?'<div class="bcl bsmn">Search stopped. Showing the best completed recommendation so far.</div>':HELD?'<div class="bcl bsmn"><b>Search stopped.</b> This route works, but a shorter one may exist.</div>':'<div class="bcl bsmn">Stopped before the Best stats route was found. This is the fewest-steps route.</div>');busy(false);return}
    SPART=false;
    if(why==='cancel'||why==='changed'){LAST=null;out.innerHTML=`<div class="bcw">${why==='cancel'?'Search stopped.':'Search stopped because you changed your settings.'} Press <b>Find Route</b> to search again.</div>`;busy(false);return}
    if(err){LAST=null;out.innerHTML='<div class="bcw">Something went wrong finding that route.</div>';busy(false);setTimeout(()=>{throw err});return}
    setTimeout(staleCheck,0);setTimeout(mainCheck,0);let more=false;try{if(QNOTE){const sm=out.querySelector('.bcsum');if(sm)sm.insertAdjacentHTML('afterend',QNOTE)}if(NEXTP){if(NEXTP.kind==='long'){const sm=out.querySelector('.bcsum');if(sm)sm.insertAdjacentHTML('afterend','<div class="bcl bcopts" hidden></div>')}more=startProbes(NEXTP)}}catch(e){busy(false);throw e}if(!more){busy(false);startTabs()}})},30)}
 out.addEventListener('click',e=>{const b=e.target.closest('button[data-k="repl"]');if(!b||!LAST||!ACTIVE_SAVE)return;LAST.src=ACTIVE_SAVE;pjKeep(false);const w=b.closest('.bcrepl');if(w)w.innerHTML=`Saved: &ldquo;${E_(ACTIVE_SAVE)}&rdquo; now follows this route.`});
 out.addEventListener('click',e=>{const b=e.target.closest('.bcstop');if(!b)return;
  if(b.dataset.k==='skip'){if(+b.dataset.i!==PIDX)return;if(CUR&&PROBE)cancelRun();else SKIPT=PTOK+':'+PIDX;return}
  // Stop: also works in the moment before the search has started
  if(solve._pend){clearTimeout(solve._t);solve._pend=false;PTOK++;LAST=null;out.innerHTML='<div class="bcw">Search stopped. Press <b>Find Route</b> to search again.</div>';busy(false);return}
  if(CUR&&SPART&&CUR.keep&&CUR.sig===sigSet()){
   const c=CUR;
   if(c.keep()){
    CUR=null;c.worker?.terminate();try{c.g.return()}catch(e){}
    c.done(null,'kept');return;
   }
  }
  cancelRun()});
 let QNOTE='';
 // quick test searches after a search stops (or finds a very long route): each one changes one setting, searches on a small budget,
 // and only options that really found a route are offered, as one-click buttons
 let PROBE=null,NEXTP=null,PTOK=0,LASTOVER=null;
 // run one test search with changed settings (the page itself is never changed); cb(result or null), or cb(null,true) when cancelled
 const probeRun=(apply,cb)=>{let a;try{a=apply()}catch(e){cb(null,null);return}const q0=QNOTE,me=Object.assign({},a,{res:null,rows:a.rows||null,sel:a.sel||null});PROBE=me;let g;
  try{g=solveNow()}catch(e){PROBE=null;QNOTE=q0;cb(null);return}
  drive(g,(err,why)=>{if(err&&window.console)console.error(err);const r=err?null:me.res;if(PROBE===me)PROBE=null;QNOTE=q0;cb(why?null:r,why||null)})};
 const UBX=()=>document.getElementById('bcub');
 const bankN=()=>window.DWB?DWB.get().filter(x=>x.use!==false).length:0;
 const P_CATCH=()=>({cc:true,cu:true});
 const fakeRow=x=>{const v={'.bnm':{value:x.n},'.bdp':{value:String(x.dp||0)},'.blv':{value:x.lv!=null?String(x.lv):''},'.bml':{value:x.ml!=null?String(x.ml):''},'.bqy':{value:x.q!=null?String(x.q):''},'.bnu':{checked:false},'.bmu':{checked:false},'.bmn':{checked:false},'.bfd':{checked:false}};return {querySelector:c=>v[c]||{value:'',checked:false},_bid:x.id,_mv:(x.mv||[]).slice(),_hm:(x.hm||[]).slice(),_bl:x.bl||1,_fake:1}};
 const P_BANK=()=>{const dom=[...own.querySelectorAll('.bcrow')],ids=new Set(dom.map(r=>r._bid).filter(Boolean));return {rows:dom.concat(DWB.get().filter(x=>x.use!==false&&!ids.has(x.id)).map(fakeRow)).slice(0,BCMAX)}};
 const P_DROP=mv=>()=>({sel:MSEL.filter(x=>x!==mv)});
 const hardMove=()=>{const SO={Rookie:0,Champion:1,Ultimate:2,Mega:3};return MSEL.slice().sort((a,b)=>SO[MVI[b][1]]-SO[MVI[a][1]])[0]};
 const dnaTxt=r=>`${r.dna} DNA${r.dna==1?'':'s'}${r.acq?`, ${r.acq} catch${r.acq==1?'':'es'}`:''}`;
 function startProbes(info){const tok=++PTOK;if(!info)return false;
  const opts=[];if(!info.noCatches&&!(CC.checked&&CU.checked))opts.push({k:'cc',label:'Catch Champions + Ultimates',st:'catching Champions + Ultimates',ap:P_CATCH});
  if(!UBX().checked&&bankN())opts.push({k:'ub',label:'Use my DigiBank',st:'your DigiBank',ap:P_BANK});
  if(info.kind==='stop'&&!window.__bcNoSk&&T.value.trim()&&!routeRules().any)opts.push({k:'nosk',label:'Find a route anyway (it won&rsquo;t reach its own new move level)',st:'without its own new move',ap:()=>({nosk:true})});
  if(info.kind==='stop'&&MSEL.length){const m=hardMove();opts.push({k:'drop',mv:m,label:`Leave out ${m}`,st:`without ${String(m).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}`,ap:P_DROP(m)})}
  const box=()=>out.querySelector('.bcopts');let i=0;const found=[];
  const step=()=>{if(tok!==PTOK)return;if(!box()){busy(false);return}if(i>=opts.length){fin();busy(false);startTabs();return}const o=opts[i++];
   busy(true,'Checking&hellip;');PIDX=i;const b=box();b.hidden=false;b.innerHTML=`<small class="bcchk">${SPIN}Checking other options&hellip; (${i} of ${opts.length}: ${o.st})</small> <button type="button" class="bcstop" data-k="skip" data-i="${i}">Skip</button>`;
   afterPaint(()=>{if(tok!==PTOK)return;if(SKIPT===tok+':'+i){SKIPT='';setTimeout(step,20);return}probeRun(o.ap,(r,stopped)=>{if(stopped){if(tok!==PTOK)return;if(stopped==='cancel'){setTimeout(step,20);return}const b=box();if(b)b.remove();busy(false);return}if(r&&(info.kind==='stop'||r.dna<=info.dna-3))found.push({...o,r});setTimeout(step,20)})})};
  const fin=()=>{const b=box();if(!b)return;b.dataset.done='1';
   // a much longer option isn't worth offering next to a short one
   if(found.some(o=>o.r.dna<=12)){for(let j=found.length-1;j>=0;j--)if(found[j].r.dna>12)found.splice(j,1)}found.sort((a,b)=>a.r.dna-b.r.dna);
   if(info.kind==='stop')b.innerHTML=found.length?`<b>Try:</b> ${found.map(o=>`<button type="button" class="bcopt bmkc2" data-opt="${o.k}"${o.mv?` data-mv="${o.mv.replace(/"/g,'&quot;')}"`:''}>${o.label}</button> <small>&rarr; about ${dnaTxt(o.r)}</small>`).join(' ')}`:`<b>Try:</b> ${info.par?(bankN()&&!UBX().checked?'':'add more of the Digimon you own to the list, or ')+'search for a Digimon it digivolves from first.':'add more of the Digimon you own to the list.'}`;
   else{const o=found.sort((a,b)=>a.r.dna-b.r.dna)[0];b.innerHTML=o?`<b>Shorter with ${o.k==='cc'?'Champion + Ultimate catches':'your DigiBank'}:</b> about ${dnaTxt(o.r)} <button type="button" class="bcopt bmkc2" data-opt="${o.k}">Switch</button>`:'';b.hidden=!o}};
  setTimeout(step,30);return true}
 out.addEventListener('click',e=>{const b=e.target.closest('.bcopt');if(!b)return;const o=b.dataset.opt;if(o==='mklist'){solve('make');out.scrollIntoView({block:'nearest'});return}
  if(o==='cc'){[CC,CU].forEach(x=>{if(!x.checked){x.checked=true;x.dispatchEvent(new Event('change',{bubbles:true}))}})}
  else if(o==='ub'){const u=UBX();if(!u.checked){u.checked=true;u.dispatchEvent(new Event('change',{bubbles:true}))}}
  else if(o==='drop'){MSEL=MSEL.filter(x=>x!==b.dataset.mv);mvRen()}
  else if(o==='nosk'){window.__bcNoSk=1}
  // same as pressing Search, started directly so it never depends on the button being unlocked yet
  ACTIVE_SAVE=null;solve()});

 // ---- Route options: other good routes next to the fewest-steps one, and similar routes. Each is a full search with some settings changed;
 // picking one searches again with those settings (VAR), so the steps, diagram and "I got it" all work as usual.
 let VAR=null,TABS=null,LASTRES=null,TABTOK=0,SMPICK=null,SMALT=null,SMCUR=null,KEEPY=null,SWAPS=null,STEPSW=null,STEPL=[];
 const holdY=(el,sel)=>{if(!el)return;KEEPY={sel,y:el.getBoundingClientRect().top};out.style.minHeight=out.offsetHeight+'px'};
 const restoreY=()=>{const k=KEEPY;KEEPY=null;out.style.minHeight='';if(!k)return;const el=out.querySelector(k.sel)||out.querySelector('.bcsum');if(el)window.scrollBy(0,el.getBoundingClientRect().top-k.y)};
 const rowK=r=>{const e=r.querySelector('.bnm');return e&&e.value.trim()?key(e.value):null};
 const nockAll=x=>x&&x.size?new Set([...NOCK,...x]):NOCK;
 const STL=['Rookie','Champion','Ultimate','Mega'],RORD={fs:0,fc:1,own:2,nr:3,ml:4,sim:5,swap:5,avoid:5};
 // Fewest steps also counts: training a DNA parent (TW per level: 25 levels = 1 DNA Digivolve) and Ultimate / Mega moves lost (VP each, = 2 DNA)
 const TW=40,VP=2000;
 const RVAR=[{k:'fs',nm:'Fewest steps',v:{}},{k:'fc',nm:'Fewest catches',v:{w:[20000,20000,20000,20000]}},{k:'own',nm:'Only yours',v:{noc:true}},{k:'nr',nm:'No Ultimate/Mega catches',v:{cu:false,cm:false},when:()=>CU.checked||CM.checked}];
 const rSum=r=>{const nc=r.cat.reduce((a,c)=>a+c[2],0),ex=r.acq-nc,c=!r.acq?'no catches':nc&&r.cat.length<=3?'catch '+r.cat.map(([k,st,n])=>`${n>1?n+'&times; ':''}${DISP(k)} (${STL[st]})`).join(', ')+(ex>0?` + ${ex} more of yours`:''):`${r.acq} to get`;
  return `${r.dna} DNA &middot; ${r.lv} level-up${r.lv==1?'':'s'}${r.mg?` (${r.mg} to a Mega)`:''} &middot; ${c} &middot; DP ${r.d>=CAP?r.d+'+':r.d} &middot; Max level ${JOGK.has(r.k)?'up to ':''}${r.m}${r.vl?` &middot; <span class="bvl">loses Ultimate/Mega moves</span>`:''}`};
 // the work a route takes, counted the way Fewest steps counts it: a DNA 1, training up to a Mega 2, a catch 2.5 to 3.5
 const work=r=>{const nc=r.cat.reduce((a,c)=>a+c[2],0);return r.dna+(r.lv||0)*10*TW/1000+(r.tr||0)*TW/1000+(r.vl||0)*VP/1000+r.cat.reduce((a,c)=>a+c[2]*[2.5,2.5,3,3.5][c[1]],0)+2.5*Math.max(0,r.acq-nc)};
 const shorter=r=>{const f=TABS&&TABS.list.find(x=>x.k==='fs');if(!f||f.res===r)return false;return work(r)<work(f.res)-0.5};
 const SHB='<span class="bdpb bshort" title="Less work than the Fewest steps route, counted the same way: a DNA Digivolve 1, training up to a Mega 2, a catch 2.5 to 3.5.">shorter</span>';
 const tabsHTML=()=>{const L=TABS.list,cur=TABS.cur,many=L.length>1;
  return `<div class="brtabs"><div class="brth"><b>Route options</b> ${TABS.busy?`<small class="bcchk">${SPIN}Looking for other routes&hellip;</small>`:`<small>${many?`${L.length} different routes. Pick the one you like; the steps and diagram below follow it.`:'No other kind of route came out different.'}</small>`}</div>`+
   (many?`<div class="brtl" role="tablist">${L.map((t,i)=>`<button type="button" class="brt${t.id===cur?' on':''}" role="tab" aria-selected="${t.id===cur}" data-rt="${i}"><b>${t.nm}${shorter(t.res)?' '+SHB:''}</b><small>${rSum(t.res)}</small></button>`).join('')}</div>`:'')+
   `<div class="brsim"><button type="button" class="qbtn bsimb"${TABS.busy?' disabled':''}>Similar routes</button><div class="bsimp"${TABS.simOpen?'':' hidden'}>${TABS.simHTML||''}</div></div></div>`};
 const showTabs=()=>{const o=out.querySelector('.brtabs');if(o)o.remove();if(!TABS)return;const sm=out.querySelector('.bcsum');if(sm)sm.insertAdjacentHTML('beforebegin',tabsHTML())};
 const varOf=t=>Object.assign({id:t.id,k:t.k,nm:t.nm,v:t.v,t:T.value},t.v);
 // open the route with one swapped partner as its own route tab (a Swap one partner card, or a partner in a step's list)
 function openSwap(c,el,sel){const cur=TABS&&TABS.list.find(x=>x.id===TABS.cur);if(!c||!cur)return;const base=cur.k==='swap'?cur.base:cur;
  const t={id:'swap:'+c.s+':'+c.kr+'>'+c.x+(c.own?'y':''),k:'swap',nm:`${DISP(c.x)} for ${DISP(c.kr)}`,base,v:Object.assign({},base.v,{swap:{k:c.k,kk:c.kk,kr:c.kr,x:c.x,own:c.own,s:c.s}}),res:c.res};
  TABS.list=TABS.list.filter(x=>x.k!=='swap'&&x.k!=='sim');TABS.list.push(t);if(el)holdY(el,sel||'.brtabs');VAR=varOf(t);TABS.cur=t.id;TABS.simHTML=null;TABS.simOpen=false;ACTIVE_SAVE=null;solve()}
 // every Digimon a DNA Digivolve (incl. DP swaps) or a level-up can give: a target outside this has no route
 let MKSET=null;function MAKEABLE(){if(MKSET)return MKSET;const S=new Set();Object.keys(RT).forEach(a=>Object.values(RT[a]).forEach(r=>S.add(r)));
  Object.keys(ST).forEach(k=>{const w=swOf(CNAME[k]||TNAME[k]||k);if(w)S.add(KEY(w.t));(DEK[k]||[]).forEach(e=>S.add(e.k))});JOGK.forEach(k=>S.add(k));return MKSET=S}
 // "Not this one": the route again without a Digimon (adds to the ones already left out on this tab). Only for this search: Find Route starts fresh.
 function openAvoid(k,el){const cur=TABS&&TABS.list.find(x=>x.id===TABS.cur);if(!cur)return;const base=cur.k==='avoid'?cur.base:cur,xs=[...new Set([...((cur.v&&cur.v.xs)||[]),k])];
  const t={id:'avoid:'+xs.join(','),k:'avoid',nm:'Without '+xs.map(DISP).join(', '),base,v:Object.assign({},base.v,{xs}),res:cur.res};
  TABS.list=TABS.list.filter(x=>x.k!=='avoid'&&x.k!=='swap'&&x.k!=='sim');TABS.list.push(t);if(el)holdY(el,'.brtabs');VAR=varOf(t);TABS.cur=t.id;TABS.simHTML=null;TABS.simOpen=false;ACTIVE_SAVE=null;solve()}
 function startTabs(){
  if(!LAST||!LASTRES||SMC.checked||LAST.mk){TABS=null;return}
  const sg=sigNow(),curId=VAR?VAR.id:'fs';
  if(TABS&&TABS.sig===sg&&TABS.t===T.value){TABS.cur=curId;TABS.busy=false;const t=TABS.list.find(x=>x.id===curId);if(t){t.res=LASTRES;const d=TABS.list.find(x=>x!==t&&(x.res.sig===t.res.sig||rSum(x.res)===rSum(t.res)));if(d){TABS.list=TABS.list.filter(x=>x!==t);TABS.cur=d.id}}showTabs();return}
  const tok=++TABTOK,cur={id:curId,k:VAR?VAR.k:'fs',nm:VAR?VAR.nm:'Fewest steps',v:VAR?VAR.v:{},res:LASTRES};
  TABS={sig:sg,t:T.value,cur:curId,list:[cur],busy:true,sims:[]};showTabs();
  const base=VAR&&VAR.k==='sim'?VAR.v:{};
  const todo=RVAR.filter(x=>x.k!==cur.k&&(!x.when||x.when())).map(x=>({id:x.k,k:x.k,nm:x.nm,v:Object.assign({},base,x.v)}));
  let mlBest=null,mlTries=0;
  const add=t=>{if(!t.res||TABS.list.some(x=>x.res.sig===t.res.sig||rSum(x.res)===rSum(t.res)))return;TABS.list.push(t);TABS.list.sort((a,b)=>RORD[a.k]-RORD[b.k])};
  const next=()=>{if(tok!==TABTOK||!TABS)return;let t=todo.shift();
   // highest Max level: ask for one more than the best so far, twice at most
   if(!t&&mlTries<2){const best=Math.max(...TABS.list.map(x=>x.res.m),mlBest?mlBest.res.m:0);if(best>0){mlTries++;t={id:'ml',k:'ml',nm:'Highest Max level',v:Object.assign({},base,{tm:best+1}),ml:1}}}
   if(!t){if(mlBest)add(mlBest);TABS.busy=false;showTabs();return}
   probeRun(()=>Object.assign({full:true},t.v),(r,why)=>{if(tok!==TABTOK||!TABS)return;if(why){TABS.busy=false;showTabs();return}
    t.res=r;if(t.ml){if(r&&r.m>=t.v.tm){t.v=Object.assign({},t.v,{tm:r.m});mlBest=t}else mlTries=2}else{add(t);showTabs()}setTimeout(next,20)})};
  setTimeout(next,30)}
 // Similar routes: the swaps that give the same result at each DNA step, and routes at most one DNA longer without one of the route's Digimon
 function runSim(p){const cur=TABS.list.find(x=>x.id===TABS.cur);if(!cur)return;const tok=TABTOK;
  // swaps that still give a working route, checked step by step; the first few as cards, the rest behind a button
  const SW=(SWAPS&&SWAPS.o)||[],swN=6;TABS.swl=SW;
  const swCard=(c,i)=>`<button type="button" class="brt bswc" data-sw="${i}"${i>=swN?' hidden':''}><b>${DISP(c.x)} <small class="bswy">${c.own?'yours':c.via?'from a '+DISP(c.via):'get'}</small> instead of ${DISP(c.kr)}</b><small>to make ${DISP(c.k)} &middot; ${rSum(c.res)}</small></button>`;
  const head=`<div class="bsimh">Swap one partner <small>another Digimon that makes the same result at one DNA step. Each one is checked against the whole route.</small></div>`+
   (SW.length?`<div class="brtl">${SW.map(swCard).join('')}</div>${SW.length>swN?`<button type="button" class="qbtn bswm">Show ${SW.length-swN} more</button>`:''}`:'<div class="bcl">No single swap gives a working route.</div>')+
   (SWAPS&&SWAPS.bad?`<div class="bcl">${SWAPS.bad} other swap${SWAPS.bad==1?'':'s'} make${SWAPS.bad==1?'s':''} the same Digimon at a step but break${SWAPS.bad==1?'s':''} a later one (DP, Max level, moves or Digimon you don&rsquo;t have), so ${SWAPS.bad==1?'it isn&rsquo;t':'they aren&rsquo;t'} shown.</div>`:'')+
   `<div class="bsimh">Close routes <small>at most about one DNA Digivolve more work than this one, each leaving out one Digimon of it</small></div>`;
  const ks=[...cur.res.cat.map(c=>c[0]),...cur.res.own].filter((k,i,a)=>a.indexOf(k)===i).slice(0,6);
  const found=[];let i=0;
  const list=()=>found.length?found.map(f=>`<button type="button" class="brt bsim" data-si="${f.si}"><b>Without ${DISP(f.x)}${shorter(f.res)?' '+SHB:''}</b><small>${rSum(f.res)}</small></button>`).join(''):'';
  const fin=()=>{TABS.simHTML=head+(found.length?`<div class="brtl">${list()}</div>`:'<div class="bcl">No close route without one of these Digimon.</div>');const q=out.querySelector('.bsimp');if(q)q.innerHTML=TABS.simHTML};
  const step=()=>{if(tok!==TABTOK||!TABS)return;const q=out.querySelector('.bsimp');if(!q)return;if(i>=ks.length){fin();return}const x=ks[i++];
   q.innerHTML=head+`<div class="brtl">${list()}</div><small class="bcchk">${SPIN}Checking ${i} of ${ks.length}: without ${DISP(x)}&hellip;</small>`;
   const v=Object.assign({},cur.v,{exK:new Set([...(cur.v.exK||[]),x])});
   afterPaint(()=>probeRun(()=>Object.assign({full:true},v),(r,why)=>{if(tok!==TABTOK||!TABS)return;if(why){fin();return}
    if(r&&work(r)<=work(cur.res)+1.5&&!TABS.list.some(t=>t.res.sig===r.sig||rSum(t.res)===rSum(r))&&!found.some(f=>f.res.sig===r.sig||rSum(f.res)===rSum(r))&&!(TABS.swl||[]).some(c=>rSum(c.res)===rSum(r))){const si=TABS.sims.length;TABS.sims.push({id:'sim'+si,k:'sim',nm:'Without '+DISP(x),v,res:r});found.push({si,x,res:r})}
    setTimeout(step,20)}))};
  if(!ks.length){TABS.simHTML=head+'<div class="bcl">This route uses none of your Digimon or catches to leave out.</div>';p.innerHTML=TABS.simHTML;return}
  step()}
 out.addEventListener('click',e=>{
  const rb=e.target.closest('[data-smr]');if(rb){if(rb.dataset.smr===SMCUR)return;holdY(rb.closest('.bsm'),'.bsm');SMPICK={k:rb.dataset.smr,t:T.value};ACTIVE_SAVE=null;solve();return}
  const sb=e.target.closest('.bsimb');if(sb&&TABS&&!TABS.busy){const p=out.querySelector('.bsimp');if(!p)return;TABS.simOpen=p.hidden;p.hidden=!p.hidden;if(!p.hidden&&!TABS.simHTML)runSim(p);return}
  const mb=e.target.closest('.bswm');if(mb){const p=mb.closest('.bsimp');p.querySelectorAll('.bswc[hidden]').forEach(x=>x.hidden=false);mb.remove();TABS.simHTML=p.innerHTML;return}
  const smb=e.target.closest('.bssm');if(smb){const h=smb.previousElementSibling;if(h)h.hidden=false;smb.remove();return}
  const avb=e.target.closest('[data-avoid]');if(avb){openAvoid(avb.dataset.avoid,out.querySelector('.brtabs'));return}
  const ssw=e.target.closest('[data-ssw]');if(ssw){const c=STEPL[+ssw.dataset.ssw];if(c)openSwap(c,out.querySelector('.brtabs'),'.brtabs');return}
  const b=e.target.closest('.brt');if(!b||!TABS)return;
  if(b.dataset.sw!=null){const c=(TABS.swl||[])[+b.dataset.sw];if(c)openSwap(c,b.closest('.brtabs'),'.brtabs');return}
  let t=b.dataset.si!=null?TABS.sims[+b.dataset.si]:TABS.list[+b.dataset.rt];if(!t||t.id===TABS.cur)return;
  if(t.k==='sim'&&!TABS.list.includes(t)){TABS.list=TABS.list.filter(x=>x.k!=='sim');TABS.list.push(t)}
  holdY(b.closest('.brtabs'),'.brtabs');VAR=t.k==='fs'?null:varOf(t);TABS.cur=t.id;TABS.simHTML=null;TABS.simOpen=false;ACTIVE_SAVE=null;solve()});
 function* solveNow(mode,fix,mkr){
  // the exact search gets the first part of the time; with a long Digimon list it rarely finishes, so the quicker searches get more
  setJog(mode!=='make'&&!mkr?key(T.value):null);
  const MKR=!PROBE&&mode!=='make'&&mkr||null, rules=routeRules();
  const targeted=mode!=='make'&&!MKR, bestMode=targeted&&rules.best, highest=targeted&&rules.highest&&!JGON;
  // Keep Max EL in the state. Only levels actually trained can unlock forms or moves.
  const trainLimit=bestMode&&SMP.value!=='ml'?bsLv():0;
  const trained=(max,start)=>trainLimit?Math.min(max,Math.max(start,trainLimit)):max;
  const growthEnd=k=>k==='armageddemon'?51:ST[k]*10+11;
  // The level a Digimon has before any training. A form reached by digivolving is
  // never below its own stage, whatever level its first form started at.
  const startEL=(s,how)=>{
    const floor=1+10*ST[s.slice(0,s.indexOf('|'))];
    while(how[s]?.t==='evo')s=how[s].from;
    return Math.max(floor,have[s]?.lv||(s.includes('|L')?Number(/\|L(\d+)/.exec(s)?.[1]):0)||1+10*ST[s.slice(0,s.indexOf('|'))]);
  };
  const partnerEL=(main,other,floor,mq,oq)=>{
    if(other<main)return other;
    const equal=mq!=null&&oq!=null&&mq>=oq;
    const stop=equal?main:main-1;
    return floor<=stop?stop:0;
  };
  const OV=PROBE||(targeted&&!bestMode&&VAR&&VAR.t===T.value&&VAR)||{};
  const NOC=!targeted||!!OV.noc||rules.noCatches;
  const NOCK=nockAll(OV.exK),ROWS=PROBE&&PROBE.rows||[...own.querySelectorAll('.bcrow')].filter(r=>!(OV.exK&&OV.exK.has(rowK(r)))),RESX0=resExcl(),MS=MKR?[]:PROBE&&PROBE.sel||MSEL,CCk=OV.cc!=null?OV.cc:CC.checked,CUk=OV.cu!=null?OV.cu:CU.checked,CMk=OV.cm!=null?OV.cm:CM.checked;
  const P1=PROBE&&!PROBE.full?500:MS.length>5?3500:own.querySelectorAll('.bcrow').length>24?2000:2500;GS=0;let HARD=VNOW()+P1,SAFEHIT=false,WGT=1,SUMH=false,FAST=false;IDLE=0;// One limit covers the whole request, including the automatic second tries.
  let SAFE=!PROBE&&solve._end||performance.now()+90000;
  const started=!PROBE&&solve._from||performance.now();
  // When a simpler second try exists, the first one leaves it 30 seconds.
  let kept=0;
  const canRetry=()=>SAFE+kept+IDLE-performance.now()>3000;
  const again=()=>{solve._end=SAFE+kept+IDLE;solve._retry=true;setTimeout(()=>solve(...solve._args),0)};
  const elapsed=()=>{
   const wait=out.querySelector('.bwait');
   if(!wait||!CUR||PROBE)return;
   const seconds=Math.floor((performance.now()-started)/1000);
   if(seconds<1)return;
   let timer=wait.querySelector('[data-elapsed]');
   if(!timer){timer=document.createElement('span');timer.dataset.elapsed='';wait.append(timer)}
   timer.textContent=' · '+seconds+'s';
   if(seconds>=15&&!wait.querySelector('[data-extend]')){
    const btn=document.createElement('button');btn.type='button';btn.className='qbtn';btn.dataset.extend='';
    btn.textContent='Extend time limit by 60s';
    btn.onclick=()=>{
     if(!CUR||CUR.timer!==elapsed)return;
     SAFE+=60000;CUR.worker?.postMessage({extend:60000});
     btn.disabled=true;btn.textContent='Time limit extended';
    };
    wait.append(' ',btn);
   }
  };
  if(CUR)CUR.timer=elapsed;
  let PHASE='search';let TO=false,FORCE=new Set();if(!PROBE)QNOTE='';
  let have={},bad=[],errs=[];
// Guide the packed search with spare bits. Replay every Main move by name
// before accepting a route, including moves that don't fit in those bits.
const mainRows=targeted?ROWS.filter(r=>r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked&&!RESX0.has(r._bid)&&(!window.__bcSM||window.__bcSM===(r._bid||r.querySelector('.bnm').id))):[];
const mainMoves=new Set(mainRows.length===1?mainRows[0]._mv||[]:[]);
const guided=[...mainMoves].filter(n=>MLV[MVI[n]?.[1]]>=22).sort((a,b)=>MLV[MVI[b][1]]-MLV[MVI[a][1]]);
// A saved route brings the moves it was planned with: the step names hold them in that order.
const SELF=fix&&fix.g&&!fix.keep&&mode!=='make'&&Array.isArray(fix.sel)&&fix.sel.length<=6&&fix.sel.every(m=>MVI[m])&&MS.every(m=>fix.sel.includes(m))?fix.sel:null;
const SEL=SELF?[...SELF]:[...new Set([...MS,...guided])].slice(0,6),SFULL=(1<<SEL.length)-1,LRN={};
  // Ultimate / Mega moves: two hidden move bits after the picked moves (VU, VM). An Ultimate learns "an Ultimate move" at EL 22, a Mega "a Mega move" at EL 32;
  // they pass on in DNA like any move and are lost when a parent still has them on its "to learn" list. Never required, only counted as work when lost.
  const VMON=mode!=='make'&&SEL.length<=6,VU=SEL.length,VM=SEL.length+1,VMASK=VMON?(1<<VU)|(1<<VM):0;SKW=Math.max(4,SEL.length+(VMON?2:0));SKM=(1<<SKW)-1;SKS=1<<(2*SKW);const BIG=SEL.length>5;
  SEL.forEach((mv,i)=>{const r=MVI[mv];r[7].forEach(n=>{const k=KEY(PROP[n.toLowerCase()]||n);(LRN[k]=LRN[k]||[]).push([i,AT_ONCE[k]?.includes(mv)?999:MLV[r[1]]])})});
  // Why a requested extra Mega move can stop a route.
  const extraWhy=()=>{const L=MS.filter(m=>Object.values(AT_ONCE).some(x=>x.includes(m)));return L.length?`<br><b>${L.join(' and ')}:</b> bonus timing isn&rsquo;t confirmed. Use a Digimon that already knows ${L.length>1?'them':'it'}.`:''};
  // A new Mega's extra moves aren't counted as learned (999). A caught one knows them.
  const extraBits=k=>SEL.reduce((b,mv,i)=>AT_ONCE[k]?.includes(mv)?b|1<<i:b,0);
  if(VMON)Object.keys(ST).forEach(k=>{if(ST[k]===2)(LRN[k]=LRN[k]||[]).push([VU,22]);if(ST[k]===3)(LRN[k]=LRN[k]||[]).push([VM,32])});
  const learn=(k,m)=>{let b=0;(LRN[k]||[]).forEach(([i,l])=>{if(m>=l)b|=1<<i});return b};
  // One of yours with its moves listed knows what's on the list. A move its form teaches at a level it's already past isn't assumed.
  const ownBits=(list,k,m,lv)=>learn(k,m)&~(list?.length?learn(k,lv)&SFULL:0);
  // move rules: a DNA result inherits only the moves its parents have learned. They go on its "to learn" list and it learns them
  // at the normal move levels: a move at or below its stage one level-up after its DNA (EL 2 / 12 / 22 for a Rookie / Champion / Ultimate result),
  // a higher-stage move once it digivolves to that stage and reaches EL 12 Champion, 22 Ultimate, 32 Mega.
  // A move still on the list is lost if the Digimon is used in a DNA before then.
  // move bits: low SKW bits = learned (by the time it's trained), next SKW bits = still on its "to learn" list
  const MST=SEL.map(mv=>({Rookie:0,Champion:1,Ultimate:2,Mega:3})[MVI[mv][1]]).concat(VMON?[2,3]:[]),IL=[2,12,22,32],MLL=MST.map(x=>IL[x]);
  const UNLx=(st,m,bs)=>{let b=0;MST.forEach((x,i)=>{if(st>=x&&m>=IL[Math.max(x,bs)])b|=1<<i});return b},UNL=(st,m)=>UNLx(st,m,0);
  const evoSk=(k,m,sk)=>{const K=sk&SKM,Hd=(sk>>SKW)&SKM,uu=UNL(ST[k],m)|learn(k,m);return (K|learn(k,m)|(Hd&uu))|((Hd&~uu)<<SKW)};
  // a DNA result starts at its stage's first level (Rookie 1, Champion 11, Ultimate 21) and learns that stage's moves one level later (EL 12 / 22), so it needs that Max level, like a level-up
  const dnaSk=(k,m,a,b)=>{if(JOGK.has(k))return (a|b|(a>>SKW)|(b>>SKW)|learn(k,m))&SKM;const inh=(a|b)&SKM,uu=UNLx(ST[k],m,ST[k])|learn(k,m);return (inh&uu)|learn(k,m)|((inh&~uu)<<SKW)};
  // A parent stopped at the first EL of a stage may still have pending moves.
  // Second pass only: count waiting moves as unlearned at the three levels that teach just a part of them.
  let SAFELEARN=false;
  const learnLv=(level,max)=>SAFELEARN&&level%10>1&&level%10<5?level-level%10+1:level;
  const learnedAt=(k,level,bits,seed,from,max=0)=>{
    const st=ST[k],sure=learnLv(level,max);
    if(sure>=st*10+2)return bits&SKM;
    if(from)return (evoSk(k,sure,from())|learn(k,level))&SKM;
    if(!seed)return bits&(UNLx(st,sure,st)|learn(k,level))&SKM;
    const row=have[seed]?.rows[0];
    if(!row)return learn(k,level);
    const known=SEL.reduce((b,m,i)=>row._mv?.includes(m)?b|1<<i:b,0);
    return known|ownBits(row._mv,k,level,have[seed].lv||0)|(bits&UNLx(st,sure,Math.min(2,Math.floor(((row._bl||1)-1)/10)))&SKM);
  };
  // the stages a Digimon can still reach by level-ups alone, at its DP and Max level
  const reachSt=(k,d,m)=>{let b=ST[k];if(b<3&&m>=EVL[b])(DEK[k]||[]).forEach(e=>{if(d>=e.lo&&d<=e.hi){const r=reachSt(e.k,d,m);if(r>b)b=r}});return b};
  const reachMask=(k,d,m)=>{const s=reachSt(k,d,m);let b=0;MST.forEach((x,i)=>{if(s>=x&&m>=MLL[i])b|=1<<i});return b};
  // the final Digimon counts a carried move only if its own evolution line can still reach that move's stage and level
  const skOK=(k,d,m,sk,R)=>(((sk&SKM)|(((sk>>SKW)&SKM)&reachMask(k,d,m)))&R)===R;
  // the level-up path to the first form at a stage, for "learns it when it becomes …"
  const evoPath=(k,d,m,st)=>{const p=[];let c=k;while(ST[c]<st){const s=ST[c];if(m<EVL[s])return null;const e=(DEK[c]||[]).find(e=>d>=e.lo&&d<=e.hi&&reachSt(e.k,d,m)>=st);if(!e)return null;c=e.k;p.push(c)}return p};
  let nb=0,MB=2,FULL=0,rowsN=0,MAINON=false;
  // each Digimon you added can be used at most once. To keep the search fast, rows only get their own 'used' bit when needed (must-use, or a route tried to reuse them).
  // your Digimon that a fresh catch can replace (DP 0, a stage you catch, no level above a catch, none of the picked moves) are left out,
 // except the highest-Quality one of each kind: each one listed makes every search step slower, and big banks have dozens of them
 const ceDrop=()=>{const D=new Set();if(NOC||MKR||mode==='make')return D;
  if(window.__bcMainOnly){ROWS.forEach(r=>{if(!(r.querySelector('.bmn').checked||r.querySelector('.bmu').checked))D.add(r)});D.mo=1;return D}const best={};const NK=NOCK&&NOCK.has?NOCK:new Set();
  ROWS.forEach((r,i)=>{const v=r.querySelector('.bnm').value;if(!v.trim()||r.querySelector('.bnu').checked)return;const k=key(v);if(!k||ST[k]==null)return;const st=ST[k];
   if(r.querySelector('.bmn').checked||r.querySelector('.bmu').checked||(r.querySelector('.bfd')||{}).checked||FORCE.has(i))return;
   const d=parseInt(r.querySelector('.bdp').value)||0;if(d!==0)return;const lv=parseInt(r.querySelector('.blv').value)||0,ml=parseInt(r.querySelector('.bml').value)||0;if(!ml)return;
   const lo=[1,11,21,31][st],cl=window.__bcLowCL?lo:Math.max(lo,+(([CLS,CCS,CUS,CMS][st]||{}).value)||lo);
   const direct=(st===0||(st===1&&CCk)||(st===2&&CUk)||(st===3&&CMk))&&window.__wild&&window.__wild(k)&&!NK.has(k)&&lv<=cl&&ml<=mlAt0(st,cl);
   // or a Rookie you can catch, levelled up at DP 0 to this Digimon (the route does that itself), with a Max level at least as high
   const rl=window.__bcLowCL?1:Math.max(1,+(CLS.value)||1),rm=mlAt0(0,rl),viaR=st>0&&ml<=rm&&(RKP||(RKP=rkPaths())).has(k);
   if(!direct&&!viaR)return;
   if(SEL.some(mv=>(r._mv||[]).includes(mv)||(r._hm||[]).includes(mv)))return;
   D.add(r)});
  D.forEach(r=>{});return D};
 let CEX=null,RKP=null;const rkPaths=()=>{const R=new Set(),NK=NOCK&&NOCK.has?NOCK:new Set();Object.keys(ST).forEach(k=>{if(ST[k]!==0||!(window.__wild&&window.__wild(k))||NK.has(k))return;let c=k;for(let i=0;i<3;i++){const e=(DEK[c]||[]).find(e=>0>=e.lo&&0<=e.hi);if(!e)break;c=e.k;R.add(c)}});return R};
 // Every Digimon of yours that a route uses keeps the chance to pass on each move it knows.
 // Only marking that one as Fodder gives this up. guardOf lists those moves, guardSt their highest stage (0-3).
 const guardsOf=new WeakMap();
 const guardOf=row=>{
  if(!row||row.querySelector('.bfd')?.checked)return [];
  if(!guardsOf.has(row))guardsOf.set(row,(row._mv||[]).filter(n=>MVI[n]&&!NOPASS.has(n)));
  return guardsOf.get(row);
 };
 const guardSt=row=>window.__mvTop(guardOf(row));
 const HASG=ROWS.some(row=>!row.querySelector('.bnu').checked&&guardOf(row).length>0);
 // GUARD: the quick search keeps a Digimon that still has such moves to learn out of a DNA.
 // GX: the highest stage of moves the final Digimon can still learn. LOSS: the first move a refused route would lose.
 let GUARD=0,GX=3,LOSS=null;
 const gtag=x=>/\|g\d/.exec(x)?.[0]||'';
 const lossText=z=>`This route would lose <b>${z.name}</b>. Choose another partner or mark ${DISP(key(z.row.querySelector('.bnm').value))} as Fodder.`;
 const build=BITS=>{have={};bad=[];errs=[];nb=0;rowsN=0;let ri=0;const RESEX=RESX0;if(!CEX){CEX=ceDrop();window.__bcCEn=CEX.mo?0:CEX.size;if(!CEX.mo&&!window.__bcCEon)CEX=new Set();window.__bcCE=CEX.mo?0:CEX.size}ROWS.forEach(r=>{r._ri=ri++;if(CEX.has(r))return;const v=r.querySelector('.bnm').value;if(!v.trim())return;if(r.querySelector('.bnu').checked)return;if(r._bid&&RESEX.has(r._bid))return;if(window.__bcSM&&(!MKR||!!MKR.main)&&r.querySelector('.bmn').checked&&window.__bcSM!==(r._bid||r.querySelector('.bnm').id))return;const k=key(v);if(!k||ST[k]==null){bad.push(v);return}
   const d=Math.min(CAP,Math.max(0,parseInt(r.querySelector('.bdp').value)||0)),lv=parseInt(r.querySelector('.blv').value)||0,ml=parseInt(r.querySelector('.bml').value)||null;
   if(ml&&lv&&lv>ml)errs.push(`${DISP(k)}'s Level (${lv}) is above its Max level (${ml}).`);const qr=r.querySelector('.bqy').value.trim(),qv=qr===''?null:parseInt(qr);if(qr!==''&&!(qv>=0&&qv<=110))errs.push(`${DISP(k)}'s Quality must be a whole number from 0 to 110 (above 100 only with the Chaos +10).`);
   // A Main is a specific inventory row. Keep it separate from interchangeable copies.
  // The search already encodes the Main line in qc, so this costs no extra usage bits.
  const main=(!MKR||!!MKR.main)&&r.querySelector('.bmn').checked&&(!window.__bcSM||window.__bcSM===(r._bid||r.querySelector('.bnm').id));
  const mu=(!MKR||!!MKR.mu)&&r.querySelector('.bmu').checked,fz=FORCE.has(r._ri),mc=ml?Math.min(ML,ml):ML,kb=SEL.reduce((b,mv,i)=>(r._mv||[]).includes(mv)?b|1<<i:b,0),hb0=SEL.reduce((b,mv,i)=>(r._hm||[]).includes(mv)?b|1<<i:b,0),actual=trained(mc,lv||0),kn0=ownBits(r._mv,k,actual,lv||0)|kb|(VMON&&ST[k]===3&&actual>=22?1<<VU:0)|(hb0&UNLx(ST[k],actual,(r._bl||1)>=21?2:(r._bl||1)>=11?1:0)),hd0=hb0&~kn0,s=k+'|'+d+'|'+mc+'|'+((mu||fz||(BITS.has(r._ri)&&nb<(GUARD?28:31)-2*SKW))?1<<nb++:0)+'|'+(kn0|(hd0<<SKW))+'|'+(ml?0:1)+(!GUARD?'':guardSt(r)?'|g'+guardSt(r):r.querySelector('.bfd').checked&&r._mv?.length?'|gf':'')+(main?'|main'+r._ri:'');
  have[s]=have[s]||{n:0,lv:lv,ml:ml,mu:mu,fz:fz,rows:[],q:null,g:0};have[s].n++;have[s].g=Math.max(have[s].g,guardSt(r));if(main){have[s].mn=1;if(!ml)errs.push(`Enter ${DISP(k)}&rsquo;s Max level: a <b>Main</b> needs it, so the route can keep it the higher-level parent.`)}if(!MKR&&r.querySelector('.bfd').checked)have[s].fd=1;have[s].rows.push(r);rowsN++;if(qv!=null&&(have[s].q==null||qv>have[s].q))have[s].q=qv});
  MAINON=(!MKR||!!MKR.main)&&(mode!=='make'||MKMAIN)&&Object.keys(have).some(x=>have[x].mn);MB=Math.max(2,2**nb);FULL=0;Object.keys(have).forEach(x=>{if(have[x].mu||have[x].fz)FULL|=+x.split('|')[3]})};
  // "What can I make": every one of your Digimon gets its own bit, so the list can't use one Digimon twice.
  // Bits go by row position (_ri), which counts empty rows too, so give every row position a bit, not just the first rowsN.
  // Up to 16 Digimon (about 11 s: any Champion+ can be a parent, digivolved or not); with more the list can't track them all and says so.
  build(new Set());if(mode==='make'&&rowsN<=MKMAX)build(new Set(ROWS.map((r,i)=>i)));
  const tk=key(T.value),warn=m=>{if(PROBE)return;out.innerHTML=`<div class="bcw">${m}</div>`};
  // RPK: the route on screen shown again after a delete or Undo (rp). These checks are for a new search: they must not clear that route (it stays, as below)
  // Also for the check that follows such a redraw (keep+fill with back.rp: a Digimon put back with Undo offered to its "Get" step). It has no rp itself,
  // so it keeps its own way: it works the Digimon in, or leaves the route as it was.
  const RPK=!!(fix&&(fix.rp||fix.keep&&fix.fill&&fix.back&&fix.back.rp)&&LAST&&LAST.goal&&LAST.how&&LAST.have);
  if(bad.length&&!RPK)return warn(`I don't recognise ${bad.map(b=>'"'+b+'"').join(', ')}. Pick names from the dropdown.`);
  if(errs.length&&!RPK)return warn(errs.join('<br>'));
  if(!Object.keys(have).length&&!RPK)return warn(resExcl().size?`All your Digimon are left out because your saved plans use them. Tick <b>Use reserved Digimon</b> to let the search use them.`:'Add at least one Digimon you have.');
  const anyT=targeted&&rules.any;if(anyT&&!SEL.length&&!RPK)return warn('Pick at least one move for &ldquo;Any Digimon is fine&rdquo;, or untick it.');
  if(!tk&&!anyT&&mode!=='make'&&!RPK)return warn('Pick the Digimon you want from the dropdown.');
  if(!RPK&&tk&&!anyT&&mode!=='make'&&FUSK.has(tk)&&!Object.keys(have).some(s=>s.split('|')[0]===tk)){const fn=Object.keys(FUS).find(n=>n.toLowerCase()===tk),fu=FUS[fn];return warn(`<b>${fn} comes from a Fusion</b> at the Digivolver: ${fu.f} (Lv 31+) and ${fu.i}. The DNA Chain doesn't plan fusions: make a ${fu.f} here, fuse it in game, then add it to your Digimon.`)}
  if(!RPK&&JGON&&bestMode&&!Object.keys(have).some(s=>s.split('|')[0]===tk))return warn(`<b>Best stats can&rsquo;t plan ${DISP(tk)} yet.</b> A Jogress keeps the higher of each stat, so it needs its own way of comparing routes. Choose <b>Fewest steps</b> instead.`);
  if(!RPK&&tk&&!anyT&&mode!=='make'&&!MAKEABLE().has(tk)&&!Object.keys(have).some(s=>s.split('|')[0]===tk)){const tn=DISP(tk)===tk?T.value.trim():DISP(tk);return warn(`<b>${tn} can&rsquo;t be made.</b> No DNA Digivolve or level-up on this site gives ${tn}, so there is no route to it.`)}
  // a Main has to be able to take part in a DNA: a Rookie needs to digivolve first (Max level 11+)
  if(MAINON){const MS=Object.keys(have).filter(x=>have[x].mn),bad2=MS.filter(x=>{const q=x.split('|');return ST[q[0]]===0&&(+q[2]<EVL[0]||!(DEK[q[0]]||[]).some(e=>+q[1]>=e.lo&&+q[1]<=e.hi))});
   if(bad2.length===MS.length&&!RPK)return warn(`<b>${bad2.map(x=>DISP(x.split('|')[0])).join(', ')} can&rsquo;t be a Main here.</b> ${bad2.length>1?'They are Rookies':'It&rsquo;s a Rookie'} with a Max level below 11, so ${bad2.length>1?'they':'it'} can&rsquo;t digivolve, and Rookies can&rsquo;t DNA Digivolve. Raise the Max level, or untick <b>Main</b>.`)}
  if(rowsN>BCMAX&&!RPK)return warn('Find route works with up to '+BCMAX+' Digimon at a time. Remove some, or untick &ldquo;Use in chain&rdquo; on some in your DigiBank.');
  const tgt=MKR?0:Math.min(ML,Math.max(0,parseInt(OV.tm!=null?OV.tm:TM.value)||0,bestMode&&SMP.value!=='ml'?bsLv():0)),skN=(SK.checked&&!OV.nosk&&!(window.__bcNoSk&&!PROBE)&&tk&&!anyT&&!MKR)?SKL[ST[tk]]:0,need0=Math.max(skN,tgt),PC=new Map(),P=s=>{let v=PC.get(s);if(!v){if(PC.size>150000)PC.clear();PC.set(s,v=s.split('|'))}return v};
  // Reuse read-only tables across searches for this request only.
  const guides=new Map();
  let common,buffers;
  const RMk=new Map();
  const prepareSearch=()=>{
   const KS=Object.keys(ST),N=KS.length,KI={};KS.forEach((k,i)=>KI[k]=i);const D1=CAP+1,M1=ML+1;
   const RTi=new Int16Array(N*N).fill(-1),isD=KS.map(k=>!!ALLK[k]);KS.forEach((a,i)=>{if(!isD[i])return;KS.forEach((b,j)=>{const r=RT[a]&&RT[a][b];if(r&&KI[r]!=null)RTi[i*N+j]=KI[r]})});
   const SWI=new Int16Array(N).fill(-1),SWT=new Int16Array(N).fill(999);KS.forEach((k,i)=>{const s=swOf(CNAME[k]||TNAME[k]||k);if(s&&KI[KEY(s.t)]!=null){SWI[i]=KI[KEY(s.t)];SWT[i]=s.dp}});
   const EV=KS.map(k=>(DEK[k]||[]).filter(e=>KI[e.k]!=null).map(e=>({j:KI[e.k],lo:e.lo,hi:e.hi,h0:e.h0,dp:e.dp})));
   const STI=KS.map(k=>ST[k]),UN=new Uint16Array(4*M1),UND=new Uint16Array(4*M1);for(let st=0;st<4;st++)for(let m=0;m<M1;m++){UN[st*M1+m]=UNL(st,m);UND[st*M1+m]=UNLx(st,m,st)}
   const LA=KS.map(k=>{const a=new Uint16Array(M1);for(let m=0;m<M1;m++)a[m]=learn(k,m);return a});
   const CEV=new Uint8Array(N*D1);KS.forEach((k,ki)=>EV[ki].forEach(e=>{for(let d=e.lo;d<=Math.min(e.hi,D1-1);d++)CEV[ki*D1+d]=1}));
   const PK=KS.map((a,i)=>{if(!isD[i])return [];const L=[];for(let j=0;j<N;j++)if(isD[j]&&(RTi[i*N+j]>=0||RTi[j*N+i]>=0))L.push(j);return L});
   return {JI:JGON&&KI[JGON]!=null?KI[JGON]:-1,JL:JGON?JOG[DISP(JGON)].lv:0,KS,N,KI,D1,M1,RTi,isD,SWI,SWT,EV,STI,UN,UND,LA,CEV,PK,EX_:KS.map(extraBits)};
  };
  const searchCore=function*(seeds,o={}){const QM_=new Map(),qLine=i=>{if(QM_.has(i))return QM_.get(i);const q=qLine0(i);QM_.set(i,q);return q},qLine0=i=>{const z=how.get(i);if(z.sid)return have[z.sid]?.q;if(z.t==='evo')return qLine(z.from);const A=dec(z.a),B=dec(z.b);if(A[6])return qLine(z.a);if(B[6])return qLine(z.b);if(A[5]||B[5])return null;const a=qLine(z.a),b=qLine(z.b),la=trained(A[2],1),lb=trained(B[2],1);return la>lb?a:lb>la?b:a==null||b==null?null:Math.max(a,b)};const ANYR=anyT&&!o.tgt,TGK=o.tgt||tk,PEN=o.pen||null,QM=o.qc||null,MQ=!o.qc&&!o.nomain&&(!o.reach||!!o.mreach)&&MAINON,QX=QM||MQ,DL=Math.min(o.dl||Infinity,HARD),RQM=o.mu!=null?o.mu:FULL,RQS=o.sk!=null?o.sk:SFULL,N0=o.n0!=null?o.n0:need0;
   const {JI,JL,KS,N,KI,D1,M1,RTi,isD,SWI,SWT,EV,STI,UN,UND,LA,CEV,PK,EX_}=common??=prepareSearch();
   // gp: the highest stage of your own Digimon's moves it carries (0-3), plus 4 while it still has to learn them.
   const GD=GUARD&&Math.log2(MB)<=28-2*SKW,GK=GD?8:1,GTOP=o.gx??(o.tgt||o.reach?3:GX);
   const gLv=(lv,max)=>(SAFELEARN||lv<max)&&lv%10>1&&lv%10<5?lv-lv%10+1:lv;
   const gGot=(g,st,lv,max,born)=>st>=g&&gLv(lv,max)>=10*Math.max(g,born)+2;
   const gRS=new Map(),gEnd=(gp,k,d,lv)=>{
    if(gp<4)return true;if(o.par)return false;
    const z=k+'|'+d+'|'+lv;let v=gRS.get(z);if(v==null)gRS.set(z,v=reachSt(k,d,lv));
    return v>=(gp&3)&&lv>=10*(gp&3)+2;
   };
   const enc=(ki,d,m,mk,sk,u,qc,gp=0)=>((((((ki*D1+d)*M1+m)*MB+mk)*SKS+sk)*GK+gp)*2+u)*2+(qc?1:0);
   const dec=id=>{const qc=id%2;id=(id-qc)/2;const u=id%2;id=(id-u)/2;const gp=id%GK;id=(id-gp)/GK;const sk=id%SKS;id=(id-sk)/SKS;const mk=id%MB;id=(id-mk)/MB;const m=id%M1;id=(id-m)/M1;const d=id%D1;return [(id-d)/D1,d,m,mk,sk,u,qc,gp]};

   // DP swap: a result that a high DP changes (Gabumon -> Renamon at DP 5+ ...): SWT = DP needed, SWI = what it becomes

   const swp=(r,d)=>r>=0&&SWI[r]>=0&&d>=SWT[r]?SWI[r]:r;

   const RM=(ki,d,m)=>{const z=(ki*D1+d)*M1+m;let v=RMk.get(z);if(v==null){v=reachMask(KS[ki],d,m);RMk.set(z,v)}return v};
   // a level-up is the 10 levels of training to the next stage (EL 1-11, 11-21, 21-31), counted like other training (TW a level).
   // So digivolving and staying cost the same when the Digimon is trained past that level anyway. Best stats keeps its old count (Mega 2001).
   // "What can I make" counts DNA Digivolves, then level-ups (no training), and so do the routes it opens, so they always match
   const EC=KS.map(k=>o.reach||o.flat||MKR?1:PEN?(ST[k]===3?2001:1):1+10*TW),ECH=PEN?EC:KS.map(()=>1);
   // Optimize stats: extra cost for forms with weak growth grades in the stats that matter (GRC), see PEN below
   const GRC=PEN?KS.map((k,i)=>PEN.gr*(PEN.grades?PEN.grades[i]:PEN.g(k))):null;
   // a DNA that still needs more DNA Digivolves after it counts less: the last ones decide the final stats most
   const FW=(r,d)=>DTV&&DTV[r*D1+(d>CAP?CAP:d)]<1000?1:PEN.far;

   // extra work for a DNA parent: Ultimate / Mega moves it still has to learn are lost (VP each), and training it to its Max level (TW a level,
   // from its Level if it's one of yours, else from the first level of its stage; not counted when its Max level isn't known, or in Best stats)
   const TWON=!PEN&&!o.reach&&!o.flat&&!MKR,HLV=new Map(),SB=[1,11,21,31];
   // and a tiny extra (5) for keeping a parent un-digivolved past its digivolve level, so on a tie the route digivolves
   // (more HP/MP and its new moves) and only says "keep it as X" when the DNA result really needs it

   const FLAT=!!(o.reach||o.flat||MKR);const XC=(id,ki,d,m,u,s)=>{let x=0;if(VMASK&&!FLAT){const l=(s>>SKW)&VMASK;if(l&(1<<VU))x+=VP;if(l&(1<<VM))x+=VP}if(TWON&&!u){const b=HLV.has(id)?HLV.get(id):SB[STI[ki]];if(m>b)x+=(m-b)*TW}
    if(!FLAT&&!u){const st=STI[ki];if(st<3&&m>=EVL[st]&&CEV[ki*D1+d])x+=5}return x};
   // "Not this one": Digimon the player left out of this route (only for this search)
   const XSI=OV.xs&&OV.xs.length?(()=>{const a=new Uint8Array(N);OV.xs.forEach(k=>{if(KI[k]!=null)a[KI[k]]=1});return a})():null;
   const best=new Map(),how=new Map(),top=new Map();H.length=0;
   // A* guide: a lower bound on the steps still needed to reach the target and learn the moves, so the search looks toward the goal first.
   // It never overestimates, so the route found is still the shortest one.
   let DTV=null;
   const HG=(()=>{if(o.reach||(ANYR&&!SEL.length))return null;const INF=1e9,tg=TGK?KI[TGK]:-1;if(!ANYR&&tg==null)return null;
    // DP only goes up (each DNA adds 1), and level-ups need DP in a range, so the guide works per Digimon and DP
    const NC=CAP+1,DR=KS.map(()=>[]);for(let i=0;i<N;i++){if(!isD[i])continue;const S=new Set();for(let j=0;j<N;j++){if(!isD[j])continue;const a=RTi[i*N+j],b=RTi[j*N+i];if(a>=0){S.add(a);if(SWI[a]>=0)S.add(SWI[a])}if(b>=0){S.add(b);if(SWI[b]>=0)S.add(SWI[b])}}DR[i]=[...S]}
    const ORD=KS.map((k,i)=>i).sort((a,b)=>ST[KS[b]]-ST[KS[a]]);
    const dist=isG=>{const D=new Float64Array(N*NC).fill(INF),SM=new Float64Array(N*(NC+1)).fill(INF);
     const pass=d=>{let ch=false;for(const x of ORD){let v=isG(x)?0:INF;for(const e of EV[x])if(d>=e.lo&&d<=e.hi){const t=D[e.j*NC+d]+ECH[e.j];if(t<v)v=t}
       if(isD[x]){const dn=d<CAP?d+1:CAP;for(const r of DR[x]){const t=(d<CAP?SM[r*(NC+1)+dn]:D[r*NC+CAP])+1000;if(t<v)v=t}}
       if(v<D[x*NC+d]){D[x*NC+d]=v;ch=true}}return ch};
     for(let d=CAP;d>=0;d--){if(d==CAP){for(let k=0;k<12&&pass(d);k++);}else pass(d);for(let x=0;x<N;x++){const a=D[x*NC+d],b=SM[x*(NC+1)+d+1];SM[x*(NC+1)+d]=a<b?a:b}}return D};
    // Distances depend on target or teacher set and the evolution cost schedule.
    // Seed costs, requirements and the queue are always local to the current run.
    const cached=(key,goal)=>{
     const id=(PEN&&!o.flat&&!MKR?'stats:':'steps:')+key;
     if(guides.has(id))return guides.get(id);
     const value=dist(goal);
     if(guides.size>=32)guides.delete(guides.keys().next().value);
     guides.set(id,value);return value;
    };
    const Dt=ANYR?new Float64Array(N*NC):cached('target'+tg,x=>x===tg);DTV=Dt;
    const MV=SEL.map((mv,i)=>{const L=new Set();KS.forEach((k,x)=>{if((LRN[k]||[]).some(([j])=>j==i))L.add(x)});const DL=cached("move"+i,x=>L.has(x));let mn=INF;L.forEach(x=>{for(let d=0;d<NC;d++)if(Dt[x*NC+d]<mn)mn=Dt[x*NC+d]});return {DL,mn,G:INF}});
    seeds.forEach(x=>{const p=x[0].split('|'),ki=KI[p[0]],dd=Math.min(CAP,+p[1]),sk=+p[4];if(ki==null)return;MV.forEach((m,i)=>{const g=x[1]+(((sk>>i)&1)?0:m.DL[ki*NC+dd]);if(g<m.G)m.G=g})});
    // normally the hardest missing move sets the estimate (never too high, so the route found is the shortest);
    // in the quicker search (SUMH) the missing moves add up, which finds routes for several moves much faster
    return (ki,d,sk)=>{sk=(sk|(sk>>SKW))&SKM;const z=ki*NC+(d>CAP?CAP:d),h0=Dt[z];let h=h0,ex=0;if(h>=INF)return INF;for(let i=0;i<MV.length;i++){if(((sk>>i)&1)||!((RQS>>i)&1))continue;const m=MV[i],a=m.DL[z]+m.mn,b2=(SUMH?h0:h)+m.G,hm=a<b2?a:b2;if(hm>h)h=hm;if(hm>h0)ex+=hm-h0}return SUMH?h0+ex:h}})();
   // on a tie, prefer a DNA of two different Digimon over two of the same: same work, more variety and more moves picked up on the way
   const push=(id,c,h)=>{GS+=0.0595;const b=best.get(id);if(b!=null&&b<=c){if(b===c&&h.t==='dna'){const o=how.get(id);if(o&&!o.done&&o.t==='dna'&&dec(o.a)[0]===dec(o.b)[0]&&dec(h.a)[0]!==dec(h.b)[0])how.set(id,h)}return}let f=c;if(HG){const q=dec(id),g=HG(q[0],q[1],q[4]);if(g>=1e9)return;f=c+WGT*g}best.set(id,c);how.set(id,h);hp(f,id,c)};
   seeds.forEach(x=>{const [k,d,m,mk,sk,u]=x[0].split('|'),gs=GD&&have[x[0]]?.g||0;if(gs>GTOP)return;const id=enc(KI[k],+d,+m,+mk,+sk,+u,(QM&&x[0]===QM)||(MQ&&!!have[x[0]]&&!!have[x[0]].mn),gs);if(have[x[0]]?.lv||trainLimit||MQ)HLV.set(id,startEL(x[0],{}));push(id,x[1],Object.assign({sid:x[0]},x[2]))});
   // The active prefix is overwritten before it is indexed by BYK or BYQ.
   const CAPF=200005;
   const {fI,fXC,fC,fD,fM,fMax,fMk,fSk,fU,fQ,fG}=buffers??={
    fI:new Float64Array(CAPF),fXC:new Float64Array(CAPF),fC:new Float64Array(CAPF),
    fD:new Int8Array(CAPF),fM:new Int8Array(CAPF),fMax:new Int8Array(CAPF),fMk:new Int32Array(CAPF),
    fSk:new Uint16Array(CAPF),fU:new Int8Array(CAPF),fQ:new Int8Array(CAPF),fG:new Int8Array(CAPF)
   };
   let nF=0;
   const BYK=KS.map(()=>[]),BYQ=KS.map(()=>[]);let goal=null,pops=0;const tki=TGK?KI[TGK]:-1,RCH=o.reach;
   let yc=0;while(H.length){if((++yc&63)===0&&performance.now()>SLICE_END)yield 0;const [,id,c]=hpop();const h=how.get(id);if(best.get(id)!==c||h.done)continue;const [ki,d,m,mk,sk,u,qc,gp]=dec(id),b0=(ki*D1+d)*MB,base=(b0+mk)*SKS;if(XSI&&XSI[ki]&&ki!==tki)continue;
    // skip a state if one at least as good was already reached: same Digimon and DP, Max level as high, the same moves or more, and using fewer of your Digimon (must-use ones excepted)
    // A learned late-stage move can become a pending liability after DNA.
    // A superset of these flags is not a cheaper substitute for the other parent.
    // Keep the compact fallback when the full comparison runs out of work.
    const compareParents=TWON&&WGT===1&&VMASK;
    const virtual=compareParents?((sk>>VU)&3)|(((sk>>(SKW+VU))&3)<<2):0;
    const fx=mk&RQM,fa=mk|RQM,gk=((ki*D1+d)*2+qc)*16+virtual;let TL=top.get(gk),dom=false;
    // Compare accumulated cost including training when used as a DNA parent.
    const paid=compareParents?c+XC(id,ki,d,trained(m,HLV.get(id)||SB[STI[ki]]),u,sk):0;
    if(TL)for(let i=0;i<TL.length;i+=5){const k2=TL[i+2];if(TL[i+3]<=paid&&(TL[i+4]&3)<=(gp&3)&&(TL[i+4]&4)<=(gp&4)&&TL[i]>=m&&(TL[i+1]&sk)===sk&&(k2&RQM)===fx&&(k2&~fa)===0){dom=true;break}}
    if(dom)continue;
    if(!TL)top.set(gk,TL=[]);else{let w=0;for(let i=0;i<TL.length;i+=5){const k2=TL[i+2];if(!(paid<=TL[i+3]&&(gp&3)<=(TL[i+4]&3)&&(gp&4)<=(TL[i+4]&4)&&m>=TL[i]&&(sk&TL[i+1])===TL[i+1]&&(k2&RQM)===fx&&(mk&~(k2|RQM))===0)){TL[w]=TL[i];TL[w+1]=TL[i+1];TL[w+2]=k2;TL[w+3]=TL[i+3];TL[w+4]=TL[i+4];w+=5}}TL.length=w}
    TL.push(m,sk,mk,paid,gp);h.done=1;GS+=41.6;if(++pops>200000){if(DL===HARD)TO=true;break}if((pops&255)==0){if(performance.now()-IDLE>SAFE){SAFEHIT=true;TO=true;HARD=-1;break}if(VNOW()>DL){if(DL===HARD)TO=true;break}}
    if(RCH){if(c>3999)break;if((!o.mreach||qc)&&gEnd(gp,KS[ki],d,m)&&(mk&RQM)==RQM&&(RCH[ki]==null||c<RCH[ki])){RCH[ki]=c;if(o.rid)o.rid[ki]=id}}
    const floor=HLV.get(id)||SB[STI[ki]],level=trained(m,floor);
   if(!RCH&&(ANYR||ki==tki)&&m>=N0&&(mk&RQM)==RQM&&((sk&RQS)==RQS||((((sk&SKM)|((sk>>SKW)&RM(ki,d,level)))&RQS)==RQS))&&(!QX||qc)&&gEnd(gp,KS[ki],d,m)){goal=id;break}
    const st=ST[KS[ki]];let evd=false;if(st<3&&level>=EVL[st])for(const e of EV[ki])if(d>=e.lo&&d<=(o.top?e.h0:e.hi)){evd=true;{
      // No level-up left after digivolving: what the new form brings stays on its list. An extra Mega move only stays there too.
      const stuck=Math.max(floor,EVL[st])>=level,la=stuck?0:LA[e.j][level],Hd=sk>>SKW,ex=EX_[e.j]&~sk&~Hd,wait=ex|(stuck?LA[e.j][level]&~sk:0);
      const uu=UN[STI[stuck?ki:e.j]*M1+learnLv(level,m)]|la,ng=gp>3&&!stuck&&gGot(gp&3,STI[e.j],level,m,0)?gp&3:gp,nid=enc(e.j,d,m,mk,((sk&SKM)|la|(Hd&uu))|(((Hd&~uu)|wait)<<SKW),u,qc,ng);
      // a level-up costs only the levels still missing to reach it: one of yours already past that level digivolves for free and keeps its level
      let ecc=EC[e.j];if(TWON){const b=HLV.has(id)?HLV.get(id):SB[st];ecc=1+Math.max(0,EVL[st]-b)*TW;}if(HLV.has(id)&&!HLV.has(nid))HLV.set(nid,Math.max(floor,EVL[st]))
      push(nid,c+ecc+(PEN?GRC[e.j]*FW(e.j,d):0),{t:'evo',from:id,dp:e.dp})}}
    // you choose when to digivolve: any Champion, Ultimate or Mega can be a DNA parent at any level (the steps say to keep it un-digivolved)
    // One that still has your Digimon's moves to learn can't be a parent yet.
    if(isD[ki]&&gp<4){const f=nF++;fG[f]=gp;fI[f]=id;fC[f]=c;fXC[f]=XC(id,ki,d,level,u,sk);fD[f]=d;fM[f]=level;fMk[f]=mk;fSk[f]=sk;fMax[f]=m;fU[f]=u;fQ[f]=qc;BYK[ki].push(f);if(qc)BYQ[ki].push(f);
     const pk=PK[ki];for(let pi=0;pi<pk.length;pi++){const k2=pk[pi],L=QM&&!qc?BYQ[k2]:BYK[k2],r10=RTi[ki*N+k2],r20=k2!=ki?RTi[k2*N+ki]:-1,jg=JI>=0&&r10===JI;
      for(let li=0;li<L.length;li++){const q=L[li],mk2=fMk[q];if(mk&mk2)continue;if(jg&&(level<JL||fM[q]<JL))continue;
      const m2=fM[q],u2=fU[q],q2=fQ[q],nd=Math.min(CAP,Math.max(d,fD[q])+(jg?0:1)),r1=swp(r10,nd),r2=swp(r20,nd),r3=!o.top&&r10!==r1?r10:-1,r4=!o.top&&r20!==r2&&r20!==r10?r20:-1,nmk=mk|mk2,cc=jg&&TWON?c+fC[q]+1000+XC(id,ki,d,level,u,sk&SKM)+XC(fI[q],k2,fD[q],m2,u2,fSk[q]&SKM):c+fC[q]+1000+fXC[f]+(TWON?XC(fI[q],k2,fD[q],m2,u2,fSk[q]):fXC[q]);let ns=(sk|fSk[q])&SKM,hi=Math.max(level,m2),lo=Math.min(level,m2),stop=0,nu=u|u2,nq=0;
      // Main: two Main lines never combine, and the Main's line has to stay the higher-level parent (or the same level)
      if(MQ&&qc&&q2)continue;
      // a Jogress gives the better Quality of both, whichever level they have
      if(jg&&(qc||q2))nq=1;
      else if(QX&&(qc||q2)){
       // keep the Quality line on top: a partner whose Max level isn't known is taken at the lowest Max level its stage allows (no higher than the line, so the line passes on its Quality)
       if(u!==u2){const km=u?m2:level,kq=u?q2:qc,su=ST[KS[u?ki:k2]],pm=su>0?EVL[su-1]:1;if(kq){if(km<pm)continue;hi=km;lo=pm;nu=0;nq=1}}
       else if(!u){nq=level>m2?qc:m2>level?q2:(qc||q2);
      if(MQ){
        const main=qc?id:fI[q],other=qc?fI[q]:id,ml=qc?level:m2,ol=qc?m2:level;
        if(ol>=ml){
          stop=partnerEL(ml,ol,HLV.get(other)||SB[STI[qc?k2:ki]],qLine(main),qLine(other));
          if(!stop)continue;
          hi=ml;lo=stop;nq=1;
        }
      }}else nq=0;
       if(MQ&&!nq)continue}
      if(stop&&stop<(qc?m2:level)&&ns){
        const other=qc?fI[q]:id,oh=how.get(other);
        const kept=learnedAt(KS[qc?k2:ki],stop,qc?fSk[q]:sk,oh.sid,oh.t==='evo'?()=>dec(oh.from)[4]:null,qc?fMax[q]:m);
        ns=((qc?sk:fSk[q])|kept)&SKM;
      }
      if(stop&&GD){
        // A partner trained only part way must have learned them by then.
        const og=(qc?fG[q]:gp)&3,oi=qc?fI[q]:id,ok=qc?k2:ki;
        if(og&&!HLV.has(oi)&&!gGot(og,STI[ok],stop,qc?fMax[q]:m,0))continue;
      }
      const nm=Math.min(ML,hi+Math.floor(lo/5));
      const cg=GD?Math.max(gp&3,fG[q]&3):0,ngp=r=>cg&&!gGot(cg,STI[r],trained(nm,1),nm,STI[r])?cg+4:cg;
      // Optimize stats: a Champion parent gives the weakest starting-stat formula, Ultimate + Ultimate the middle one; a low-level partner adds little Max level
      const PZ=PEN?(((STI[ki]<STI[k2]?STI[ki]:STI[k2])===1?PEN.rk:(STI[ki]===3&&STI[k2]===3)?0:PEN.ch)+(nu?0:PEN.weak*(Math.floor(hi/5)-Math.floor(lo/5)))):0;
      const learnEL=trained(nm,1),dsk=r=>{if(jg)return (ns|((sk|fSk[q])>>SKW)|LA[r][learnEL])&SKM;const uu=UND[STI[r]*M1+learnLv(learnEL,nm)]|LA[r][learnEL];return (ns&uu)|LA[r][learnEL]|((ns&~uu)<<SKW)};if(r1>=0)push(enc(r1,nd,nm,nmk,dsk(r1),nu,nq,ngp(r1)),PEN?cc+(PZ+GRC[r1])*FW(r1,nd):cc,{t:'dna',a:id,b:fI[q],stop,side:qc?"b":"a"});
      // A reversed pair with the same child would lose the identical-cost tie.
      // Charge its virtual work so search limits stay identical.
      if(r2>=0&&r2===r1)GS+=0.0595;
      else if(r2>=0)push(enc(r2,nd,nm,nmk,dsk(r2),nu,nq,ngp(r2)),PEN?cc+(PZ+GRC[r2])*FW(r2,nd):cc,{t:'dna',a:fI[q],b:id,stop,side:qc?"a":"b"});
      // the normal child of a DP swap can be chosen too
      if(r3>=0)push(enc(r3,nd,nm,nmk,dsk(r3),nu,nq,ngp(r3)),PEN?cc+(PZ+GRC[r3])*FW(r3,nd):cc,{t:'dna',a:id,b:fI[q],stop,side:qc?"b":"a"});
      if(r4>=0)push(enc(r4,nd,nm,nmk,dsk(r4),nu,nq,ngp(r4)),PEN?cc+(PZ+GRC[r4])*FW(r4,nd):cc,{t:'dna',a:fI[q],b:id,stop,side:qc?"a":"b"})}}}}
   if(goal==null&&!o.rid)return {goal:null};
   const H2={},str=id=>{const h=how.get(id);if(h.sid){H2[h.sid]={t:h.t};return h.sid}const [ki,d,m,mk,sk,u,qc,gp]=dec(id),sid=[KS[ki],d,m,mk,sk,u].join('|')+(gp?'|g'+gp:'')+(qc?'|q':'');if(H2[sid])return sid;
    const o={t:h.t,dp:h.dp};if(h.t=='evo')o.from=str(h.from);if(h.t=='dna'){o.a=str(h.a);o.b=str(h.b);if(h.stop){o.stop=h.stop;o.side=h.side}}H2[sid]=o;return sid};
   if(o.rid){const ids={};for(const i in o.rid)ids[i]=str(o.rid[i]);return {goal:null,how:H2,ids,KS}}return {goal:str(goal),how:H2,KS}};
  // Only the numeric search runs in the worker. UI, inventory rows and the
  // last validated route stay on the page. Both paths execute the same generator.
  let workerDisabled=false;
  const run=function*(seeds,o={}){
   const owner=CUR;
   if(!owner||!Number.isFinite(SLICE_END)||workerDisabled||typeof Worker==='undefined')
    return yield* searchCore(seeds,o);
   let result;
   yield resume=>{
    const fail=err=>{
     if(CUR!==owner)return;
     workerDisabled=true;owner.worker?.terminate();owner.worker=null;
     console.warn('Background search unavailable, continuing on page',err);
     nextTick(resume);
    };
    try{
     if(!owner.worker){
      const helpers={hp,hpop,trained,startEL,partnerEL,reachSt,reachMask,learn,UNLx,UNL,evoSk,learnLv,ownBits,learnedAt,searchCore};
      const code=[
       "'use strict';const H=[],guides=new Map(),RMk=new Map(),VNOW=()=>GS/1000;let buffers;",
       ...Object.entries(helpers).map(([k,f])=>'const '+k+'='+f.toString()+';'),
       'onmessage='+function({data}){
        if(data.extend){self.SAFE+=data.extend;return}
        Object.assign(self,data.fixed,data.state);
        self.SAFE=performance.now()+data.remaining;
        self.IDLE=0;
        const {options,seeds}=data;
        const job=searchCore(seeds,options);
        function advance(){
         self.SLICE_END=performance.now()+150;
         const r=job.next();
         if(!r.done){postMessage({progress:true});setTimeout(advance,0);return}
         postMessage({answer:r.value,GS,HARD,TO,SAFEHIT,reach:options.reach,rid:options.rid});
        }
        advance();
       }.toString()
      ].join('\n');
      const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
      try{owner.worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
     }
     const w=owner.worker;
     w.onerror=e=>{e.preventDefault();fail(e.message)};
     w.onmessage=({data})=>{
      if(CUR!==owner||w!==owner.worker)return;
      if(data.progress){
       owner.timer?.();
       if(sigSet()!==owner.sig){resume();return}
       return;
      }
      result=data;resume();
     };
     const fixed=owner.ready?null:{common:common??=prepareSearch(),ST,DEK,LRN,SEL,SKW,SKM,SKS,
      CAP,ML,MST,MLL,IL,VMASK,VU,VM,EVL,TW,VP,trainLimit,SFULL,need0,tk,anyT,MKR:!!MKR,OV:{xs:OV.xs}};
     const stock={};
     for(const [key,h] of Object.entries(have)){
      const row=h.rows[0];
      stock[key]={lv:h.lv,mn:h.mn,q:h.q,g:h.g,rows:[{_mv:row?._mv,_bl:row?._bl}]};
     }
     const options={...o};
     if(o.pen)options.pen={...o.pen,g:undefined,grades:common.KS.map(k=>o.pen.g(k))};
     w.postMessage({fixed,state:{GS,HARD,TO,SAFEHIT,MAINON,MB,FULL,WGT,SUMH,SAFELEARN,GUARD,GX,have:stock},
      seeds,options,remaining:SAFE+IDLE-performance.now()});
     owner.ready=true;
    }catch(e){fail(e)}
   };
   if(!result)return yield* searchCore(seeds,o);
   ({GS,HARD,TO,SAFEHIT}=result);
   if(o.reach)Object.assign(o.reach,result.reach);
   if(o.rid)Object.assign(o.rid,result.rid);
   return result.answer;
  };
  // Rookies are always catchable (usually Max EL 13); Champions and Ultimates only when their boxes are ticked. The route levels catches up and uses DNA to raise their Max level.
  // a catch counts as about 2.5 DNA Digivolves (2.5 for a Champion, 3 for an Ultimate, 3.5 for a Mega: catching them isn't much harder than a Rookie any more, and a Rookie still has to be trained first); your own Digimon come first unless catching saves real work
  // what you can catch, at the level picked under Options (both routes): Max level follows from the level
  const gvF=id=>window.__bcLowCL?0:+((document.getElementById(id)||{}).value)||0,CLF=[Math.max(1,gvF('bclr')||1),Math.max(11,gvF('bclc')||11),Math.max(21,gvF('bclu')||21),Math.max(31,gvF('bclm')||31)],CMXF=[mlAt0(0,CLF[0]),mlAt0(1,CLF[1]),mlAt0(2,CLF[2]),mlAt0(3,CLF[3])],CLTAG=st=>CLF[st]>[1,11,21,31][st]?'|L'+CLF[st]:'';
  const canCatch=k=>!NOC&&k!==tk&&!NOCK.has(k)&&!NOWILD.has(k)&&
    (ST[k]===0||!!ALLK[k]&&[false,CCk,CUk,CMk][ST[k]]);
  const CW=OV.w||[2500,2500,3000,3500],mkCatch=(maxSt,cmx,clv)=>NOC?[]:Object.keys(ST).filter(canCatch).map(k=>{const cm=(cmx||CMXF)[ST[k]];return [k+'|0|'+cm+'|0|'+(extraBits(k)|learn(k,trained(cm,(clv||CLF)[ST[k]])))+'|0'+(clv?(ST[k]<3?'|L'+clv[ST[k]]:(clv[3]>31?'|L'+clv[3]:'')):CLTAG(ST[k])),CW[ST[k]],{t:'catch'}]}).filter(x=>!Object.keys(have).some(s=>s.split('|')[0]==x[0].split('|')[0]));
  let seeds=Object.keys(have).map(s=>[s,0,{t:'have'}]);
  const plan=R=>{const how=R.how,need={},order=[],seen=new Set();
   const visit=s=>{if(seen.has(s))return;seen.add(s);const h=how[s];if(h.t=='evo')visit(h.from);if(h.t=='dna'){visit(h.a);visit(h.b)}order.push(s)};visit(R.goal);
   need[R.goal]=1;for(let i=order.length-1;i>=0;i--){const s=order[i],h=how[s],n=need[s]||0;if(h.t=='evo')need[h.from]=(need[h.from]||0)+n;if(h.t=='dna'){need[h.a]=(need[h.a]||0)+n;need[h.b]=(need[h.b]||0)+n}}
   let acq=0,dna=0;order.forEach(s=>{const h=how[s];if(h.t=='catch')acq+=need[s];if(h.t=='have')acq+=Math.max(0,need[s]-have[s].n);if(h.t=='dna')dna+=need[s]});const pl={goal:R.goal,how,need,order,acq,dna};
   for(const s of order){
     const h=how[s];if(h.t!=='dna')continue;
     for(const side of ['a','b']){
       const x=h[side],max=+P(x)[2],lv=h[side==='a'?'la':'lb']??(h.side===side?h.stop:trained(max,startEL(x,how)));
       if(lv<max)(pl.tcap??={})[x]=lv;
     }
   }
   if(trainLimit)pl.tlv=trainLimit;
   return pl};
  let FIXED=false,FIXMSG='';
  // One Digimon state can be used in several DNAs that need different training
  // stops. Give each stop its own state, so every use shows and replays its own level.
  const stopTag=(x,taken)=>{
    // The Main mark (|q) always stays last.
    const main=/\|q$/.test(x)?'|q':'',base=x.replace(/\|#t\d+/,'').replace(/\|q$/,'');let n=1;
    while(taken(base+'|#t'+n+main))n++;
    return base+'|#t'+n+main;
  };
  const splitStops=pl=>{
    const how={...pl.how},uses=new Map();let split=false;
    const use=(x,s,side,lv)=>{if(!uses.has(x))uses.set(x,[]);uses.get(x).push({s,side,lv,n:pl.need[s]||1})};
    for(const s of pl.order){
      const h=how[s];
      if(h.t==='evo')use(h.from,s,'from',+P(h.from)[2]);
      if(h.t==='dna')for(const side of ['a','b']){
        const x=h[side],max=+P(x)[2];
        use(x,s,side,h[side==='a'?'la':'lb']??(h.side===side?h.stop:trained(max,startEL(x,pl.how))));
      }
    }
    for(const [x,list] of uses){
      const stops=[...new Set(list.map(u=>u.lv))].sort((a,b)=>a-b);
      if(stops.length<2)continue;
      const hv=have[x],own=how[x].t==='have';
      if(own&&(!hv||list.reduce((t,u)=>t+u.n,0)>hv.n))continue;
      split=true;
      // The copies already trained the least take the lowest stops.
      const lvOf=r=>+r.querySelector('.blv').value||0;
      const rows=own?hv.rows.slice().sort((a,b)=>lvOf(a)-lvOf(b)):null;
      if(own)have={...have};
      stops.forEach((lv,i)=>{
        const group=list.filter(u=>u.lv===lv),last=i===stops.length-1;
        const key=last?x:stopTag(x,k=>how[k]||have[k]);
        if(!last)how[key]={...how[x]};
        for(const u of group)how[u.s]={...how[u.s],[u.side]:key};
        if(!own)return;
        const n=group.reduce((t,u)=>t+u.n,0),mine=last?rows.splice(0):rows.splice(0,n);
        const qs=mine.map(rQ).filter(q=>q!=null);
        have[key]={...hv,n:last?mine.length:n,rows:mine,q:qs.length?Math.max(...qs):null,lv:Math.max(...mine.slice(0,n).map(lvOf))||hv.lv};
      });
    }
    return split?plan({goal:pl.goal,how}):pl;
  };

  // grouped copies (same kind, DP, levels and moves) can still differ in Quality and stats, so every use in a route gets its own copy.
  // The copy whose Quality is passed on to the result gets the best one. Best stats: the next best go where they add the most stats (fewest DNA above them).
  // Otherwise the rest get the lowest ones, so the good copies are kept.
  const rQ=r=>{if(r&&r._sq!==undefined)return r._sq;const v=r&&r.querySelector?r.querySelector('.bqy').value.trim():'';return v===''?null:parseInt(v)};
  const rSt=r=>{if(r&&r._sstOk)return r._sst;const b=r&&r._bid&&window.DWB?DWB.get().find(x=>x.id===r._bid):null,S=(b&&b.st)||(r&&r._st);return S?['hp','mp','at','df','sp'].reduce((t,z)=>t+(+S[z]||0),0):0};
  const statByRow=new WeakMap();
  const rawStat=row=>{
    if(!bestMode||!row)return 0;
    if(statByRow.has(row))return statByRow.get(row);
    const s=(row._bid&&window.DWB?.get().find(b=>b.id===row._bid)?.st)||row._st;
    const fields={atk:['at'],def:['df'],spd:['sp'],as:['at','sp'],hp:['hp','mp'],bal:['at','df','sp','hp','mp']}[SMP.value];
    const value=s&&fields?fields.reduce((t,k)=>t+(+s[k]||0),0)/fields.length:0;
    statByRow.set(row,value);
    return value;
  };
  const cpAssign=(pl,best)=>{const how=pl.how,OC={},row={},LF={},lv=x=>{const h=have[x];let v=h&&h.ml?h.ml:+P(x)[2];if(pl.tcap&&pl.tcap[x]!=null)v=Math.min(v,pl.tcap[x]);return v};let n=0;
   const rec=(s,p,up)=>{if(++n>4000)throw 'big';(OC[s]=OC[s]||[]).push(p);const h=how[s];if(!h)return;
    if(h.t==='have'){(LF[s]=LF[s]||[]).push({p,pass:up.every(Boolean),d:up.length});return}
    if(h.t==='evo')rec(h.from,p+'e',up);else if(h.t==='dna'){const la=lv(h.a),lb=lv(h.b);rec(h.a,p+'a',up.concat(la>=lb));rec(h.b,p+'b',up.concat(lb>la||(lb===la&&h.a!==h.b)))}};
   try{rec(pl.goal,'',[])}catch(e){return null}
   const VK=new Set();Object.keys(LF).forEach(s=>{const hv=have[s];if(!hv)return;const O=LF[s].slice().sort((x,y)=>(y.pass-x.pass)||(x.d-y.d)||(x.p<y.p?-1:1)),
     R=hv.rows.map((r,i)=>({r,i,q:rQ(r),t:rSt(r),priority:best?rawStat(r):0})).sort((x,y)=>((y.q??-1)-(x.q??-1))||(y.priority-x.priority)||(y.t-x.t)||(x.i-y.i)).map(x=>x.r);
    if(best)O.forEach((o,i)=>{row[o.p]=R[i]||null});
    else{let lo=R.length-1,hi=0;O.forEach(o=>{if(o.pass)row[o.p]=hi<=lo?R[hi++]:null;else row[o.p]=lo>=hi?R[lo--]:null})}
    if(new Set(O.map(o=>row[o.p])).size>1)VK.add(s)});
   // the Digimon made from a copy that differs from the others can differ too
   let ch=true;while(ch){ch=false;Object.keys(how).forEach(x=>{if(VK.has(x)||!OC[x])return;const h=how[x];if((h.t==='evo'&&VK.has(h.from))||(h.t==='dna'&&(VK.has(h.a)||VK.has(h.b)))){VK.add(x);ch=true}})}
   return {OC,row,VK,best:!!best}};
  const asgOf=pl=>{const b=bestMode;if(!pl.asg||pl.asg.H!==have||pl.asg.best!==b){const a=cpAssign(pl,b);if(a)a.H=have;Object.defineProperty(pl,'asg',{value:a,writable:true,configurable:true,enumerable:false})}return pl.asg};
traceLateMoves.levelOf=x=>have[x]?.lv||undefined;
const levelIn=(pl,tc=pl.tcap)=>s=>{const max=+P(s)[2];return Math.min(max,tc?.[s]??trained(max,startEL(s,pl.how)))};
// A step you've finished is a real Digimon now, with the moves it really has.
const doneRow=x=>FIXED&&DONE.has(x)?have[x]?.rows.find(r=>r.isConnected)||null:null;
const traces=new WeakMap();
const traceOf=(pl,detail=false)=>{
const old=traces.get(pl);if(old&&old.have===have&&old.tc===pl.tcap&&(old.detail||!detail))return old.value;
const as=asgOf(pl);if(!as)return null;
const value=traceLateMoves(pl.goal,pl.how,(p,x)=>as.row[p]||have[x]?.rows?.[0],levelIn(pl),null,null,doneRow,detail);
traces.set(pl,{have,tc:pl.tcap,value,detail});return value;
};
// The Main's moves, the moves asked for and every move your other Digimon know must be known at the end,
// or still learnable by the final Digimon. Each one is checked on its own: 12 places can't hold them all.
// A move may be lost on the way when another Digimon in the route brings it back.
// Returns null, or the first move that is lost (with the Digimon that knew it, when it's one of these).
const lostIn=pl=>{
const req=new Set(targeted?MS.filter(n=>MVI[n]):[]),guard=new Map();
if(targeted&&MAINON)for(const n of mainRows.length===1?mainMoves:pl.order.flatMap(x=>pl.how[x]?.t==='have'&&have[x]?.mn?have[x].rows[0]?._mv||[]:[]))req.add(n);
if(HASG){
const as=asgOf(pl),rows=as?Object.values(as.row):pl.order.flatMap(x=>pl.how[x].t==='have'?have[x]?.rows||[]:[]);
for(const row of rows)for(const n of guardOf(row))if(!guard.has(n))guard.set(n,row);
}
if(!req.size&&!guard.size)return null;
const t=traceOf(pl);
if(!t)return MAINON||guard.size?{name:''}:null;
// A training limit on the final Digimon is a choice: what it could learn above it isn't lost.
const [k,d]=P(pl.goal),lvT=levelIn(pl)(pl.goal);
const arrives=(name,own_)=>{
if(t.end.known.has(name))return true;
const unlock=MLV[MVI[name]?.[1]],own=10*ST[k]+1,first=Math.floor(unlock/10)*10+1;
// It needs a level-up after it reaches the move's stage.
if(first<=own?t.by(name)==null:Math.max(t.from,first)>=+P(pl.goal)[2])return false;
const lv=own_?+P(pl.goal)[2]:lvT;
if(first>own){const s=Math.floor(unlock/10);let left=0;for(const [n,m] of t.end.pending)if(Math.floor((MLV[MVI[n]?.[1]]||1)/10)===s)left+=(m.a||0)+(m.b||0)||m.n||1;for(let l=Math.max(t.from,first)+1;l<=lv&&left>0;l++)left-=learnCount(left,l,99);if(left>0)return false}
return t.waits(name)&&lv>=Math.max(unlock,2+10*t.end.born)&&reachSt(k,+d,lv)>=Math.floor(unlock/10);
};
// A new Mega's extra move is only accepted on the final Digimon, where the route says it isn't confirmed.
for(const name of req)if(!arrives(name)&&!(MS.includes(name)&&t.extra.has(name)))return {name};
for(const [name,row] of guard)if(!arrives(name,true))return {name,row};
return null;
};
const keepsMain=pl=>{const z=lostIn(pl);if(z?.row)LOSS=z;return !z};

  // Walk the route exactly as displayed, one use at a time, with the copies and
  // training stops the player will see. Returns null or {fatal, text}.
  const checkRoute=pl=>{
    const how=pl.how,tc=pl.tcap||{},as=asgOf(pl),used=new Set();
    let soft=null;
    const stop=text=>{throw {fatal:true,text}};
    const note=text=>{soft=soft||{fatal:false,text}};
    const isMain=x=>/\|q$/.test(x)||!!have[x]?.mn;
    const makes=(a,b,d,k)=>{const r=RT[a]?.[b];return !!r&&isKid(r,d,k)};
    const visit=(x,p)=>{
      const h=how[x],[k,d,m,,,u]=P(x),base=1+10*ST[k],n={k,d:+d,m:+m,lv:base,q:null,unknown:u==='1',main:MAINON&&isMain(x)};
      if(!h)stop('a step is missing');
      // A finished step is already a real Digimon in the list.
      if(FIXED&&DONE.has(x)){const v=have[x];return {...n,lv:v?.lv||base,q:v?.q??null,unknown:true}}
      if(h.t==='have'){
        const v=have[x],row=as?.row[p];
        if(row){
          if(used.has(row))stop('one Digimon is used twice');
          used.add(row);
        }else if(as&&NOC&&!FIXED&&v?.rows.length)stop('there are not enough copies');
        const lv=row?+row.querySelector('.blv').value||0:v?.lv||0;
        return {...n,lv:Math.max(lv,v&&!row?v.lv||1:1),q:row?rQ(row):v?.q??null};
      }
      if(h.t==='catch'){
        if(NOC)stop('it needs a catch');
        return {...n,lv:Number(/\|L(\d+)/.exec(x)?.[1])||base};
      }
      if(h.t==='evo'){
        const a=visit(h.from,p+'e');
        if(!a.unknown){
          if(!(DEK[a.k]||[]).some(e=>e.k===k&&a.d>=e.lo&&a.d<=e.hi))stop('a digivolution is not possible at that DP');
          if(a.m<base||a.m!==n.m||a.d!==n.d)stop('a digivolution needs a higher Max level');
        }
        return {...n,lv:Math.max(base,a.lv),q:a.q,unknown:n.unknown||a.unknown,main:MAINON&&(n.main||a.main)};
      }
      const parent=(y,q)=>{
        const a=visit(y,q),L=tc[y]!=null?tc[y]:a.m;
        if(ST[a.k]===0)stop('a Rookie cannot DNA Digivolve');
        if(!a.unknown){
          if(L<1+10*ST[a.k]||L>a.m)stop('a training level is not possible for that form');
          if(L<a.lv){if(FIXED)note('One of your Digimon is already above the level this step asks for.');else stop('a Digimon is already above its training stop')}
        }
        return {...a,L:Math.max(L,a.unknown?0:a.lv)};
      };
      const a=parent(h.a,p+'a'),b=parent(h.b,p+'b'),dp=Math.min(CAP,Math.max(a.d,b.d)+dUp(a.k,b.k));
      if(!makes(a.k,b.k,dp,k)||dp!==n.d)stop('a DNA gives a different Digimon');
      if(a.unknown||b.unknown)return n;
      if(jogLow(a.k,b.k,Math.min(a.L,b.L)))stop('a Jogress parent is below Lv 31');
      if(Math.min(ML,Math.max(a.L,b.L)+Math.floor(Math.min(a.L,b.L)/5))!==n.m){
        if(FIXED)note('A Max level no longer matches this route.');else stop('a Max level is wrong');
      }
      if(a.main&&b.main)stop('it combines two Mains');
      if(jogOf(a.k,b.k))return {...n,q:a.q!=null&&b.q!=null?Math.max(a.q,b.q):null,main:a.main||b.main};
      if(a.main||b.main){
        const [w,o]=a.main?[a,b]:[b,a];
        if(!(w.L>o.L||w.L===o.L&&w.q!=null&&o.q!=null&&w.q>=o.q)){
          const text='Your Main would not pass on its Quality in one DNA.';
          if(FIXED)note(text);else stop(text);
        }
        return {...n,q:w.q,main:true};
      }
      return {...n,q:a.L>b.L?a.q:b.L>a.L?b.q:a.q!=null&&b.q!=null?Math.max(a.q,b.q):null};
    };
    try{
      const end=visit(pl.goal,'');
      if(MAINON&&!FIXED&&!end.main)stop('your Main is not in it');
      const lost=lostIn(pl);
      if(lost?.row){
        LOSS=lost;
        // A chain you've started keeps going, with a warning. Otherwise it's planned again.
        if(FIXED&&DONE.size)note(lossText(lost));else throw {fatal:true,loss:true,text:lossText(lost)};
      }else if(lost){
        const text='A move this route needs may not be learned in time at the levels it uses.';
        if(FIXED)note(text);else stop(text);
      }
    }catch(e){if(e&&e.fatal)return e;throw e}
    return soft;
  };
  // ---- "What can I make right now?": every Digimon your list can make with no catches, within 3 DNA Digivolves ----
  if(mode==='make'){
   const BASEB=rowsN<=MKMAX?new Set(ROWS.map((r,i)=>i)):new Set(),MAINM=MAINON;
   const items=[];let nver=0,nleft=0,RTO=false,risky=null;
   // First as before. A Digimon whose route would lose a move is looked for once more with those kept safe.
   for(const gd of HASG?[0,1]:[0]){if(gd&&!risky?.size)break;GUARD=gd;const redo=risky;risky=new Set();if(gd){nver=0;build(BASEB);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}])}
   const RCH={},RID={};HARD=Math.max(HARD,VNOW()+5000);
   const R0=yield* run(seeds,{reach:RCH,rid:RID,mreach:MAINM,mu:FULL,sk:0,n0:0}),KS=R0.KS||Object.keys(ST),H0=R0.how||{},IDS=R0.ids||{};
   RTO=RTO||TO;TO=false;
   const mains=Object.keys(have).filter(x=>have[x].mn),mustK=Object.keys(have).filter(x=>have[x].mu);
   const ownK=new Set((MAINM?mains:Object.keys(have)).map(x=>P(x)[0]));
   const overL=pl=>Object.keys(have).filter(s=>(pl.need[s]||0)>have[s].n);
   const qT=(pl,s)=>{const h=pl.how[s];if(!h)return null;if(h.t==='have')return have[s]?have[s].q:null;if(h.t==='evo')return qT(pl,h.from);
    if(h.t==='dna'){const A=P(h.a),B=P(h.b);if(A[5]==='1'||B[5]==='1')return null;const ma=pl.tcap?.[h.a]??+A[2],mb=pl.tcap?.[h.b]??+B[2],qa=qT(pl,h.a),qb=qT(pl,h.b);return ma>mb?qa:mb>ma?qb:(qa!=null&&qb!=null?Math.max(qa,qb):null)}return null};
   // what a route needs, read before the list is rebuilt: steps, the result's DP / Max level / Quality, and which of yours it uses
   const info=(k,pl)=>{let ev=0;pl.order.forEach(s=>{if(pl.how[s].t==='evo')ev+=pl.need[s]});const g=P(pl.goal),U={};
    pl.order.forEach(s=>{if(pl.how[s].t==='have'){const n=P(s)[0];U[n]=(U[n]||0)+pl.need[s]}});
    return {k,dn:pl.dna,ev,dp:+g[1],ml:g[5]==='1'?null:+g[2],q:qT(pl,pl.goal),uses:Object.keys(U).map(n=>DISP(n)+(U[n]>1?' &times;'+U[n]:'')).join(', ')}};
   const safe=pl=>{const now=have,ok=keepsMain(splitStops(pl));have=now;return ok};
   const cand=Object.keys(RCH).filter(i=>RCH[i]&&!ownK.has(KS[i])&&(!gd||redo.has(KS[i]))).sort((a,b)=>RCH[a]-RCH[b]);
   for(const i of cand){const k=KS[i];let pl=IDS[i]?plan({goal:IDS[i],how:H0}):null;if(!pl)continue;
    if(!overL(pl).length){const it=info(k,pl);if(it.dn<=3){if(safe(pl))items.push(it);else risky.add(k)}continue}
    // the cheapest way uses one of your Digimon more times than you have it: look for a real route, using each of yours once
    if(nver>=MKVER){nleft++;continue}nver++;const B=new Set(BASEB);let res=null;
   // The reachability pass already proved which copies this cheapest tree
   // overuses. Track them on the first retry, then split any further conflicts.
   for(const s of overL(pl))for(const r of have[s].rows)B.add(r._ri);
    for(let it=0;it<6;it++){build(B);HARD=Math.max(HARD,VNOW()+800);const sd=Object.keys(have).map(s=>[s,0,{t:'have'}]);
     const R=yield* run(sd,{tgt:k,mu:FULL,sk:0,n0:0,nomain:MAINM?0:1,flat:1,dl:VNOW()+600});TO=false;if(!R.goal)break;
     const p2=plan(R),ov=overL(p2);if(!ov.length){res=info(k,p2);if(res.dn<=3&&!safe(p2)){risky.add(k);res=null}break}const before=B.size;ov.forEach(s=>have[s].rows.forEach(r=>B.add(r._ri)));if(B.size===before)break}
    build(BASEB);if(res&&res.dn<=3)items.push(res)}
   // still without a safe route: count the ones the second look didn't reach either
   if(gd)for(const k of redo)if(!items.some(x=>x.k===k))risky.add(k);
   }
   const mains=Object.keys(have).filter(x=>have[x].mn),mustK=Object.keys(have).filter(x=>have[x].mu);
   LAST=null;VW.hidden=true;
   const by=[[],[],[],[]];items.forEach(x=>by[ST[x.k]].push(x));
   const stp=x=>[x.dn?x.dn+' DNA':'',x.ev?x.ev+' level-up'+(x.ev>1?'s':''):''].filter(Boolean).join(' + ');
   const icoK=k=>PIC[k]?`<img src="${PIC[k]}" alt="">`:'';
   const named=ROWS.filter(r=>r.querySelector('.bnm').value.trim()),nNU=named.filter(r=>r.querySelector('.bnu').checked).length,nRS=named.filter(r=>!r.querySelector('.bnu').checked&&r._bid&&RESX0.has(r._bid)).length;
   const anyMain=ROWS.some(r=>r.querySelector('.bnm').value.trim()&&r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked);
   const nm=L=>[...new Set(L.map(x=>DISP(P(x)[0])))].join(', ');
   const head=`Using ${rowsN} of your ${named.length} Digimon${nNU||nRS?` (${[nNU?nNU+' marked Don&rsquo;t use':'',nRS?nRS+' kept for your saved plans':''].filter(Boolean).join(', ')})`:''} &middot; no catches &middot; up to 3 DNA Digivolves${mustK.length?` &middot; every route includes your Must use: <b>${nm(mustK)}</b>`:''}${MAINM?` &middot; starting from your Main: <b>${nm(mains)}</b>, which stays the higher-level parent`:''}. Moves and Max level options aren&rsquo;t used.`;
   const sw=anyMain?`<div class="bmksw" role="group" aria-label="Show"><span>Show</span><button type="button" data-mkm="0" class="${MAINM?'':'on'}">Anything you can make</button><button type="button" data-mkm="1" class="${MAINM?'on':''}">What your Main can become</button></div>`:'';
   const tot=items.length;
   out.innerHTML=`<div class="bmk"><div class="bcsum"><b>You can make ${tot} Digimon</b>${MAINM?' from your Main':''} with the Digimon you have. Tap one to see its route.<div class="bmkh">${head}</div>${sw}${RTO?`<div class="bcl" style="margin-top:4px">Your list is big, so the search stopped before it had checked every 3-DNA chain: a few longer ones may be missing.</div>`:''}${nleft?`<div class="bcl" style="margin-top:4px">${nleft} more were left out because they would need a longer check. Search for one with <b>Find Route</b> to see it.</div>`:''}${risky?.size?`<div class="bcl" style="margin-top:4px">${risky.size} more would lose moves your Digimon know. Mark a partner as Fodder to allow that.</div>`:''}</div>`+
    (tot?[3,2,1,0].filter(s=>by[s].length).map(s=>`<h5>${STN[s]} (${by[s].length})</h5><div class="bml2">`+by[s].sort((a,b)=>a.dn-b.dn||a.ev-b.ev||DISP(a.k).localeCompare(DISP(b.k))).map(x=>`<button type="button" class="bmkc bmkx" data-k="${DISP(x.k)}">${icoK(x.k)}<span class="bmkt"><span><b>${DISP(x.k)}</b> <small>${stp(x)}</small></span><span class="bmks">DP ${x.dp>=CAP?x.dp+'+':x.dp} &middot; Max level ${x.ml==null?'?':x.ml} &middot; ${x.q!=null?qBars(x.q)+'Q '+x.q:'Q ?'}</span><span class="bmku">uses ${x.uses}</span></span></button>`).join('')+'</div>').join('')
    :`<div class="bcw">Nothing new within 3 DNA Digivolves${MAINM?' from your Main':''}. Add more of the Digimon you have, or their Max levels.</div>`)+'</div>';
   return}
  // a move can only be learned at its own stage: if the target can never digivolve that far, no chain can give it the move
  if(!anyT&&tk&&SEL.length){const top=Math.max(...Array.from({length:CAP+1},(x,d)=>reachSt(tk,d,ML)));const bad=SEL.filter((mv,i)=>MST[i]>top);
   if(bad.length&&!RPK)return warn(`<b>${dn(tk)} can&rsquo;t learn ${bad.join(' or ')}.</b> ${bad.map(mv=>`${mv} is a${/^U/.test(MVI[mv][1])?'n':''} ${MVI[mv][1]} move`).join(', ')}, and a Digimon only learns a move once it digivolves to that move&rsquo;s stage. ${DISP(tk)} is ${/^U/.test(STN[ST[tk]])?'an':'a'} ${STN[ST[tk]]} and can&rsquo;t digivolve to ${top<3?'a '+STN[top+1]:'that stage'}${top>ST[tk]?` (it goes up to ${STN[top]})`:''}. Pick a move from a stage it can reach, or a Digimon whose line reaches that stage.`)}
  // A move that only comes as an unconfirmed extra: without a Digimon that has it, no plan can bring it, so don't search for minutes.
  if(!anyT&&tk&&MS.length&&mode!=='make'&&!RPK){
   const hasIt=m=>AT_ONCE[tk]?.includes(m)||Object.values(have).some(h=>(h.rows||[]).some(r=>r._mv?.includes(m)||r._hm?.includes(m)))||
    [...lateTeachers].some(([k,L])=>L.includes(m)&&!AT_ONCE[k]?.includes(m))||Object.keys(ST).some(k=>canCatch(k)&&(AT_ONCE[k]?.includes(m)||WILD_EXTRA[k]?.includes(m)));
   const none=MS.filter(m=>Object.values(AT_ONCE).some(L=>L.includes(m))&&!hasIt(m));
   if(none.length){const from=m=>Object.keys(AT_ONCE).filter(k=>AT_ONCE[k].includes(m)),cat=!NOC&&!CMk&&none.some(m=>from(m).some(k=>ALLK[k]&&!NOWILD.has(k)&&!NOCK.has(k)));
    return warn(`<b>No plan can promise ${none.join(' and ')} right now.</b><br>${[...new Set(none.flatMap(from))].map(DISP).join(' or ')} bonus timing isn&rsquo;t confirmed. Add any known moves to DigiBank and try again.${cat?' You can also allow catching Megas under <b>Options</b>.':''}<div class="bcopts" style="margin-top:6px">${none.map(m=>`<button type="button" class="bcopt" data-opt="drop" data-mv="${m}">Leave out ${m}</button>`).join(' ')}</div>`)}
  }
  LASTOVER=null;let R,PL0=null,RESV=null;const BITS=new Set(),T0=VNOW();
  // with only a few Digimon listed, each one can be used once from the start (cheap, and the route never counts on using one twice);
  // a DP 0 one that a fresh catch can replace is left free, so a second use simply becomes 'get another'
  const BITS0=new Set();if(rowsN<=6&&!fix&&mode!=='make'){Object.keys(have).forEach(s=>{const q=P(s);if(+q[1]===0&&canCatch(q[0]))return;(have[s].rows||[]).forEach(r=>BITS0.add(r._ri))});BITS0.forEach(x=>BITS.add(x));build(BITS);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}])}
   const toMsg=()=>{const par=tk?(PAR[tk]||[]).map(x=>({k:KEY(x.p),dp:x.dp})).filter(x=>ST[x.k]!=null):[];
    const lo=par.length?Math.min(...par.map(x=>parseInt(x.dp)||0)):0,hd=Math.max(0,...Object.keys(have).map(x=>+P(x)[1])),OV=LASTOVER;
    const why=MAINON?'keeping your <b>Main</b> the higher-level parent in every DNA makes this route very long. Try <b>Must use</b> instead, or a Main with a higher Max level.':OV?(OV.n==1?`the best routes need your ${DISP(OV.k)}${OV.d?` (DP ${OV.d})`:''} more than once, and you have only one.`:`the best routes need more of your ${DISP(OV.k)}${OV.d?` (DP ${OV.d})`:''} than the ${OV.n} you have.`)
     :lo-hd>=4?`${DISP(tk)} needs DP ${lo}+, and your highest is DP ${hd}, so the chain is long.`
     :!NOC&&tk&&ST[tk]>=2&&!CCk&&!CUk&&!CMk&&!UBX().checked?'with only Rookie catches, the chain is very long.'
     :SEL.length>=3?`${SEL.length} moves make the search very big.`
     :rowsN>24?`${rowsN} Digimon in your list make the search very big.`:'the route is too long to find in time.';
    if(!PROBE&&!MKR)NEXTP={kind:'stop',noCatches:NOC,par:par.length>0};
    const step=par.length?`<div class="bml2" style="margin-top:6px"><small>Or a step at a time:</small> ${par.map(x=>`<button type="button" class="bmkc btgt" data-k="${DISP(x.k)}">${PIC[x.k]?`<img src="${PIC[x.k]}" alt="">`:''}${DISP(x.k)}${parseInt(x.dp)?` <small>${dpl(x.dp)}</small>`:''}</button>`).join('')}</div>`:'';
    return warn(`<b>Stopped: no route found in time${tk?' for '+dn(tk):''}.</b><div>Why: ${why}${SAFEHIT?' The search reached its time limit.':''}</div><div class="bcopts" style="margin-top:6px"><small>Checking what would help&hellip;</small></div>`+step)};
  const overOf=pl=>Object.keys(have).filter(s=>have[s]&&(pl.need[s]||0)>have[s].n);
  const grow=over=>{{const x=over.find(s=>{const q=P(s);return have[s]&&!(+q[1]===0&&canCatch(q[0]))});if(x){const q=P(x);LASTOVER={k:q[0],d:+q[1],n:have[x].n}}}const k0=Object.keys(have).join();over.forEach(s=>have[s].rows.forEach(r=>BITS.add(r._ri)));build(BITS);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}]);return Object.keys(have).join()!==k0};
  // a route that uses one of your Digimon more times than you have it: give each extra use another of your Digimon of the same kind,
  // or a fresh catch (DP 0) when you have none left, then work every step out again and keep the route only if it still does everything asked
  const repair=(pl,noCatch)=>{try{const OH=pl.how;if(Object.keys(OH).some(x=>/\|q$/.test(x)))return null;
    const left={};Object.keys(have).forEach(x=>left[x]=have[x].n);const H2={};
    const alts=x=>{const [k,d,m]=P(x);return Object.keys(have).filter(y=>y!==x&&!have[y].mn&&P(y)[0]===k).sort((a,b)=>{const A=P(a),B=P(b);return (+A[1]!==+d)-(+B[1]!==+d)||(+A[2]!==+m)-(+B[2]!==+m)||(+B[2])-(+A[2])})};
    const catchOK=canCatch;
    const put=(o,h)=>{const e=H2[o];if(e){if(e.t!==h.t||e.from!==h.from||e.a!==h.a||e.b!==h.b)throw 'clash';return}H2[o]=h};
    const evolves=Q=>{const st=ST[Q[0]];if(Q[5]==='1'||st>=3||+Q[2]<EVL[st])return false;return (DEK[Q[0]]||[]).some(e=>+Q[1]>=e.lo&&+Q[1]<=e.hi)};
    // a step's result must not look like one of your own Digimon (the search never makes those)
    const made=o=>{if(have[o])throw 'own';return o};
    const sim=x=>{const h=OH[x];let o;
     if(h.t=='have'){const y=left[x]>0?x:alts(x).find(z=>left[z]>0);
      if(y){left[y]--;o=y;put(o,{t:'have'})}
      else{const k=P(x)[0];if(noCatch||+P(x)[1]!==0||!catchOK(k))throw 'none';const cm=CMXF[ST[k]];o=k+'|0|'+cm+'|0|'+(extraBits(k)|learn(k,trained(cm,CLF[ST[k]])))+'|0'+CLTAG(ST[k]);put(o,{t:'catch'})}}
     else if(h.t=='catch'){o=x;put(o,{t:'catch'})}
     else if(h.t=='evo'){const f=sim(h.from),[k0,d,m,mk,sk,u]=P(f),k=P(x)[0],st=ST[k0];if(trained(+m,startEL(f,H2))<EVL[st])throw 'evo';
      const e=(DEK[k0]||[]).find(e=>e.k===k&&+d>=e.lo&&+d<=e.hi);if(!e)throw 'evo';o=made([k,d,m,mk,evoSk(k,trained(+m,startEL(f,H2)),+sk),u].join('|')+gtag(x));put(o,{t:'evo',from:f,dp:e.dp})}
     else{const a=sim(h.a),b=sim(h.b),A=P(a),B=P(b),k=P(x)[0];if((+A[3])&(+B[3]))throw 'twice';
      const la=trained(+A[2],startEL(a,H2)),lb=trained(+B[2],startEL(b,H2)),hi=Math.max(la,lb),lo=Math.min(la,lb),nm=Math.min(ML,hi+Math.floor(lo/5)),nd=Math.min(CAP,Math.max(+A[1],+B[1])+dUp(A[0],B[0]));if(jogLow(A[0],B[0],lo))throw 'level';
      o=made([k,nd,nm,(+A[3])|(+B[3]),dnaSk(k,trained(nm,1),+A[4],+B[4]),(A[5]==='1'||B[5]==='1')?1:0].join('|')+gtag(x));put(o,{t:'dna',a,b})}
     return o};
    const g=sim(pl.goal),G=P(g);
    if(!anyT&&G[0]!==tk)return null;if(G[5]!=='1'&&+G[2]<need0)return null;if(!skOK(G[0],+G[1],trained(+G[2],startEL(g,H2)),+G[4],SFULL))return null;if(((+G[3])&FULL)!==FULL)return null;
    const np=plan({goal:g,how:H2});if(overOf(np).length)return null;return np}catch(e){return null}};
  // a saved chain brings its own route: rebuild it on the same Digimon instead of searching again
  let GONE=[];
  // rp: the route on screen shown again after a Digimon was deleted or put back. It never becomes a new search: if it can't be rebuilt, it stays as it was.
  const CS0=fix&&fix.rp?[CSADD,CSGOT,CSOK]:null;
  if(fix&&fix.g&&fix.how&&fix.hv&&mode!=='make'){const byId=rowIds(),hv={};let ok=true;const used=new Set(),notes=[];
   const usedUp=k=>{const by=Object.keys(fix.how).filter(x=>{const h=fix.how[x];return h&&(h.from===k||h.a===k||h.b===k)});return by.length>0&&by.every(x=>DONE.has(x))};
   // A missing bank Main needs an explicit choice, even if a lookalike remains. (Not checked again for the route on screen: it isn't shown again while its Main is out of your list.)
   if(!fix.rp)for(const [s,h] of Object.entries(fix.how)){
     const saved=fix.hv[s];
     if(h.t!=='have'||!saved||usedUp(s))continue;
     const ids=saved.r||[],marked=ids.filter(id=>byId.get(id)?.querySelector('.bmn').checked);
     if(saved.mn&&(!ids.length||!byId.has(ids[0]))){
       LAST=null;return warn('Your saved Main is missing. Select the individual you want as Main and search again. Your saved plan is unchanged.')
     }
     if(!saved.mn&&ids.length>1&&marked.length){
       LAST=null;return warn('This older route grouped your Main with other copies. Select your Main and search again before completing any steps.')
     }
   }
   // ckr (added later, older saves don't have it): which copies are the ones got for the "Get" step, when the group also holds one you owned. gk: how many of those are missing.
   // Without ckr, ck counts for every copy of the group, as before.
   Object.keys(fix.hv).forEach(k=>{const o=fix.hv[k],rs=(o.r||[]).map(i=>byId.get(i)).filter(Boolean),cr=Array.isArray(o.ckr)?o.ckr.map(i=>byId.get(i)).filter(Boolean):null;rs.forEach(r=>used.add(r));hv[k]={n:o.n,lv:o.lv,ml:o.ml,mu:o.mu,mn:o.mn,fz:o.fz,q:o.q,s:o.s,ck:o.ck,gn:0,rows:rs,miss:(o.r||[]).length-rs.length+(+o.gn||0),...(cr?{ckr:cr,gk:(+o.gk||0)+o.ckr.length-cr.length}:{})}});
   // copies you owned that count for a reopened "Get" step (co): they stay yours when that step is complete again
   if(fix.co)Object.values(fix.co).forEach(l=>(l||[]).forEach(i=>{const r=byId.get(i);if(r)OWNR.add(r)}));
   // a Digimon whose ID changed (re-imported, re-added) is found again: same species, same Quality, at the same level or higher
   const iv=(r,c)=>{const v=parseInt(r.querySelector(c).value);return isNaN(v)?null:v};
   // Not when the route on screen is shown again right after a delete (rp): the deleted one is missing, nothing takes its place.
   // A Digimon got for a "Get" step (ck) is only replaced by one with the DP and Max level the route counts on: otherwise that step opens again.
   Object.keys(hv).forEach(k=>{const o=hv[k],[kk,dp,km]=k.split('|');for(;o.miss>0;o.miss--){
     const c=o.mn||fix.rp?[]:[...byId.values()].filter(r=>!used.has(r)&&!r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked&&key(r.querySelector('.bnm').value)===kk&&(o.q==null||o.n>1||iv(r,'.bqy')===o.q)&&(iv(r,'.blv')||0)>=(o.lv||0)&&(!o.ck||(iv(r,'.bdp')||0)===+dp&&(iv(r,'.bml')??-1)>=+km));
     c.sort((a,b)=>((iv(a,'.bdp')||0)==dp?0:1)-((iv(b,'.bdp')||0)==dp?0:1)||(iv(a,'.blv')||0)-(iv(b,'.blv')||0));
     // gone because a step you've already done used it up: that's fine, the route doesn't need it any more
     if(!c.length&&usedUp(k))continue;
     if(!c.length){o.gn++;if(fix.how[k]&&fix.how[k].t==='have')GONE.push(`${DISP(kk)}${o.lv?' (Lv '+o.lv+')':''}${o.q!=null?' Quality '+o.q:''}`);continue}used.add(c[0]);o.rows.push(c[0])}
    delete o.miss;if(o.ckr)o.gk=Math.min(o.gk,o.gn);
    // the same Digimon may be higher now: use its new level, and flag a DP or Max level that no longer matches the plan
    o.rows.forEach(r=>{const l=iv(r,'.blv'),d=iv(r,'.bdp')||0,m=iv(r,'.bml');if(o.n===1&&l&&l>(o.lv||0))o.lv=l;
     if(d!==+dp)notes.push(`<b>${DISP(kk)}</b> has DP ${d} now, but this chain was planned with DP ${dp}, so it may digivolve into a different form. Check its steps.`);
     if(m!=null&&o.ml!=null&&m!==o.ml&&!(o.s&&m>o.ml))notes.push(`<b>${DISP(kk)}</b> has Max level ${m} now, but this chain was planned with ${o.ml}. Check its steps.`)})});
   // a step you've done whose result the saved route doesn't point to (saved before you pressed Done): find that Digimon in your list
   // a Digimon a done step already used up isn't held for it any more (after a level-up it's the same Digimon in its new form)
   Object.keys(hv).forEach(k=>{if(!usedUp(k))return;hv[k].rows.forEach(r=>used.delete(r));hv[k].rows=[];hv[k].gn=0});
   Object.keys(fix.how).forEach(x=>{const h=fix.how[x];if(fix.rp||!h||(h.t!=='evo'&&h.t!=='dna')||!DONE.has(x)||usedUp(x))return;if(hv[x]&&hv[x].rows.length)return;
    const [kk,dp,ml]=x.split('|'),c=[...byId.values()].filter(r=>!used.has(r)&&!r.querySelector('.bnu').checked&&key(r.querySelector('.bnm').value)===kk&&(iv(r,'.bdp')||0)===+dp&&(iv(r,'.bml')==null||iv(r,'.bml')>=+ml));
    if(!c.length)return;c.sort((a,b)=>(iv(a,'.bml')||0)-(iv(b,'.bml')||0));const r=c[0];used.add(r);hv[x]={n:1,lv:iv(r,'.blv')||0,ml:iv(r,'.bml'),q:iv(r,'.bqy'),rows:[r]}});
   // Digimon deleted from your list don't change the route: they show as missing (gn). One you got for a "Get" step (ck) opens that step again,
   // and the copies still in your list count for it. Not when catches are off, or once a step you've done has used one of its copies.
   {const anyUse=k=>Object.keys(fix.how).some(x=>{const h=fix.how[x];return !!h&&(h.from===k||h.a===k||h.b===k)&&(DONE.has(x)||[...ODN].some(y=>y.startsWith(x+'@')))}),idOf=new Map([...byId].map(([i,r])=>[r,i]));
    // with ckr, only a missing got copy (gk) opens the step; the copies you owned that stay count for it (OWNR keeps them yours)
    Object.keys(hv).forEach(k=>{const o=hv[k];if(!o.ck||!o.gn||o.ckr&&!o.gk||NOC||fix.how[k]?.t!=='have'||anyUse(k))return;
     if(o.ckr)o.rows.forEach(r=>{if(!o.ckr.includes(r))OWNR.add(r)});
     fix.how={...fix.how,[k]:{t:'catch',ck:o.ck}};if(o.rows.length){fix.cg={...(fix.cg||{}),[k]:o.rows.map(r=>idOf.get(r))};if(fix.kp&&!PROBE){CSGOT[k]=o.rows.slice();CSOK[k]=o.rows.slice();CSADD[k]=o.rows.length}}o.rows.forEach(r=>used.delete(r));delete hv[k]})}
   if(notes.length)FIXMSG='<div class="bcw bwarn">'+[...new Set(notes)].join('<br>')+'</div>';
   // re-check the saved route's moves with today's rules (a chain saved before a rule change could carry a move it can't really have)
   const reSk=(how,x,M)=>{if(x in M)return M[x];const h=how[x],p=P(x);let v;if(!h||h.t==='have'||h.t==='catch')v=+p[4]||0;else v=skAt(how,x,trained(+p[2],startEL(x,how)),M);M[x]=v;return v},
    skAt=(how,x,l,M)=>{const h=how[x],k=P(x)[0];if(h?.t==='evo')return evoSk(k,l,reSk(how,h.from,M));if(h?.t!=='dna')return reSk(how,x,M);const cut=y=>fix.tc?.[y]!=null&&fix.tc[y]<+P(y)[2]?skAt(how,y,fix.tc[y],M):reSk(how,y,M);return dnaSk(k,l,cut(h.a),cut(h.b))};
   const movesOK=(how,g)=>{if(!SEL.length)return true;const M={};reSk(how,g,M);if(Object.keys(M).some(x=>M[x]!==(+P(x)[4]||0)))return false;const G=P(g);return skOK(G[0],+G[1],+G[2],M[g],SFULL)};
   // re-check every DNA step with today's DNA table (DW2 Online has changed results, e.g. the H-Kabuterimon + Data Mega fix)
   const dnaOK=how=>Object.keys(how).every(x=>{const h=how[x];if(!h||h.t!=='dna')return true;const A=ALL.find(d=>KEY(d.n)===KEY(P(h.a)[0])),B=ALL.find(d=>KEY(d.n)===KEY(P(h.b)[0]));if(!A||!B)return true;const J=jogOf(A.n,B.n);if(J)return KEY(J)===P(x)[0];return [combine(A,B,+P(x)[1]),combine(A,B)].some(r=>{const rn=String(r.nm);return KEY(PROP[rn.toLowerCase()]||rn)===KEY(P(x)[0])})});
   if(ok&&fix.how[fix.g]&&((!anyT&&P(fix.g)[0]!==tk)||(NOC&&Object.values(fix.how).some(h=>h.t==='catch')))){
     ok=false;FIXMSG='<div class="bcw">The saved route conflicts with the current target or catch restrictions. Searching again with your settings.</div>';
   }
   if(ok&&fix.how[fix.g]&&!dnaOK(fix.how)){ok=false;FIXMSG='<div class="bcw">A DNA step in this saved chain gives a different Digimon since a DW2 Online update, so I planned the route again.</div>'}
   if(ok&&fix.how[fix.g]&&!movesOK(fix.how,fix.g)){ok=false;FIXMSG='<div class="bcw">This saved chain was planned with older move rules and doesn&rsquo;t work under the current ones, so I planned the route again.</div>'}
   const R0fix=R,H0fix=have;
   if(ok&&fix.how[fix.g]){have=hv;R={goal:fix.g,how:fix.how};PL0=plan(R);if(fix.tc)PL0.tcap={...fix.tc};QNOTE=fix.qn=/ is added<|fits this chain<|Your list now has /.test(fix.qn||'')?'':fix.qn||'';FIXED=true;if(fix.note)FIXMSG+=fix.note;if(!fix.kp&&!PROBE){CSADD={};CSGOT={};CSOK={}}
    // Digimon added to your list since (caught in bulk, imported into your DigiBank) that fit a "Get" card: checked once the saved route is shown
    if(!fix.nofill){const RX=resExcl(),INR=new Set(Object.keys(hv).filter(k=>fix.how[k]&&fix.how[k].t!=='catch').flatMap(k=>hv[k].rows.slice(0,PL0.need[k]||1))),FREE=[...byId.values()].filter(r=>!INR.has(r)&&!RX.has(r._bid)&&!r.querySelector('.bnu').checked&&!r.querySelector('.bmn').checked&&r.querySelector('.bnm').value.trim()),FILL={};
     // Offered: a copy at least as good as planned, one this chain already counted, or one added to your DigiBank after the chain was saved. The route check decides.
     const AT=fix.src?+(pjRaw()[fix.src]||{}).at||0:0,since=r=>AT>0&&/^b[0-9a-z]{12,}$/.test(r._bid||'')&&parseInt(r._bid.slice(1,-4),36)>AT,
      MINE=new Map();Object.keys(fix.cg||{}).forEach(c=>(fix.cg[c]||[]).forEach(i=>{const r=byId.get(i);if(r)MINE.set(r,c)}));
     Object.keys(fix.how).forEach(c=>{if(fix.how[c].t!=='catch')return;const [kk,dp,ml]=P(c),
      L=FREE.filter(r=>key(r.querySelector('.bnm').value)===kk&&(iv(r,'.bdp')||0)===+dp&&iv(r,'.bml')!=null&&(MINE.has(r)?MINE.get(r)===c:iv(r,'.bml')>=+ml||since(r)));
      if(L.length)FILL[c]=L.sort((a,b)=>MINE.has(b)-MINE.has(a)||iv(a,'.bml')-iv(b,'.bml'))});
     if(Object.keys(FILL).length)PENDFILL={fill:FILL,back:fix}}
    const bad=checkRoute(PL0);
    if(bad?.fatal){
     // A chain saved by an older version can ask for something impossible. Plan it again and leave the save alone.
     PENDFILL=null;FIXED=false;PL0=null;R=R0fix;have=H0fix;QNOTE='';
     FIXMSG=bad.loss?`<div class="bcw"><b>Planned again to keep your moves.</b> ${bad.text.replace('This route','The saved route').replace(/ Choose another.*/,'')} Your saved chain hasn&rsquo;t been changed.</div>`:'<div class="bcw">This saved chain has a step that can&rsquo;t be done ('+bad.text+'), so I planned the route again. Your saved chain hasn&rsquo;t been changed.</div>';
    }else if(bad)FIXMSG+='<div class="bcw bwarn"><b>Check the levels in this chain.</b> '+bad.text+' Press Find Route for a new plan.</div>'}
   else if(GONE.length)FIXMSG=`<div class="bcw"><b>Some Digimon in this saved chain aren&rsquo;t in your list any more:</b> ${GONE.map(E_).join(', ')}. Here&rsquo;s a new route from your list. Your saved chain hasn&rsquo;t been changed.</div>`;
   else if(!FIXMSG)FIXMSG='<div class="bcw">Your Digimon have changed since this chain was saved, so I planned the route again. Your saved chain hasn&rsquo;t been changed.</div>'}
  // shown again after a delete or Undo, but it couldn't be rebuilt: keep the route on screen as it was (its deleted Digimon show as missing), no new search
  if(CS0&&!FIXED&&LAST&&LAST.goal&&LAST.how&&LAST.have){[CSADD,CSGOT,CSOK]=CS0;PENDFILL=null;have=LAST.have;R={goal:LAST.goal,how:LAST.how};PL0=plan(R);if(LAST.tc)PL0.tcap={...LAST.tc};FIXED=true;FIXMSG='';QNOTE='';['sm','tc','tl'].forEach(z=>{if(LAST[z])fix[z]=LAST[z]})}
  // The saved route can't be used: search again with today's move list, not the saved one.
  if(SELF&&!FIXED)return yield* solveNow(mode,{...fix,sel:null},mkr);
  // which saved plan this route belongs to: only that plan's route is ever saved back when you press Done
  SRCN=FIXED?fix.src||null:(fix&&fix.keep?SRC0:null);
  if(!FIXED&&fix&&fix.src&&ACTIVE_SAVE===fix.src)FIXMSG+=`<div class="bcl bcrepl">Want to follow this new route instead? <button class="qbtn" type="button" data-k="repl">Replace &ldquo;${E_(fix.src)}&rdquo; with this route</button></div>`;
  // "I got it": put the new Digimon's real stats into the chain you're on and check every step still works
  if(!FIXED&&fix&&fix.keep&&LAST&&LAST.goal&&mode!=='make'){let why='';
   // Digimon of this route deleted from your list (not used up by a done step): they stay missing in the route worked out now
   const GN=goneOf();
   // A catch that is good enough for its step (same Digimon and DP, at least the planned Max level, not above the level the step stops at)
   // never changes the route: the step keeps its planned values and gets your copy. The copies of one step needn't be the same.
   // Used when working the route out again with the real numbers isn't possible (kinds that differ, two steps that need the same Digimon).
   const stepStop=(x,H,T)=>{let m=Infinity;const up=(y,n)=>{if(n>6)return;for(const s of Object.keys(H)){const h=H[s];if(h.t==='evo'&&h.from===y)up(s,n+1);if(h.t==='dna'&&(h.a===y||h.b===y))m=Math.min(m,T&&T[y]!=null?T[y]:+P(y)[2])}};up(x,0);return m===Infinity?+P(x)[2]:m};
   const goodCopy=(x,r)=>{const g=c=>{const v=parseInt(r.querySelector(c).value);return isNaN(v)?null:v},C=P(x),n=key(r.querySelector('.bnm').value),m=g('.bml'),l=g('.blv')||0,s=stepStop(x,LAST.how,LAST.tc);
    return n!==C[0]?`it isn&rsquo;t a ${DISP(C[0])}`:(g('.bdp')||0)!==+C[1]?`it has DP ${g('.bdp')||0}, and this step needs DP ${C[1]}`:m==null||m<+C[2]?`its Max level (${m??'not set'}) is lower than the ${C[2]} this step needs`:l>s?`it is already Lv ${l}, and this step needs it at Lv ${s} or lower`:''};
   let BADC='';// why the copy you just added doesn't count
   const keepPlan=()=>{
    if(!LAST||!LAST.goal||!fix.cs&&!fix.fill)return null;
    const OH=LAST.how,OV=LAST.have,T={...(LAST.tc||{})},how={...OH},hv={},ids=new Map();rowIds().forEach((r,k)=>ids.set(r,k));
    // a Main ticked after the search: that needs a new route
    if(MAINON){const M=Object.keys(OV).filter(k=>OV[k].mn&&OH[k]);if(!M.length&&!/\|q$/.test(LAST.goal)||!DONE.size&&!M.some(k=>OV[k].rows.some(r=>r.isConnected&&r.querySelector('.bmn').checked)))return null}
    Object.keys(OV).forEach(k=>{const o=OV[k];hv[k]={n:o.n,lv:o.lv,ml:o.ml,mu:o.mu,mn:o.mn,fz:o.fz,q:o.q,s:o.s,ck:o.ck,gn:GN[k]?GN[k].m:0,r:(o.rows||[]).filter(r=>r.isConnected&&ids.has(r)).map(r=>ids.get(r)),...(o.ckr?{ckr:o.ckr.filter(r=>r.isConnected&&ids.has(r)).map(r=>ids.get(r)),gk:GN[k]?GN[k].g:0}:{})}});
    let got=0,part=null,bad=BADC;const taken=new Set();
    if(fix.fill)Object.keys(fix.fill).forEach(x=>{CSGOT[x]=fix.fill[x].filter(r=>r.isConnected)});
    for(const x of Object.keys(OH)){if(OH[x].t!=='catch'||!CSGOT[x])continue;const nd=(LAST.need||{})[x]||1,here=r=>r.isConnected&&ids.has(r)&&!taken.has(r),good=CSGOT[x].filter(r=>here(r)&&!goodCopy(x,r)),ok=(CSOK[x]||[]).filter(here);
     // enough copies that are as good as planned complete the step. Otherwise the copies that already count stay counted.
     const L=good.length>=nd||good.length>ok.length?good:ok;
     if(x===fix.cs&&!L.includes(fix.row)){bad=bad||goodCopy(x,fix.row)||'it can&rsquo;t be used together with the ones you have';if(nd<2)return null}
     CSOK[x]=L.slice(0,nd);CSOK[x].forEach(r=>taken.add(r));CSADD[x]=CSOK[x].length;got+=CSOK[x].length;if(x===fix.cs)part={ad:CSOK[x].length,nd};
     if(L!==good||L.length<nd)continue;
     const R=L.slice(0,nd),v=(r,c)=>parseInt(r.querySelector(c).value),q=R.map(rQ).filter(z=>z!=null);
     how[x]={t:'have'};hv[x]={n:nd,lv:Math.max(...R.map(r=>v(r,'.blv')||0)),ml:+P(x)[2],q:q.length?Math.max(...q):null,s:1,ck:OH[x].ck||x,r:R.map(r=>ids.get(r)),...(R.some(r=>OWNR.has(r))?{ckr:R.filter(r=>!OWNR.has(r)).map(r=>ids.get(r)),gk:0}:{})};
     // a copy that can go higher stops at the planned level, so everything after it stays as planned
     if(R.some(r=>v(r,'.bml')>+P(x)[2])){const up=(y,n)=>{if(n>6)return;for(const s of Object.keys(OH)){const h=OH[s];if(h.t==='evo'&&h.from===y)up(s,n+1);if(h.t==='dna'&&(h.a===y||h.b===y)&&T[y]==null)T[y]=+P(y)[2]}};up(x,0)}
    }
    const nm=E_(fix.nm||''),note=fix.fill?`<b>Your list now has ${got} of the Digimon this chain asked you to get</b>, so the route uses yours.`:
     bad?`<b>Your ${nm} is in your list, but it doesn&rsquo;t count for this step:</b> ${bad}. The route stays the same (${part.ad} of ${part.nd} added).`:
     part&&part.ad<part.nd?`<b>Your ${nm} is added</b> (${part.ad} of ${part.nd}). The route stays the same: get ${part.nd-part.ad} more.`:`<b>Your ${nm} fits this chain</b>, so the route stays the same.`;
    return {g:LAST.goal,how,hv,tc:Object.keys(T).length?T:null,tl:LAST.tl||0,sel:LAST.sel,sm:LAST.sm||null,src:SRC0||null,nofill:1,kp:1,...(fix.back&&fix.back.rp?{rp:1}:{}),note:`<div class="bcl bckp" style="margin:6px 0">${note}</div>`}};
   try{const OH=LAST.how,OV=LAST.have,LN=LAST.need||{},GRP={},WEAK=[];let M={},H2={},NOTROW='',PART=null,FILLN=0,TEST=false;
    // a step's marks after its 6 fields (|q = your Main's line, #f.. = a fodder copy) stay on the rebuilt step
    // and a step whose Digimon-ID bits come out different (or that now looks like one of your Digimon) keeps the old ones as a mark (before the |q Main mark, which has to stay last), so steps that were separate stay separate
    const tail=(x,o)=>{const t=x.split('|').slice(6),om=x.split('|')[3],nm=o.split('|')[3];if(om!==nm||(!t.length&&have[o]))t.unshift('#k'+om);return t.length?'|'+t.join('|'):''};
    const rowKey=r=>Object.keys(have).find(k=>have[k].rows.includes(r));
    const fail=t=>{why=t;throw 'f'};
    const val=(r,c)=>{const v=parseInt(r.querySelector(c).value);return isNaN(v)?null:v};
    // ck: this Digimon was got for a "Get" step (its key then), so deleting it opens that step again. gn: copies of it deleted from your list.
    // OK: the copies got for that step. Grouped with one you owned already (same numbers), ckr lists the got ones: deleting one of those opens the step again,
    // deleting the one you owned shows "missing". A group of got copies only keeps no ckr, as before. gk: got copies of it deleted from your list.
    const mark=(o,x,ck,OK)=>{const v=have[o];if(!v)return;const g=GN[x]?GN[x].m:0,gk=GN[x]&&GN[x].g||0,c0=ck||OV[x]&&OV[x].ck,rs=v.rows||[],
      gr=c0?rs.filter(r=>OK.includes(r)&&!OWNR.has(r)):[],G0=v.ck?(v.ckr||rs):[],R=rs.filter(r=>gr.includes(r)||G0.includes(r)),gk1=Math.max(gk,v.gk||0),c=R.length||gk1?(gr.length?c0:v.ck||c0):null,all=c&&R.length===rs.length&&!gk1;
     if(g||c!==(v.ck||null)||!!(c&&!all)!==!!v.ckr||c&&!all&&R.length!==v.ckr.length){const n={...v,...(g?{gn:g}:{})};delete n.ckr;delete n.gk;if(c){n.ck=c;if(!all){n.ckr=R;n.gk=gk1}}else delete n.ck;have[o]=n}};
    // The copies of one step may differ. The plan uses the weakest one's Max level, and the stronger ones stop there. nd: how many the step needs (the missing ones count as equal to these).
    const merge=(L,nd,cap)=>{const ks=[...new Set(L.map(rowKey))];if(!L.length||ks.some(z=>!z))fail('a Digimon this chain uses is no longer in your list');
     const top=Math.max(...L.map(r=>val(r,'.blv')||0)),m=Math.min(...L.map(r=>val(r,'.bml')??0),cap??Infinity);
     if(ks.length===1&&L.length>=nd&&+P(ks[0])[2]===m)return ks[0];
     if(top>m)fail(`one is already Lv ${top}, and another can only reach Lv ${m}`);
     const A=ks.map(P),k=[A[0][0],A[0][1],m,A.reduce((t,p)=>t|+p[3],0),A.reduce((t,p)=>t&+p[4],-1),0].join('|'),was=have[k];
     ks.forEach(z=>{if(z===k)return;const R=have[z].rows.filter(r=>!L.includes(r)),n=have[z].n-have[z].rows.length+R.length;if(n>0)have[z]={...have[z],n,rows:R};else delete have[z]});
     const rows=[...new Set([...L,...(was?was.rows:[])])],q=L.map(rQ).filter(z=>z!=null);
     have[k]={...(was||{}),n:(was?was.n-was.rows.length:0)+rows.length+Math.max(0,nd-L.length),lv:top,ml:m,q:q.length?Math.max(...q):null,rows,s:1};
     if(L.some(r=>val(r,'.bml')>m))WEAK.push(k);return k};
    const sim=x=>{if(x in M)return M[x];const h=OH[x];let o;
     // a step you've already done: start from the Digimon it made, as it is in your list now
     const dr=DONE.has(x)&&OV[x]&&(OV[x].rows||[]).find(r=>r.isConnected),dk=dr&&rowKey(dr);
     if(dk){o=dk;H2[o]={t:'have'};mark(o,x,null,OV[x].ckr||OV[x].rows||[])}
     else if(h.t=='have'){const r=(OV[x]&&OV[x].rows||[]).find(r=>r.isConnected),k=r&&rowKey(r);if(!k)fail('a Digimon this chain uses is no longer in your list');const nd=LN[x]||1;o=OV[x].s?merge(OV[x].rows.filter(r=>r.isConnected).slice(0,nd),nd,OV[x].ml):k;H2[o]={t:'have'};mark(o,x,null,OV[x].ckr||OV[x].rows||[])}
     else if(h.t=='catch'){const nd=LN[x]||1,L=GRP[x];
      if(x===fix.cs&&nd<2){o=rowKey(fix.row);if(!o)fail('it could not be added');H2[o]={t:'have'};mark(o,x,h.ck||x,[fix.row])}
      else if(L&&(L.length>=nd||TEST)){o=merge(L,nd);H2[o]={t:'have'};mark(o,x,h.ck||x,L);if(!TEST)FILLN+=nd}
      // some of the copies a step needs: the step stays a "Get" card and counts the ones you have (#c: not the same as one you own with the same numbers)
      else{o=have[x]?x+'|#c':x;if(o!==x)[CSGOT,CSOK].forEach(Z=>{if(Z[x])Z[o]=Z[x]});if(L)CSADD[o]=L.length;H2[o]=h.ck?{t:'catch',ck:h.ck}:{t:'catch'};if(L){FILLN+=L.length;if(x===fix.cs)PART={ad:L.length,nd}}}}
     else if(h.t=='evo'){const f=sim(h.from),[k0,d,m,mk,sk,u]=P(f),k=P(x)[0],st=ST[k0];
      if(u!=='1'&&+m<EVL[st])fail(`${DISP(k0)}&rsquo;s Max level (${m}) is below Lv ${EVL[st]}, so it can&rsquo;t digivolve into ${DISP(k)}`);
      const e=(DEK[k0]||[]).find(e=>e.k===k&&+d>=e.lo&&+d<=e.hi);if(!e)fail(`at DP ${d}, ${DISP(k0)} digivolves into something other than ${DISP(k)}`);
      {const o0=[k,d,m,mk,evoSk(k,trained(+m,startEL(f,H2)),+sk),u].join('|');o=o0+tail(x,o0)}H2[o]={t:'evo',from:f,dp:e.dp}}
     else{const a=sim(h.a),b=sim(h.b),A=P(a),B=P(b),k=P(x)[0];
      // you choose when to digivolve, so a parent can be trained to its Max level and stay as it is
      // ...but a partner the route trains only part way (so your Main stays the higher-level parent) keeps that cap
      // (one already above its cap counts at the level it really has)
      const LT=LAST.tc||{},lvl=(Q,id,x2)=>LT[id]!=null?Math.min(+Q[2],Math.max(LT[id],startEL(x2,H2))):+Q[2];
      const la=lvl(A,h.a,a),lb=lvl(B,h.b,b),hi=Math.max(la,lb),lo=Math.min(la,lb),nm=Math.min(ML,hi+Math.floor(lo/5)),nd=Math.min(CAP,Math.max(+A[1],+B[1])+dUp(A[0],B[0]));if(jogLow(A[0],B[0],lo))fail(`both parents of ${DISP(k)} have to reach Lv 31`);
      {const kept=(s,X,l)=>l<+X[2]?learnedAt(X[0],l,+X[4],H2[s].t==='dna'?null:s,H2[s].from?()=>+P(H2[s].from)[4]:null):+X[4],o0=[k,nd,nm,(+A[3])|(+B[3]),dnaSk(k,trained(nm,1),kept(a,A,la),kept(b,B,lb)),(A[5]==='1'||B[5]==='1')?1:0].join('|');o=o0+tail(x,o0)}H2[o]={t:'dna',a,b,la,lb}}
     M[x]=o;return o};
    const work=()=>{
    const g=sim(LAST.goal),G=P(g);
    if(!anyT&&G[0]!==tk)fail(`the chain would no longer end at ${DISP(tk)}`);
    if(G[5]!=='1'&&+G[2]<need0)fail(`the final ${DISP(G[0])} would only reach Max level ${G[2]}, and this chain needs ${need0}`);
    if(!skOK(G[0],+G[1],+G[2],+G[4],SFULL))fail('the final Digimon would no longer learn every move you picked');
    if(((+G[3])&FULL)!==FULL)fail('a Must use Digimon would no longer be in the chain');
    let pl=plan({goal:g,how:H2});if(overOf(pl).length)fail('it would need more copies of a Digimon than you have');
    // Copies that need different training stops stay separate steps.
    pl=splitStops(pl);
    {const bad=checkRoute(pl);if(bad)fail(bad.text.charAt(0).toLowerCase()+bad.text.slice(1).replace(/\.$/,''))}
    return [g,pl]};
    // Would the whole route still work with these copies? Nothing is kept from this check.
    const broken=()=>{const h0=have;have={...have};M={};H2={};TEST=true;why='';try{work();return ''}catch(e){return why||'the route can&rsquo;t be worked out with it'}finally{have=h0;M={};H2={};WEAK.length=0;TEST=false;why=''}};
    // The largest set of your copies that can be used together and keeps the route working. Equal sets: the one closest to the plan.
    const choose=(x,pool)=>{const nd=LN[x]||1,C=P(x),pm=+C[2],A=pool.filter(r=>r.isConnected&&rowKey(r)&&!Object.keys(GRP).some(y=>y!==x&&GRP[y].includes(r))&&key(r.querySelector('.bnm').value)===C[0]&&(val(r,'.bdp')||0)===+C[1]&&val(r,'.bml')!=null),old=CSOK[x]||[];
     const sets=[...new Set(A.map(r=>val(r,'.bml')))].map(m=>({m,L:A.filter(r=>val(r,'.bml')>=m&&(val(r,'.blv')||0)<=m).sort((a,b)=>val(a,'.bml')-val(b,'.bml')||old.includes(b)-old.includes(a)).slice(0,nd)})).filter(z=>z.L.length)
      .sort((a,b)=>b.L.length-a.L.length||(b.m>=pm)-(a.m>=pm)||(a.m>=pm?a.m-b.m:b.m-a.m));
     let first='';NOTROW='';for(const z of sets){GRP[x]=z.L;const w=broken();if(!w)return z.L;first=first||w;if(!NOTROW&&z.L.includes(fix.row))NOTROW=w}
     delete GRP[x];BADC=first;return null};
    // the other steps you are still collecting for
    Object.keys(OH).forEach(y=>{if(OH[y].t==='catch'&&y!==fix.cs&&!fix.fill?.[y]&&CSOK[y]){const L=CSOK[y].filter(r=>r.isConnected&&rowKey(r));if(L.length)GRP[y]=L}});
    if(fix.cs){const A=CSGOT[fix.cs]=(CSGOT[fix.cs]||[]).filter(r=>r.isConnected);if(!A.includes(fix.row))A.push(fix.row)}
    if(fix.cs&&(LN[fix.cs]||1)>1){const x=fix.cs,L=choose(x,CSGOT[x]);
     if(!L){BADC=goodCopy(x,fix.row)&&BADC?`with it, ${BADC}`:'';throw 'copy'}
     CSOK[x]=L;
     if(!L.includes(fix.row)){const m=val(fix.row,'.bml'),l=val(fix.row,'.blv')||0,top=Math.max(...L.map(r=>val(r,'.blv')||0)),low=Math.min(...L.map(r=>val(r,'.bml')));
      BADC=NOTROW?`with it, ${NOTROW}`:m!=null&&m<top?`it can only reach Lv ${m}, and one you already added is Lv ${top}`:l>low?`it is already Lv ${l}, and one you already added can only reach Lv ${low}`:goodCopy(x,fix.row);throw 'copy'}}
    if(fix.fill){const taken=new Set();let any=false;Object.keys(fix.fill).forEach(x=>{if(!OH[x])return;const A=CSGOT[x]=fix.fill[x].filter(r=>r.isConnected&&!taken.has(r)),L=A.length?choose(x,A):null;if(L){any=true;CSOK[x]=L;L.forEach(r=>taken.add(r))}});BADC='';if(!any)throw 'copy'}
    const [g,pl]=work();
    R={goal:g,how:pl.how};PL0=pl;FIXED=true;
    // a Best stats route keeps its Fodder marks and training caps
    if(LAST.sm)fix.sm={...LAST.sm,f:(LAST.sm.f||[]).map(x=>M[x]||x)};WEAK.forEach(z=>{if(pl.how[z])(pl.tcap??={})[z]??=+P(z)[2]});fix.tc=pl.tcap;if(LAST.tl)fix.tl=LAST.tl;
    const nr=fix.row,v=c=>nr.querySelector(c).value;QNOTE=fix.fill?((fix.back&&fix.back.qn)||'')+`<div class="bcl" style="margin:6px 0"><b>Your list now has ${FILLN} of the Digimon this chain asked you to get</b>, so the route uses yours.</div>`:PART?`<div class="bcl" style="margin:6px 0"><b>Your ${E_(fix.nm)} is added</b> (${PART.ad} of ${PART.nd}). The route stays the same: get ${PART.nd-PART.ad} more.</div>`:`<div class="bcl" style="margin:6px 0"><b>Your ${E_(fix.nm)} fits this chain</b> (Level ${E_(v('.blv')||'?')}, Max level ${E_(v('.bml'))}, DP ${E_(v('.bdp')||0)}), so the route stays the same with its real stats.</div>`}
   catch(e){const kp=solve._why?null:keepPlan();if(kp)return yield* solveNow(mode,kp,mkr);if(fix.fill&&fix.back){CSADD={};CSGOT={};CSOK={};const B=fix.back;have=LAST.have;R={goal:LAST.goal,how:LAST.how};PL0=plan(R);FIXED=true;QNOTE=B.qn||'';['sm','tc','tl'].forEach(z=>{if(B[z])fix[z]=B[z]})}else{if(!why)why='I couldn&rsquo;t check it against the chain you were on';why=solve._why=solve._why||why;CSADD={};CSGOT={};CSOK={};FIXMSG=`<div class="bcw"><b>Your ${E_(fix.nm)} doesn&rsquo;t fit the chain you were on:</b> ${why}. I planned a new route with it.</div>`}}}
  // a new route you'll see (not a background check for the route option tabs) starts the copy counts again
  if(!FIXED&&!PROBE&&!MKR){CSADD={};CSGOT={};CSOK={}}
  let progression=false,searchByMoves=false;
  const longPlans=[];let deepLater=null,ahead=null;
  if(!FIXED){
  // Minimum DP for the final evolution, including DP-dependent DNA results.
  // Count actual resources separately from species so repeated partners remain legal.

  function* searchByRequirements(gd=0,deep=false){
    if(!targeted||anyT||PROBE||!tk||JGON)return;
    const owned=Object.keys(have),peak=Math.max(...owned.map(x=>+P(x)[1]));
    const parents=Object.entries(DEK).flatMap(([k,edges])=>edges.filter(e=>e.k===tk).map(e=>[k,e]));
    let longDP=parents.length>0&&parents.every(([,e])=>e.lo>=peak+(deep?3:6))&&!owned.some(x=>P(x)[0]===tk);
    if(deep&&!longDP||!longDP&&SEL.length<3)return;
    const minimum=Math.min(...parents.map(([,e])=>e.lo));
    const swaps=new Map(),outputs=new Set();
    for(const table of Object.values(RT))for(const r of Object.values(table))outputs.add(r);
    for(const r of outputs){
      const s=swOf(CNAME[r]||TNAME[r]||r);
      if(s)swaps.set(r,{d:s.dp,k:KEY(s.t)});
      if(r===tk||s&&KEY(s.t)===tk&&s.dp<minimum)longDP=false;
    }
    const moveSearch=!longDP;
    const statSearch=bestMode&&moveSearch;
    if(moveSearch&&SEL.length<3)return;
    const targetLine=new Set([tk]);
    for(let i=0;i<3;i++)for(const [k,edges] of Object.entries(DEK))
      if(edges.some(e=>targetLine.has(e.k)&&minimum>=e.lo&&minimum<=e.hi))targetLine.add(k);
    const count=n=>{let c=0;for(;n;n&=n-1)c++;return c};
    const width=24+8*SEL.length+4*count(FULL);
    const routes=new Map(),edges=new Map();
    // Cache transitions shared by copies and successive DP levels.
    const outputsOf=(a,b,d)=>{
      const id=a+'/'+b;
      if(!edges.has(id))edges.set(id,[...new Set([RT[a]?.[b],RT[b]?.[a]].filter(Boolean))]);
      return edges.get(id).flatMap(r=>{const s=swaps.get(r);return s&&d>=s.d?[s.k,r]:[r]});
    };
    // Moves of your own Digimon it carries, as in the quick search.
    const got=(g,st,lv,max,born)=>st>=g&&(lv<max&&lv%10>1&&lv%10<5?lv-lv%10+1:lv)>=10*Math.max(g,born)+2;
    const forms=root=>{
      const list=[root];
      for(let i=0;i<list.length;i++){
        const a=list[i];if(ST[a.k]>=3||a.level<EVL[ST[a.k]])continue;
        for(const e of openF(a.k,a.d))
          list.push({...a,k:e.k,sk:evoSk(e.k,a.level,a.sk),prev:a,edge:e.dp,steps:a.steps+1,gp:a.gp>3&&got(a.gp&3,ST[e.k],a.level,a.m,0)?a.gp&3:a.gp});
      }
      return list;
    };
    const key=x=>!x.prev&&x.sid||[x.k,x.d,x.m,x.mask,x.sk,0].join('|')+(x.gp?'|g'+x.gp:'')+(x.main?'|q':'');
    const materialize=x=>{
      const how={};
      const visit=t=>{
        let id=key(t);
        if(t.prev||!t.sid){
          const from=t.prev?visit(t.prev):null;
          const a=t.prev?null:visit(t.a),b=t.prev?null:visit(t.b);
          const base=id;let suffix=0;
          while(have[id]||how[id]&&(from?how[id].from!==from:how[id].a!==a||how[id].b!==b))id=base+'|made'+(++suffix);
          how[id]=from?{t:'evo',from,dp:t.edge}:{t:'dna',a,b};
          return id;
        }
        how[id]={t:t.catch?'catch':'have'};
        return id;
      };
      const goal=visit(x),r={goal,how},pl=plan(r);
      if(overOf(pl).length||pl.acq!==x.acq||pl.dna!==x.rounds||!keepsMain(pl))return;
      const sig=JSON.stringify(pl.order.map(s=>[s,how[s].a,how[s].b,how[s].from]));
      if(!routes.has(sig))routes.set(sig,{r,pl,cost:pl.acq*3000+pl.dna*1000+x.steps+x.work+VP*(x.missed||0)});
    };
    for(const catches of deep===2?[]:[false,true]){
      if(catches&&(NOC||routes.size))break;
      const pool=[],roots=seeds.concat(catches?mkCatch(3):[]);
      for(const [sid] of roots){
        const [k,d,m,mask,sk,u]=P(sid),hv=have[sid];
        if(+u)continue;
        const start=startEL(sid,{}),level=trained(+m,start);
        const gs=gd&&have[sid]?.g||0;if(gs>GX)continue;
        const root={sid,gp:gs,k,d:+d,m:+m,mask:+mask,sk:+sk,level,main:!!hv?.mn,catch:!hv,
          strength:statSearch&&hv?Math.max(0,...hv.rows.map(rawStat)):0,steps:0,work:Math.max(0,level-start),rounds:0,acq:hv?0:1};
        for(const a of forms(root)){
          if(moveSearch&&a.k===tk&&a.m>=need0&&(a.sk&SFULL)===SFULL&&
             (a.mask&FULL)===FULL&&a.main===MAINON)materialize(a);
          if(ALLK[a.k])pool.push(a);
        }
      }
      if(statSearch)pool.sort((a,b)=>b.strength-a.strength||b.m-a.m||a.k.localeCompare(b.k));
      let beam=pool.filter(a=>a.main===MAINON&&(moveSearch||MAINON||a.d===peak)).map(a=>({...a,used:new Map([[a.sid,1]])}));
      const partners=pool.filter(a=>!a.main);
      // Partners made with one DNA first (Megas only: Omnimon needs Mega + Mega at the end). One DP above your highest is fine: with a DP 0 bank nothing could be made otherwise.
      if(deep&&longDP){const N=new Map(),per=new Map(),base=partners.slice();
       for(let i=0;i<base.length;i++){if(performance.now()>SLICE_END)yield 0;for(let j=i;j<base.length;j++){const a=base[i],b=base[j];
        if(a.mask&b.mask||a.gp>3||b.gp>3)continue;
        const u=new Map([[a.sid,1]]);u.set(b.sid,(u.get(b.sid)||0)+1);if([...u].some(([z,n])=>have[z]&&n>have[z].n))continue;
        const d=Math.max(a.d,b.d)+1;if(d>peak+1)continue;
        const m=Math.min(ML,Math.max(a.level,b.level)+Math.floor(Math.min(a.level,b.level)/5)),level=trained(m,1),g=Math.max(a.gp,b.gp);
        for(const k of outputsOf(a.k,b.k,d)){if(level<1+10*ST[k])continue;
         const root={gp:g&&!got(g,ST[k],level,m,ST[k])?g+4:g,k,d,m,mask:a.mask|b.mask,level,a,b,main:false,acq:a.acq+b.acq,rounds:1,missed:0,strength:0,sk:dnaSk(k,level,a.sk,b.sk),work:a.work+b.work,steps:a.steps+b.steps,used:u};
         for(const x of forms(root)){if(ST[x.k]!==3||!ALLK[x.k]||x.gp>3)continue;x.used=u;const id=x.k+'|'+[...u.keys()].filter(z=>have[z]&&have[z].n<3).sort().join('+'),o=N.get(id);if(o?x.level>o.level:(per.get(x.k)||0)<12){if(!o)per.set(x.k,(per.get(x.k)||0)+1);N.set(id,x)}}}}}
       partners.push(...N.values())}
      // Last resort for Omnimon, only when "no route" would be the answer: a WarGreymon made from fresh Agumon (10 DNA, DP 8) as a ready-made last partner.
      // The long line can then come from your own Digimon or your Main. (Idea and first version: the reviewer of this page.)
      if(solve._last&&deep&&longDP&&catches&&tk==='omnimon'){
       const gr=partners.find(p=>p.k==='greymon'&&p.catch&&p.d===0);
       if(gr){
        const mk=(a,b)=>{const u=new Map(a.used||[[a.sid,1]]);for(const [z,n] of b.used||[[b.sid,1]])u.set(z,(u.get(z)||0)+n);
         const d=Math.max(a.d,b.d)+1,m=Math.min(ML,Math.max(a.level,b.level)+Math.floor(Math.min(a.level,b.level)/5)),level=trained(m,1),k=outputsOf(a.k,b.k,d)[0];
         return k?forms({gp:0,k,d,m,mask:0,level,a,b,main:false,acq:a.acq+b.acq,rounds:(a.rounds||0)+(b.rounds||0)+1,missed:0,strength:0,sk:dnaSk(k,level,a.sk,b.sk),work:a.work+b.work,steps:a.steps+b.steps,used:u}):[]};
        const grey=l=>l.find(z=>z.k==='greymon');let x=gr;for(let i=0;i<6&&x;i++)x=grey(mk(x,gr));
        const y=grey(mk(gr,gr)),z=x&&y&&grey(mk(x,y));if(z)partners.push(...mk(z,y).filter(f=>ST[f.k]===3&&ALLK[f.k]))}}      const cap=width+(catches?Math.ceil(Math.sqrt(pool.length)):0);
      if(routes.size)break;
      // Work back from each desired form through evolutions and possible DNA
      // pairs. DP and remaining inventory are checked on the forward pass.
      const reverse=new Map();
      const link=(child,parent,cost)=>{
        if(!reverse.has(child))reverse.set(child,[]);
        reverse.get(child).push([parent,cost]);
      };
      if(moveSearch){
        for(const [p,es] of Object.entries(DEK))for(const e of es)link(e.k,p,0);
        const kinds=new Set(partners.map(p=>p.k));
        for(const [a,table] of Object.entries(RT)){
          if(performance.now()>SLICE_END)yield 0;
          for(const b of kinds){
            const r=table[b];if(!r)continue;
            link(r,a,1);
            if(swaps.has(r))link(swaps.get(r).k,a,1);
          }
        }
      }
      const distance=targets=>{
        const dist=new Map(targets.map(k=>[k,0])),queue=targets.slice();
        for(let i=0;i<queue.length;i++){
          const k=queue[i];
          for(const [p,c] of reverse.get(k)||[]){
            const n=dist.get(k)+c;
            if((dist.get(p)??Infinity)>n){dist.set(p,n);queue.push(p)}
          }
        }
        return dist;
      };
      const toGoal=distance([tk]);
      // High-DP chains: work back from the goal, one DP at a time, to know which Digimon can still finish.
      const canFinish=new Map();
      if(deep&&longDP){
        const kinds=[...new Set(partners.map(p=>p.k))],parentsOf=Object.keys(RT).filter(k=>ALLK[k]);
        let want=targetLine;
        for(let d=minimum-1;d>=peak;d--){
          const ok=new Set();
          const reaches=k=>want.has(k)||openF(k,d+1).some(e=>reaches(e.k)),memo=new Map();
          for(const a of parentsOf){
            if(performance.now()>SLICE_END)yield 0;
            if(kinds.some(b=>outputsOf(a,b,d+1).some(c=>{if(!memo.has(c))memo.set(c,reaches(c));return memo.get(c)})))ok.add(a);
          }
          canFinish.set(d,ok);want=ok;
        }
      }
      // The last DNA: which of your own Digimon each possible partner for it uses, and from which forms it can still be reached (the last 5 DNAs).
      let LASTP=null;const fits=(u,p,q)=>u.every(([s,n])=>n+(p.get(s)||0)+(q&&q.get(s)||0)<=have[s].n);
      if(deep===3&&longDP){
        const M=new Map(),kindsAll=[...new Set(partners.map(p=>p.k))],PK=Object.keys(RT).filter(k=>ALLK[k]);
        const back=function*(want,kinds,d){const ok=new Set(),memo=new Map(),to=c=>{if(memo.has(c))return memo.get(c);const r=want.has(c)||openF(c,d+1).some(e=>to(e.k));memo.set(c,r);return r};
          for(const a of PK){if(performance.now()>SLICE_END)yield 0;if(kinds.some(b=>outputsOf(a,b,d+1).some(to)))ok.add(a)}return ok};
        const good=new Set();for(const b of kindsAll)if((yield* back(targetLine,[b],minimum-1)).size)good.add(b);
        for(const p of partners)if(good.has(p.k)){const u=[...(p.used||new Map([[p.sid,1]]))].filter(([s])=>have[s]),id=u.map(String).sort().join('+');if(!M.has(id))M.set(id,{u,k:new Set(),at:new Map()});M.get(id).k.add(p.k)}
        if(M.size&&M.size<=8){LASTP=[...M.values()];
          for(const z of LASTP){let want=targetLine,kinds=[...z.k];for(let d=minimum-1;d>=Math.max(peak,minimum-5);d--){want=yield* back(want,kinds,d);z.at.set(d,want);kinds=kindsAll}}}
      }
      const donors=moveSearch?SEL.map((mv,i)=>({
        bit:1<<i,sources:new Set(partners.filter(x=>x.sk&(1<<i)).map(x=>x.sid)),
        dist:distance(Object.keys(LRN).filter(k=>LRN[k].some(([b])=>b===i)))
      })):[];
      const donorValue=(k,sk)=>{
        let v=0;
        for(const z of donors){
          if(sk&z.bit)v+=z.sources.size===0?200:z.sources.size===1?80:0;
          else if(!z.sources.size)v+=100-25*Math.min(4,z.dist.get(k)??4);
        }
        return v;
      };
      // Keep promising independent branches as potential donors. Each join
      // checks all copies in both trees before any result can reach the UI.
      let branches=[];
      const maxSteps=moveSearch?Math.min(CAP,8+SEL.length+count(FULL)):minimum;
      // Branch joins can hide several extra DNA operations in one search round.
      // Compare a straight chain when the first successful layer uses branches.
      const initialBeam=beam;let needsStraight=false;
      for(const straight of [false,true]){
      const previous=routes.size;
      if(straight){
        if(!moveSearch||!previous||!needsStraight)break;
        beam=initialBeam;branches=[];
      }
      let tick=0;
      // Keep a separate lane that saves scarce move donors for the last rounds.
      const scarce=new Set(partners.filter(p=>!p.catch&&p.sid&&have[p.sid].n<2).map(p=>p.sid));
      for(let step=1;beam.length&&step<=maxSteps;step++){
        if(performance.now()-IDLE>SAFE){SAFEHIT=true;return}
        const status=out.querySelector('.bwait');
        if(status){
          let line=status.querySelector('[data-dp-progress]');
          if(!line){line=document.createElement('span');line.dataset.dpProgress='';status.append(line)}
          line.textContent=' Checking '+(catches?'available catches':'your Digimon')+(moveSearch?' for '+SEL.length+' moves':' for DP '+minimum)+' · round '+step;
        }
        if(performance.now()>SLICE_END)yield 0;
        const next=new Map();
        const choices=straight?partners:partners.concat(branches);
        for(const a of beam)for(const b of choices){
          if((++tick&255)===0&&performance.now()>SLICE_END)yield 0;
          const n=a.used.get(b.sid)||0;
          if((a.mask&b.mask)||a.main&&a.level<=b.level||a.gp>3||b.gp>3)continue;
          if(b.rounds){
            if(!longDP&&(a.sk&b.sk&SFULL)===(b.sk&SFULL))continue;
            let clash=false;
            for(const [sid,num] of b.used)if(have[sid]&&num+(a.used.get(sid)||0)>have[sid].n){clash=true;break}
            if(clash)continue;
          }else if(!b.catch&&n>=have[b.sid].n)continue;
          const d=Math.min(CAP,Math.max(a.d,b.d)+1);if(longDP&&d>minimum)continue;
          const ends=LASTP&&d<minimum?LASTP.filter(z=>fits(z.u,a.used,b.used||{get:s=>b.sid===s?1:0})):null;if(ends&&!ends.length)continue;
          const m=Math.min(ML,Math.max(a.level,b.level)+Math.floor(Math.min(a.level,b.level)/5));
          const level=trained(m,1),mask=a.mask|b.mask,g=Math.max(a.gp,b.gp);
          for(const k of outputsOf(a.k,b.k,d)){
            if(level<1+10*ST[k])continue;
            if(longDP&&d===minimum&&!targetLine.has(k))continue;
            const root={gp:g&&!got(g,ST[k],level,m,ST[k])?g+4:g,spent:(a.spent||0)+Number(scarce.has(b.sid)),k,d,m,mask,level,a,b,main:a.main,acq:a.acq+b.acq,rounds:a.rounds+b.rounds+1,
            missed:(a.missed||0)+(b.missed||0)+count((a.sk>>SKW)&VMASK)+count((b.sk>>SKW)&VMASK),
              // Break ties using inherited contributions. Completed routes still
              // go through the full growth and training simulation.
              strength:statSearch?(a.strength+b.strength)/2:0,
              sk:dnaSk(k,level,a.sk,b.sk),work:a.work+b.work+level-1-10*ST[k],steps:a.steps+b.steps};
            for(const x of forms(root)){
              if(x.k===tk&&m>=need0&&(mask&FULL)===FULL&&(x.sk&SFULL)===SFULL){
              materialize(x);
              if(routes.size>48){
                const worst=[...routes].reduce((p,q)=>p[1].cost>=q[1].cost?p:q);
                routes.delete(worst[0]);
              }
              }
              if((longDP&&d>=minimum)||!ALLK[x.k])continue;
              // (below your highest DP a Main may still be building its level: no DP there is worked back to)
              if(deep&&longDP&&(x.gp>3||d>=peak&&(!canFinish.get(d)?.has(x.k)||ends&&!ends.some(z=>!z.at.has(d)||z.at.get(d).has(x.k)))))continue;
              const learned=x.sk&SFULL,held=learned|((x.sk>>SKW)&SFULL);
              const priority=1000*count(mask&FULL)+600*count(learned)+150*count(held)-250*x.acq+
                Math.min(need0,m)*2+Math.min(99,m)-x.steps-x.work/40+
                (moveSearch?donorValue(x.k,learned)-35*x.rounds-65*Math.min(5,toGoal.get(x.k)??5):
                 20*d+(targetLine.has(x.k)?60:0));
          const id=[x.k,d,mask&FULL,learned,held,x.main,x.spent,moveSearch?x.rounds:0,x.gp].join('|');
              const prior=next.get(id);
              if(prior&&(prior.priority>priority||prior.priority===priority&&prior.strength>=x.strength))continue;
              x.priority=priority;x.used=new Map(a.used);
              if(b.rounds)for(const [sid,num] of b.used)x.used.set(sid,(x.used.get(sid)||0)+num);
              else x.used.set(b.sid,n+1);
              next.set(id,x);
            }
          }
        }
        if(routes.size&&(!straight||[...routes.values()].some(v=>v.pl.dna<=step))){
          needsStraight=moveSearch&&[...routes.values()].every(v=>v.pl.dna>step);
          break;
        }
        const ranked=[...next.values()].sort((a,b)=>b.priority-a.priority||b.strength-a.strength);
        const reserve=ranked.slice().sort((a,b)=>a.spent-b.spent||b.priority-a.priority);
        // Keep distinct final approaches. A high move count alone can crowd out
        // the one parent that can combine with the last available move donor.
        const diverse=new Map();
        if(moveSearch){
          const groups=new Map(),byMove=new Map(),shortest=new Map();
          for(const x of ranked){
            const bits=x.sk&SFULL;
            // Beam depth counts joins, but a donor branch can cost multiple DNA.
            const cheap=shortest.get(bits);
            if(!cheap||x.rounds+(x.missed||0)*2<cheap.rounds+(cheap.missed||0)*2)shortest.set(bits,x);
            if(!x.main&&bits&&!groups.has(bits)&&x.rounds<=3)groups.set(bits,x);
            if(!byMove.has(bits))byMove.set(bits,0);
            if(byMove.get(bits)<3){diverse.set(x,true);byMove.set(bits,byMove.get(bits)+1)}
          }
          branches=[...groups.values(),...branches].slice(0,2*SEL.length);
          beam=[...new Set([...ranked.slice(0,cap),...diverse.keys(),...shortest.values(),...reserve.slice(0,cap/3)])];
          continue;
        }
        if(!catches&&step>=minimum-peak-5)for(const x of reserve){
          const id=x.k+'/'+(x.sk&SFULL);
          if(!diverse.has(id))diverse.set(id,x);
        }
        // some chains that still have each last partner's Digimon free
        const free=LASTP?LASTP.flatMap(z=>{const o=[];for(const x of ranked){if(o.length>=cap/2)break;if(fits(z.u,x.used)&&(!z.at.has(x.d)||z.at.get(x.d).has(x.k)))o.push(x)}return o}):[];
        beam=[...new Set([...ranked.slice(0,cap),...reserve.slice(0,cap),...diverse.values(),...free])];
      }
      }
    }
    // ===== LAST TRY FOR HIGH-DP GOALS: work back from the goal, with your own Digimon only =====
    // Partners may be made from up to 4 of your Digimon first. Working back keeps the rare ones free for the last DNAs.
    // It only proposes chains. Each one is then played forward with the same rules as above, and materialize() checks it.
    if(deep===2&&longDP){
      const SID=Object.keys(have),GI=new Map(SID.map((s,i)=>[s,i])),CNT=SID.map(s=>have[s].n),W=CNT.map(n=>1+3/n);
      let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed};
      const HASH=SID.map(()=>rnd()*4096+rnd()%4096);// a sum of these names a set of Digimon
      const leaves=[],spine=[];
      for(const [sid] of seeds){
        const hv=have[sid];if(!hv)continue;const [k,d,m,mask,sk,u]=P(sid);if(+u)continue;
        const start=startEL(sid,{}),level=trained(+m,start),gs=hv.g||0;if(gs>GX)continue;
        const root={sid,gp:gs,k,d:+d,m:+m,mask:+mask,sk:+sk,level,main:!!hv.mn,catch:false,strength:0,steps:0,work:Math.max(0,level-start),rounds:0,acq:0},i=GI.get(sid);
        for(const x of forms(root)){if(!ALLK[x.k]||x.gp>3)continue;x.g=gs;x.u=[[i,1]];x.c=W[i];x.h=HASH[i];x.n=1;(x.main?spine:leaves).push(x)}
      }
      if(!MAINON)spine.push(...leaves);
      // partners: 1 to 4 of yours, and only those that have learned again every move they must keep
      const LV=[null,leaves],T0B=performance.now(),slow=()=>performance.now()-T0B>12000;
      for(let n=2;n<5&&!slow();n++){
        const B=new Map();
        for(let p=1;p<=n>>1;p++)for(const a of LV[p]){
          if(performance.now()>SLICE_END)yield 0;if(slow()||B.size>250000)break;
          for(const b of LV[n-p]){
            const d=Math.max(a.d,b.d)+1;if(d>=minimum)continue;
            const os=outputsOf(a.k,b.k,d);if(!os.length)continue;
            let u=a.u;
            {const t=new Map(a.u);let ok=true;for(const [i,c] of b.u){const v=(t.get(i)||0)+c;if(v>CNT[i]){ok=false;break}t.set(i,v)}if(!ok)continue;u=[...t]}
            const m=Math.min(ML,Math.max(a.level,b.level)+Math.floor(Math.min(a.level,b.level)/5)),level=trained(m,1),g=Math.max(a.gp&3,b.gp&3);
            for(const k of os){
              if(level<1+10*ST[k])continue;
              const root={gp:g&&!got(g,ST[k],level,m,ST[k])?g+4:g,k,d,m,mask:a.mask|b.mask,level,a,b,main:false,acq:0,rounds:a.rounds+b.rounds+1,missed:0,strength:0,sk:dnaSk(k,level,a.sk,b.sk),work:a.work+b.work+level-1-10*ST[k],steps:a.steps+b.steps};
              for(const x of forms(root)){
                if(!ALLK[x.k]||x.gp>3)continue;x.g=g;x.u=u;x.c=a.c+b.c;x.h=a.h+b.h;x.n=n;
                const id=x.k+'|'+d+'|'+x.h,o=B.get(id);if(!o||o.level<x.level)B.set(id,x);
              }
            }
          }
        }
        LV[n]=[...B.values()];
      }
      const need=SFULL,seenOf=z=>(z.sk&need)|((z.mask&FULL)<<8),bits=n=>count(n);
      const teach=k=>(LRN[k]||[]).reduce((b,[i,l])=>l<=32&&i<SEL.length?b|1<<i:b,0);
      const BY=new Map();for(const z of [].concat(...LV.slice(1).filter(Boolean))){if(MAINON&&trainLimit&&z.level>=trainLimit)continue;if(!BY.has(z.k))BY.set(z.k,[]);BY.get(z.k).push(z)}
      const cost=z=>z.c-3*bits(seenOf(z));
      for(const [k,L] of BY){
        // the cheapest ones, and for each picked move the cheapest one that brings it
        L.sort((a,b)=>cost(a)-cost(b)||b.level-a.level);const one=L.filter(z=>z.n===1),big=L.filter(z=>z.n>1),S=new Set([...one,...big.slice(0,14)]);
        for(let i=0;i<SEL.length;i++){let c=0;for(const z of big)if(z.sk&(1<<i)&&c<3){S.add(z);c++}}BY.set(k,[...S]);
      }
      const lineOf=new Map(),line=(k,d)=>{const id=k+'|'+d;let f=lineOf.get(id);if(!f){f=[k];for(let i=0;i<f.length;i++)for(const e of openF(f[i],d))if(!f.includes(e.k))f.push(e.k);lineOf.set(id,f)}return f};
      const kinds=[...BY.keys()],topL=new Map(kinds.map(k=>[k,Math.max(...BY.get(k).map(z=>z.level))])),chains=[],lows=MAINON?[...new Set(spine.map(x=>x.d))]:[...new Set(spine.map(x=>x.d))].sort((a,b)=>b-a).slice(0,3);
      let EDGE;
      // Which Digimon can stand at each DP, and the highest level it can have there, whatever the partners.
      // In the first round every step ends in a Mega, so all moves can be learned again at once.
      const prepare=function*(tier,low){
        const own=d=>{const R=new Map();for(const x of spine)if(x.d<=d&&(x.level>(R.get(x.k)||0)))R.set(x.k,x.level);return R};
        let R=own(low);EDGE=new Map();
        for(let d=low+1;d<=minimum;d++){
          const N=d<minimum?own(d):new Map(),E=new Map();EDGE.set(d,E);
          for(const [a,la] of R){
            if(performance.now()>SLICE_END)yield 0;
            for(const b of kinds){const os=outputsOf(a,b,d);if(!os.length)continue;const lb=topL.get(b),lv=trained(Math.min(ML,Math.max(la,lb)+Math.floor(Math.min(la,lb)/5)),1);
              for(const c of os){if(lv<1+10*ST[c])continue;
                for(const f of line(c,d)){
                  if(ST[f]>ST[c]&&lv<EVL[ST[f]-1])break;if(d<minimum?!ALLK[f]||ST[f]<tier:f!==tk)continue;
                  if(!E.has(f))E.set(f,[]);E.get(f).push([a,b,c]);if(d<minimum&&lv>(N.get(f)||0))N.set(f,lv);
                }}}
          }
          R=N;
        }
      };
      const play=(start,steps)=>{
        let a={...start,used:new Map()};
        for(const [z,want] of steps){
          if(a.main&&a.level<=z.level)return null;
          const d=Math.max(a.d,z.d)+1,m=Math.min(ML,Math.max(a.level,z.level)+Math.floor(Math.min(a.level,z.level)/5)),level=trained(m,1),g=Math.max(a.gp,z.gp);let nx=null;
          for(const k of outputsOf(a.k,z.k,d)){
            if(level<1+10*ST[k])continue;
            const root={gp:g&&!got(g,ST[k],level,m,ST[k])?g+4:g,k,d,m,mask:a.mask|z.mask,level,a,b:z,main:a.main,acq:0,rounds:a.rounds+z.rounds+1,missed:0,strength:0,sk:dnaSk(k,level,a.sk,z.sk),work:a.work+z.work+level-1-10*ST[k],steps:a.steps+z.steps};
            nx=forms(root).find(x=>x.k===want);if(nx)break;
          }
          if(!nx||nx.k!==tk&&nx.gp>3)return null;a=nx;
        }
        return a;
      };
      // Without a Main the chain starts with one of yours at the highest DP, or else at the next two. A lonely one isn't used up as a partner.
      for(const [tier,low] of [3,1].flatMap(t=>lows.map(l=>[t,l]))){
        if(routes.size||performance.now()-IDLE>SAFE-20000)break;chains.length=0;yield* prepare(tier,low);
        const tops=new Set(spine.filter(x=>x.d===low).map(x=>x.u[0][0])),only=!MAINON&&[...tops].reduce((n,i)=>n+CNT[i],0)===1;
        let layer=[{k:tk,h:0,seen:0,ms:3,c:0,u:new Uint8Array(SID.length),from:null,z:null}];
        for(let d=minimum;d>low&&layer.length;d--){
          if(performance.now()-IDLE>SAFE)break;
          const status=out.querySelector('.bwait');if(status){let l=status.querySelector('[data-dp-progress]');if(!l){l=document.createElement('span');l.dataset.dpProgress='';status.append(l)}l.textContent=' Last try: working back from '+DISP(tk)+' with your own Digimon · DP '+d}
          const next=new Map(),E=EDGE.get(d);let tick=0;
          for(const s of layer)for(const [a,b,c] of E.get(s.k)||[]){
                        if((++tick&63)===0&&performance.now()>SLICE_END)yield 0;
            const tb=teach(s.k)|teach(c),ms=Math.min(s.ms,s.k===tk?3:ST[s.k]);// ms: the lowest stage used from here on. Moves above it would be lost.
            for(const z of BY.get(b)){
              if(z.d>d-1||z.g>ms||only&&z.u.some(([i])=>tops.has(i)))continue;let ok=true;for(const [i,n] of z.u)if(s.u[i]+n>CNT[i]){ok=false;break}if(!ok)continue;
              if(d-1===low&&!spine.some(x=>x.k===a&&x.g<=ms&&(x.d===d-1||z.d===d-1)&&s.u[x.u[0][0]]<CNT[x.u[0][0]]))continue;
              const seen=s.seen|tb|seenOf(z),h=s.h+z.h,id=a+'|'+h+'|'+seen+'|'+ms,cc=s.c+z.c,o=next.get(id);
              // a partner as high as this step's DP: the other parent may be lower
              if(!o||o.c>cc||o.c===cc&&z.d<o.z.d)next.set(id,{k:a,h,seen,ms,c:cc,u:null,from:s,z,d:d-1});
            }
          }
          const all=[...next.values()];for(const s of all)s.v=s.c-3*bits(s.seen);all.sort((p,q)=>p.v-q.v);
          const quota=new Map(),keep=[];
          for(const s of all){const id=s.k+'|'+s.seen+'|'+s.ms,n=quota.get(id)||0;if(keep.length>=700&&n>=8||n>=60)continue;quota.set(id,n+1);keep.push(s);if(keep.length>=4500)break}
          if(performance.now()>SLICE_END)yield 0;
          for(const s of keep){s.u=s.from.u.slice();for(const [i,n] of s.z.u)s.u[i]+=n}
          // chains that start with one of yours here
          let ends=0;
          for(const s of keep)for(const x of spine){
            if(x.k!==s.k||!(x.d===d-1||x.d<d-1&&s.z.d===d-1))continue;const i=x.u[0][0];if(s.u[i]>=CNT[i])continue;
            if(x.g>s.ms)continue;chains.push({x,s,v:s.v+x.c-3*bits(seenOf(x)&~s.seen)});if(++ends>4000)break;
          }
          layer=keep;
        }
        chains.sort((p,q)=>p.v-q.v);let tried=0;
        for(const c of chains){
          if(performance.now()>SLICE_END)yield 0;if(routes.size>=12||++tried>6000||performance.now()-IDLE>SAFE)break;
          const steps=[];for(let s=c.s;s.from;s=s.from)steps.push([s.z,s.from.k]);
          const x=play(c.x,steps);if(!x||x.k!==tk||x.m<need0||(x.mask&FULL)!==FULL||(x.sk&SFULL)!==SFULL)continue;
          materialize(x);
        }
      }
    }
    longPlans.push(...routes.values());longPlans.sort((a,b)=>a.cost-b.cost).splice(60);
    if(longPlans.length){
      progression=true;searchByMoves=moveSearch;R=longPlans[0].r;PL0=longPlans[0].pl;
    }
  }
  if(!PROBE&&!NOC&&!fix&&!MKR&&mode!=='make'&&solve._end==null&&solve._args&&
    (window.__bcCEn>0||MAINON&&Object.keys(have).some(x=>!have[x].mn&&!have[x].mu)||CLF.some((v,i)=>v>[1,11,21,31][i]))){kept=30000;SAFE-=kept}
  if(tk&&!anyT)GX=Math.max(...Array.from({length:CAP+1},(_,d)=>reachSt(tk,d,ML)));
  // The look-ahead route works already, so it is shown right away. The search for a shorter one goes on, and Stop keeps the route on screen.
  // It is drawn the way a saved route is, by its own run of this function, so nothing of the running search is touched.
  const showHeld=function*(pl){
   const h0=have,l0=LOSS,g0=[IDLE,GS,QNOTE,NEXTP,SRCN,SRC0,CUR&&CUR.timer];
   try{
    if(overOf(pl).length)return;
    const z=splitStops(pl);if(!keepsMain(z)||checkRoute(z))return;
    const ids=new Map(),hv={};rowIds().forEach((r,k)=>ids.set(r,k));
    Object.keys(have).forEach(k=>{const o=have[k];hv[k]={n:o.n,lv:o.lv,ml:o.ml,mu:o.mu,mn:o.mn,fz:o.fz,q:o.q,r:(o.rows||[]).filter(r=>ids.has(r)).map(r=>ids.get(r))}});
    const html=out.innerHTML;
    yield* solveNow(mode,{g:z.goal,how:z.how,hv,tc:z.tcap||null,tl:z.tlv||0,sel:[...SEL],nofill:1,held:1},mkr);
    if(LAST&&LAST.goal===z.goal&&out.querySelector('.bcsum')){HELD={dna:z.dna,acq:z.acq};SPART=true;
     out.insertAdjacentHTML('afterbegin',`<div class="bcl bwait bsmwait">${SPIN}<b>This route works.</b> <span data-search-progress>Still looking for a shorter one&hellip;</span> ${STOPB}</div>`)}
    else{LAST=null;out.innerHTML=html}
   }finally{have=h0;LOSS=l0;[IDLE,GS,QNOTE,NEXTP,SRCN,SRC0]=g0;if(CUR&&g0[6])CUR.timer=g0[6]}
  };  if(solve._last&&!PROBE){for(const [g,dd] of [[0,3],[0,true],[1,3],[1,true]]){if(longPlans.length||SAFEHIT)break;yield* searchByRequirements(g,dd)}}else{
  yield* searchByRequirements();
  // Some of these would have lost a move: also look for ones that keep them on the way, and compare all of them.
  if(LOSS&&!SAFEHIT)yield* searchByRequirements(1);
  // Nothing found: try the high-DP chain again, looking ahead and breeding partners.
  const lookAhead=function*(){yield* searchByRequirements(0,true);if(LOSS&&!longPlans.length&&!SAFEHIT)yield* searchByRequirements(1,true);if(!longPlans.length&&!SAFEHIT){yield* searchByRequirements(0,3);if(LOSS&&!SAFEHIT)yield* searchByRequirements(1,3)}if(!longPlans.length&&!SAFEHIT)yield* searchByRequirements(1,2)};
  if(!longPlans.length&&!SAFEHIT){
   const needDP=Math.min(99,...Object.values(DEK).flatMap(E=>E.filter(e=>e.k===tk).map(e=>e.lo)));
   const gap=needDP-Math.max(...Object.keys(have).map(x=>+P(x)[1])),hi=needDP>=15;
   if(hi||solve._deep&&!PROBE)yield* lookAhead();
   if(hi&&longPlans.length&&gap<=8&&!PROBE&&!SAFEHIT&&(PL0.acq||PL0.dna>gap)){
    ahead={have,nb,MB,FULL,seeds,B:[...BITS],R,PL0,plans:longPlans.splice(0),moves:searchByMoves,SAFE};
    yield* showHeld(PL0);
    progression=searchByMoves=false;PL0=null;R={};SAFE=Math.min(SAFE+kept,performance.now()-IDLE+60000)}
   if(!hi&&!solve._deep)deepLater={go:lookAhead,have,nb,MB,FULL,seeds,B:[...BITS]};
  }
  }
  if(progression)GUARD=0;
  if(!progression){
  // The quick search assumes waiting moves are all learned at EL 12, 22 or 32. The check by name
  // knows better. If it refuses the route, search once more with the careful rule.
  // When it would lose a move one of your Digimon knows, search again with those kept safe on the way.
  const begin={have,nb,MB,FULL,seeds,B:[...BITS]},firstShare=HARD-T0;
  let tries=[[0,false]];LOSS=null;{const w=!PROBE&&(solve._last||solve._deep);if(w){tries=[];LOSS=w.LOSS;TO=w.TO}}
  for(let pass=0;pass<tries.length;pass++){
  if(pass){
    if(SAFEHIT||PROBE&&!PROBE.full&&!tries[pass][0])break;
    have=begin.have;nb=begin.nb;MB=begin.MB;FULL=begin.FULL;seeds=begin.seeds;BITS.clear();begin.B.forEach(x=>BITS.add(x));
    [GUARD,SAFELEARN]=tries[pass];if(GUARD){build(BITS);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}])}
    TO=false;FAST=false;RESV=null;PL0=null;PHASE='search';HARD=VNOW()+firstShare;
  }
  // catches cost far more than anything you own, so one search finds the no-catch route first when there is one
  for(let it=0;it<10;it++){R=yield* run(seeds.concat(mkCatch(CUk?2:1)));PL0=R.goal?plan(R):null;if(!PL0)break;const over=overOf(PL0);if(!over.length)break;{const rp=repair(PL0,true);if(rp){PL0=rp;R={goal:rp.goal,how:rp.how};break}if(!RESV){const rc=repair(PL0);if(rc)RESV={pl:rc,R:{goal:rc.goal,how:rc.how},have,nb,MB,FULL,seeds,B:[...BITS]}}}{if(!grow(over))break}}
  // if catches are needed, check once whether a route with fewer catches exists
  const DL=Math.max(VNOW()+250,T0+1200);if(PL0&&PL0.acq>0&&VNOW()-T0<900){PHASE='extra';const sv0={have,nb,MB,FULL,seeds,B:[...BITS]};let got3=false;for(let it=0;it<10&&VNOW()<DL;it++){const pen=Object.keys(have).map(s=>[s,have[s].mu?0:CW[ST[P(s)[0]]],{t:'have'}]),R3=yield* run(pen.concat(mkCatch(CUk?2:1)),{dl:DL});if(!R3.goal)break;let p3=plan(R3),over=overOf(p3);if(over.length){const rp=repair(p3,true);if(rp){p3=rp;over=[]}}
    if(!over.length){if(p3.acq<PL0.acq||(p3.acq==PL0.acq&&p3.dna<PL0.dna)){PL0=p3;got3=true}break}{if(!grow(over))break}}
   // keep the route and the Digimon list it was planned on together
   if(!got3){have=sv0.have;nb=sv0.nb;MB=sv0.MB;FULL=sv0.FULL;seeds=sv0.seeds;BITS.clear();sv0.B.forEach(x=>BITS.add(x))}
   if(overOf(PL0).length){for(let it=0;it<10;it++){R=yield* run(seeds.concat(mkCatch(CUk?2:1)));PL0=R.goal?plan(R):null;if(!PL0)break;const over=overOf(PL0);if(!over.length)break;{const rp=repair(PL0,true);if(rp){PL0=rp;R={goal:rp.goal,how:rp.how};break}if(!RESV){const rc=repair(PL0);if(rc)RESV={pl:rc,R:{goal:rc.goal,how:rc.how},have,nb,MB,FULL,seeds,B:[...BITS]}}}{if(!grow(over))break}}}}
  if(RESV&&((PL0&&overOf(PL0).length)||(!PL0&&!TO))){const K=RESV;PL0=K.pl;R=K.R;have=K.have;nb=K.nb;MB=K.MB;FULL=K.FULL;seeds=K.seeds;BITS.clear();K.B.forEach(x=>BITS.add(x));RESV=null}
  // too big to finish: search again leaning hard toward the target. It finds a good route quickly, but it may not be the shortest one.
  // quicker searches when the exact one runs out of time: one leans on the hardest missing move, the other adds the missing moves up (better with 5 or more moves, so it goes first then); with 3-4 moves they share the budget evenly
  if(!PL0&&TO&&mode!=='make'){FAST=true;PHASE='search';const T1=VNOW();
   // both get a turn while time is left; the route with fewer catches, then fewer DNA Digivolves, is kept (with the Digimon list it was planned on)
   let BEST=null,LASTP=null;
   const FB=PROBE&&!PROBE.full?1200:BIG?9000:6500-P1,AT=[10,false],BT=[3,true],ORD=SEL.length>=5?[[...BT,Math.round(FB*0.6)],[...AT,FB]]:[[...AT,Math.round(FB*(SEL.length>=3?0.5:0.8))],[...BT,FB]];for(const [w,sum,ms0] of ORD){if(SAFEHIT||VNOW()>T1+FB-200)break;const ms=BEST?Math.round(FB*0.25):ms0;TO=false;WGT=w;SUMH=sum;HARD=Math.min(T1+FB,VNOW()+ms);BITS.clear();BITS0.forEach(x=>BITS.add(x));build(BITS);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}]);
    for(let it=0;it<10;it++){R=yield* run(seeds.concat(mkCatch(CUk?2:1)));PL0=R.goal?plan(R):null;if(!PL0)break;const over=overOf(PL0);if(!over.length)break;{const rp=repair(PL0);if(rp){PL0=rp;R={goal:rp.goal,how:rp.how};break}}{if(!grow(over))break}}
    if(PL0){const sv={pl:PL0,R,have,nb,MB,FULL,seeds,B:[...BITS]};if(overOf(PL0).length)LASTP=LASTP||sv;else if(!BEST||PL0.acq<BEST.pl.acq||(PL0.acq==BEST.pl.acq&&PL0.dna<BEST.pl.dna))BEST=sv}}
   const K=BEST||RESV||LASTP;if(K){PL0=K.pl;R=K.R;have=K.have;nb=K.nb;MB=K.MB;FULL=K.FULL;seeds=K.seeds;BITS.clear();K.B.forEach(x=>BITS.add(x));TO=false}else PL0=null;
   WGT=1;SUMH=false;}
  if(!PL0||overOf(PL0).length)break;
  const now=have,lost=lostIn(splitStops(PL0));have=now;
  if(!lost)break;
  if(lost.row)LOSS=LOSS||lost;
  if(!pass)tries.push(...(lost.row?[[1,false],[1,true]]:targeted?[[0,true],...(HASG?[[1,true]]:[])]:[]));
  }
  }
  }
  // A look-ahead route was held: show it, unless the quick search has a complete route that costs no more (a catch counts as 3 DNA, as in the long-chain search).
  if(ahead){
   const cost=pl=>pl.acq*3+pl.dna,usable=pl=>{if(!pl||overOf(pl).length)return false;const now=have,z=splitStops(pl),ok=keepsMain(z)&&!checkRoute(z);have=now;return ok};
   SAFE=ahead.SAFE;SAFEHIT=false;
   if(!usable(PL0)||cost(PL0)>cost(ahead.PL0)){
    ({have,nb,MB,FULL,seeds,R,PL0}=ahead);BITS.clear();ahead.B.forEach(x=>BITS.add(x));
    longPlans.push(...ahead.plans);progression=true;searchByMoves=ahead.moves;GUARD=0;TO=false}
   else if(HELD)FIXMSG+=`<div class="bcl"><b>A shorter route was found:</b> ${PL0.dna} DNA${PL0.acq?` and ${PL0.acq} to get`:''}, instead of ${HELD.dna}${HELD.acq?` and ${HELD.acq} to get`:''}.</div>`;
   HELD=null;SPART=false;
  }
  if(deepLater&&!PL0&&!SAFEHIT&&!PROBE&&!kept){
   const now={have,nb,MB,FULL,seeds,B:[...BITS],R,TO},D=deepLater,back=o=>{have=o.have;nb=o.nb;MB=o.MB;FULL=o.FULL;seeds=o.seeds;BITS.clear();o.B.forEach(x=>BITS.add(x))};
   back(D);yield* D.go();
   if(progression){GUARD=0;TO=false}else{back(now);R=now.R;TO=now.TO}
  }
  if(NOC&&PL0&&PL0.acq>0){
    // A fallback can contain a missing copy even when no catch seed was generated.
    if(PROBE){PROBE.res=null;return}
    LAST=null;LASTRES=null;
    return warn('No complete route found using only your available Digimon. Check your copy counts and search settings.');
  }
  if(PL0&&JGON&&rules.highest&&!PROBE)QNOTE+='<div class="bhq"><b>Highest Quality</b> isn&rsquo;t used for a Jogress yet. She gets the better Quality of her two parents.</div>';
  if(PL0&&highest&&MAINON&&!PROBE)QNOTE+='<div class="bhq"><b>Highest Quality</b> isn&rsquo;t used with a <b>Main</b>: the route keeps your Main the higher-level parent, so it passes on its own Quality.</div>';
  if(PL0&&highest&&!MAINON&&!anyT&&!FIXED&&(!PROBE||PROBE.full)&&!MKR){
    // the Quality pass gets its own share of the budget, even after a long search
    if(!SAFEHIT)PHASE='extra';if(!SAFEHIT&&HARD<VNOW()+1500)HARD=VNOW()+2500;
   // [Quality, sure]. A DNA with a Digimon whose Max level isn't known assumes yours is the higher-level parent (not sure).
   let QA=null;const qG=(how,s)=>{const h=how[s],hv=have[s];if(hv)return [hv.q,P(s)[5]!=='1'];if(!h||h.t=='catch')return [null,false];if(h.t=='evo')return qG(how,h.from);
    const A0=qG(how,h.a),B0=qG(how,h.b),ua=P(h.a)[5]==='1'&&!/\|q$/.test(h.a),ub=P(h.b)[5]==='1'&&!/\|q$/.test(h.b),ml=x=>have[x]&&have[x].ml?have[x].ml:+P(x)[2];
    // Chaos: compare and pass on the Quality without the Chaos 10; the result is Chaos (+10) when either side is
    const ch=x=>{const hv=have[x],g=how[x];if(hv)return isChaos(P(x)[0],hv.q);if(!g||g.t=='catch')return false;if(g.t=='evo')return ch(g.from);return ch(g.a)||ch(g.b)},cA=ch(h.a),cB=ch(h.b),plus=cA||cB?10:0,
     A=[A0[0]==null?null:Math.max(0,A0[0]-(cA?10:0)),A0[1]],B=[B0[0]==null?null:Math.max(0,B0[0]-(cB?10:0)),B0[1]],R=r=>[r[0]==null?null:r[0]+plus,r[1]];
    if(!ua&&!ub){const va=ml(h.a),vb=ml(h.b);if(va>vb)return R([A[0],A[1]]);if(vb>va)return R([B[0],B[1]]);if(A[0]==null||B[0]==null)return [null,false];return R([Math.max(A[0],B[0]),A[1]&&B[1]])}
    if(ua&&ub)return [null,false];
    const kn=ua?h.b:h.a,KQ=ua?B:A,un=ua?h.a:h.b;if(KQ[0]==null)return [null,false];
    // the unknown one must be a fresh Digimon (no DNA in its line) whose stage needs no more Max level than the known parent has
    let x=un;while(how[x]&&how[x].t=='evo')x=how[x].from;const fresh=!how[x]||how[x].t=='catch'||how[x].t=='have',su=ST[P(un)[0]],need=su>0?EVL[su-1]:0;
    if(!fresh||ml(kn)<need)return [null,false];return R([KQ[0],false])};
   const qF=(how,s)=>{const r=qG(how,s);QA=r;return r[0]};
   const snapS=()=>({have,nb,MB,FULL,seeds,B:[...BITS]}),restS=o=>{have=o.have;nb=o.nb;MB=o.MB;FULL=o.FULL;seeds=o.seeds;BITS.clear();o.B.forEach(x=>BITS.add(x))};
   const base=snapS(),q0=qF(PL0.how,PL0.goal),s0=QA[1],d0=PL0.dna;let best={pl:PL0,q:q0==null?-1:q0,sure:s0,st:base},left=false;
   const cand=ROWS.map(r=>({ri:r._ri,q:parseInt(r.querySelector('.bqy').value)})).filter(x=>x.q>=0&&x.q<=110).sort((a,b)=>b.q-a.q);
   const QMIN=q0==null?50:q0+1,noML=[],g0=GUARD,redo=[];const queue=cand.slice();for(let c;(c=redo.pop())?GUARD=1:(GUARD=g0,c=queue.shift());){if(c.q<=best.q||c.q<QMIN)break;{const rr=ROWS[c.ri];if(rr&&!rr.querySelector('.bml').value.trim()){noML.push(`${rr.querySelector('.bnm').value.trim()} (Quality ${c.q})`);continue}}if(VNOW()>HARD-200){left=true;break}
    restS(base);FORCE=new Set([c.ri]);BITS.add(c.ri);build(BITS);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}]);let pl=null;
    for(let it=0;it<10;it++){const qk=Object.keys(have).find(x=>have[x].fz);const R2=yield* run(seeds.concat(mkCatch(2)),{qc:qk});pl=R2.goal?plan(R2):null;if(!pl)break;const over=overOf(pl);if(!over.length)break;{if(!grow(over))break}}
    if(pl&&HASG&&!overOf(pl).length){const now=have,ok=keepsMain(splitStops(pl));have=now;if(!ok){pl=null;if(!GUARD){GUARD=1;redo.push(c);HARD+=2500}}}
    if(pl&&!overOf(pl).length){const q=qF(pl.how,pl.goal),su=QA[1];if(q!=null&&q>best.q)best={pl,q,sure:su,st:snapS()}}}
   GUARD=g0;FORCE=new Set();restS(best.st);PL0=best.pl;TO=false;
   const nm2=noML.length?` <br>${noML.join(', ')} ${noML.length>1?'have':'has'} no Max level entered, so the route can&rsquo;t plan around ${noML.length>1?'them':'it'}. Enter it to include ${noML.length>1?'them':'it'}.`:'';
   const cav=best.sure?'':' <br>To keep it: in each DNA step with a Digimon you get, <b>train that Digimon no higher</b> than the level of the other parent shown in that step. DNA uses the levels the parents are at when you combine them: the higher Level passes on its Quality, and a tie passes on the higher Quality.';
   QNOTE=best.pl!==base.pl&&best.q>(q0==null?-1:q0)?`<div class="bhq"><b>Highest Quality:</b> this route ends at <b>Quality ${best.q}</b>. ${best.pl.dna>d0?`The shortest route has ${best.pl.dna-d0} fewer DNA Digivolve${best.pl.dna-d0==1?'':'s'} but `:'The shortest route '}${q0==null?'has no Quality that can be worked out':'ends at Quality '+q0}.${cav}</div>`
    :best.q>=0?`<div class="bhq"><b>Highest Quality:</b> this route already ends at the best Quality I could find, <b>Quality ${best.q}</b>.${cav}${left?' (Ran out of time before checking every option.)':''}${nm2}</div>`
    :`<div class="bhq"><b>Highest Quality:</b> ${cand.length?'none of your Digimon could pass on a Quality of 50 or more here, so this is the shortest route. Its final Quality depends on the Digimon you get.':'enter the Quality of your Digimon to use this.'}${nm2}</div>`}
  // a short description of the route, for the route options
   const SBX=[1,11,21,31],trOf=(x,H)=>{const q=P(x);if(q[5]==='1')return 0;const hv=have[x],b=hv&&hv.lv?hv.lv:SBX[ST[q[0]]];return Math.max(0,+q[2]-b)},vlOf=x=>{const l=((+P(x)[4]||0)>>SKW)&VMASK;return (l&(1<<VU)?1:0)+(l&(1<<VM)?1:0)};
   const resOf=pl=>{const h=pl.how,cat={},ow=new Set();let lv=0,mg=0,tr=0,vl=0;pl.order.forEach(s=>{const x=h[s],n=pl.need[s]||0;if(!x||!n)return;const k=P(s)[0];if(x.t=='catch')cat[k]=(cat[k]||0)+n;if(x.t=='have')ow.add(k);if(x.t=='evo'){lv+=n;if(ST[k]===3)mg+=n}if(x.t=='dna'){tr+=n*(trOf(x.a)+trOf(x.b));if(!JOGK.has(k))vl+=n*(vlOf(x.a)+vlOf(x.b))}});const g=P(pl.goal);
    return {dna:pl.dna,acq:pl.acq,lv,mg,tr,vl,cat:Object.keys(cat).map(k=>[k,ST[k],cat[k]]),own:[...ow].filter(k=>k!==g[0]),k:g[0],d:+g[1],m:+g[2],sig:Object.keys(h).sort().map(s=>{const x=h[s];return s+':'+x.t+(x.a?'='+x.a+'+'+x.b:'')+(x.from?'<'+x.from:'')}).join(';')}};
if(PL0){SAFE+=kept;kept=0}
let REJECTED=false;
if(PL0&&!FIXED)PL0=splitStops(PL0);
if(PL0&&!FIXED&&!keepsMain(PL0))PL0=null;
if(PL0&&!FIXED){
  const bad=checkRoute(PL0);
  if(bad){console.warn('Route rejected by the final check:',bad.text);PL0=null;REJECTED=true}
}
   {const r0=PL0&&!overOf(PL0).length?resOf(PL0):null;if(PROBE){PROBE.res=r0;return}LASTRES=r0}
  if(PL0&&!fix&&!MKR&&!highest&&PL0.dna>12)NEXTP={kind:'long',noCatches:NOC,dna:PL0.dna};
  if(PL0&&SAFEHIT)QNOTE+='<div class="bcw">The search reached its time limit. This route works, but further searching may improve it.</div>';
  if(!NOC&&!PL0&&canRetry()&&!window.__bcLowCL&&mode!=='make'&&CLF.some((v,i)=>v>[1,11,21,31][i])){window.__bcLowCL=true;again();return warn('<div class="bwait">No route with catches at your domain level. Trying again with lower-level catches&hellip;</div>')}
  // nothing found: first leave out your Digimon that a fresh catch can replace (they make every search step slower), then the retries below
  if(!NOC&&!PL0&&canRetry()&&!window.__bcCEon&&!window.__bcMainOnly&&mode!=='make'&&!MKR&&window.__bcCEn>0&&window.__bcCEn<rowsN){window.__bcCEon=true;again();return warn('<div class="bwait">No route yet. Trying again without your Digimon that a fresh catch can replace&hellip;</div>')}
  // a Main route that finds nothing with all your Digimon: try once more with only the Main and Must use (your other Digimon make the search far bigger)
  if(!NOC&&!PL0&&canRetry()&&MAINON&&!window.__bcMainOnly&&mode!=='make'&&!MKR&&Object.keys(have).some(x=>!have[x].mn&&!have[x].mu)){window.__bcMainOnly=true;again();return warn('<div class="bwait">No route with all your Digimon. Trying again with only your Main and Must use&hellip;</div>')}
  // The second tries above leave Digimon out. Before giving up, look ahead once with all of them.
  if(!NOC&&!PL0&&!fix&&!MKR&&mode!=='make'&&deepLater&&solve._end!=null&&!solve._deep&&canRetry()){solve._deep={LOSS,TO};window.__bcLowCL=window.__bcCEon=window.__bcMainOnly=false;again();return warn('<div class="bwait">No route yet. Looking further ahead with all your Digimon&hellip;</div>')}
  if(!NOC&&!PL0&&(!fix||fix.keep)&&!MKR&&!PROBE&&mode!=='make'&&targeted&&!anyT&&tk==='omnimon'&&!solve._last){solve._last={LOSS,TO};window.__bcLowCL=window.__bcCEon=window.__bcMainOnly=false;again();solve._end=Math.max(solve._end,performance.now()+25000);return warn('<div class="bwait">No route yet. Trying with a last partner made from new catches&hellip;</div>')}
  if(!PL0&&LOSS)return warn(`<b>No route found that keeps the moves your Digimon know.</b><br>${lossText(LOSS)}<br>${TO||SAFEHIT?'The search stopped before it could check everything, so a safe route may still exist. ':''}You can also allow ${NOC?'':'more '}catches${trainLimit?' or raise the training limit':''}.`);
  if(!PL0&&REJECTED)return warn('<div class="bcw">The route found did not pass the final level check, so it isn&rsquo;t shown. Try more partners, allowing catches or a different training limit.</div>');
  if(!PL0&&TO)return toMsg();
let movesWhy=false;if(!PL0&&MAINON&&mainMoves.size){HARD=VNOW()+2000;const g0=GUARD;GUARD=0;movesWhy=!!(yield* run(seeds.concat(mkCatch(CUk?2:1)),{sk:0})).goal;GUARD=g0;TO=false}
 if(movesWhy)return warn('<div class="bcw">No verified route found with the stage and level needed to choose from your Main&rsquo;s moves. Try allowing more partners or raising the training limit.'+extraWhy()+'</div>');
  if(!PL0){
   // the exact search proved there's no route; the suggestions get their own small budget, and one that can't finish is just left out
   HARD=VNOW()+2000;const tries=[],base=seeds.concat(mkCatch(CUk?2:1));
   if(MAINON&&(yield* run(base,{nomain:1})).goal)tries.push('untick <b>Main</b> (or mark it <b>Must use</b> instead), so it doesn&rsquo;t have to stay the higher-level parent in every DNA');
   if(nb&&(yield* run(base,{mu:0})).goal)tries.push('untick &ldquo;Must use in chain&rdquo;'+(nb>1?' on some of your Digimon':''));
   if(SEL.length){const okm=[];for(let i=0;i<SEL.length;i++)if((yield* run(base,{sk:SFULL&~(1<<i)})).goal)okm.push(SEL[i]);if((yield* run(base,{sk:0})).goal)tries.push(okm.length?`remove ${okm.map(x=>'&ldquo;'+x+'&rdquo;').join(' or ')} from the moves`:'remove some of the moves you picked')}
   const ownLv=!!skN&&!!(yield* run(base,{n0:tgt})).goal;
   if(tgt&&(yield* run(base,{n0:skN})).goal)tries.push('lower or clear the Final Max level target');
   TO=false;
   const why=[];if(ownLv)why.push(`There is a way to make ${DISP(tk)}, but its Max level would be below Lv ${skN}, where it learns its own move. Partners with a higher Max level fix that.`);SEL.forEach(mv=>{const r=MVI[mv],ok=r[7].some(n=>{const k=KEY(PROP[n.toLowerCase()]||n);return ST[k]<3||canCatch(k)||Object.keys(have).some(x=>P(x)[0]==k)});if(!ok)why.push(`${mv} is only learned by ${r[7].join(', ')}, a Mega, at Lv 32. The chain has to grow one, or add one you have.`)});
   Object.keys(have).forEach(x=>{const [k]=P(x),hh=have[x];if(hh.ml&&ST[k]<3&&hh.ml<EVL[ST[k]])why.push(`${DISP(k)}&rsquo;s Max level (${hh.ml}) is below Lv ${EVL[ST[k]]}, so it can&rsquo;t digivolve. It can still be DNA Digivolved.`)});
   if(anyT)return warn(`<b>No route to a Digimon knowing ${SEL.join(', ')} with these settings.</b>`+(why.length?'<br>'+why.join('<br>'):'')+extraWhy()+(tries.length?`<br><b>A route is possible if you</b> ${tries.join(', or ')}.`:'<br>Try adding more Digimon you have.'));
   const par=(PAR[tk]||[]).map(x=>`digivolving ${DISP(KEY(x.p))}${parseInt(x.dp)?' ('+dpl(x.dp)+')':''}`),pc=(()=>{if(!PAIRS)buildPairs();const o=PAIRS[tk];return o?o.list.length:0})();
   const made=[...par,pc?`DNA Digivolving (${pc} combo${pc==1?'':'s'} on the DNA Digivolve tab)`:''].filter(Boolean);
   // only made by digivolving, and every way needs DP: say the DP is what's missing
   const dpMin=!pc&&(PAR[tk]||[]).length?Math.min(...(PAR[tk]||[]).map(x=>{const m=String(x.dp||'0+').match(/^(\d+)/);return m?+m[1]:0})):0;
   const dpNote=dpMin>0?`<br><b>${DISP(tk)} needs DP ${dpMin} or more.</b> None of your Digimon can reach it with that much DP, so you need one with more DP first.`:'';
   return warn(`<b>No route to ${dn(tk)} ${NOC?'using only your Digimon':'with these settings'}.</b>`+(made.length?`<br>${DISP(tk)} is made by ${made.join(', or ')}.`:'')+dpNote+(why.length?'<br>'+why.join('<br>'):'')+extraWhy()+(tries.length?`<br><b>A route is possible if you</b> ${tries.join(', or ')}.`:'<br>Try adding more Digimon you have, especially ones with a higher Max level.'))}
  // variety: where a caught partner repeats, swap in a different catch that gives exactly the same result (same DP and Max level), so the route costs the same but teaches more moves
  const diversify=pl=>{if(Object.keys(pl.how).some(x=>/\|q$/.test(x)))return null;const how=JSON.parse(JSON.stringify(pl.how)),cnt={};
   pl.order.forEach(s=>{const k=P(s)[0];cnt[k]=(cnt[k]||0)+(pl.need[s]||1)});
   const isCL=p=>{const h=how[p];if(!h||h.t!=='evo')return false;const f=how[h.from];return !!f&&f.t==='catch'&&ST[P(h.from)[0]]===0&&P(p)[1]==='0'&&+P(p)[2]===CMXF[0]&&+P(p)[4]===0};
   const rk=Y=>Object.keys(DEK).find(r=>r!==tk&&ST[r]===0&&DEK[r].some(e=>e.k===Y&&e.lo<=0&&e.hi>=0));let ch=false;
   pl.order.forEach(s=>{const h=how[s];if(!h||h.t!=='dna')return;
    [['b','a'],['a','b']].forEach(([pk,kk])=>{const p=h[pk];if(!isCL(p))return;const ps=P(p)[0],n=pl.need[s]||1;if((cnt[ps]||0)<=n)return;const k=P(s)[0],ks=P(h[kk])[0];
     for(const Y of dnaK){if(ST[Y]!==1||cnt[Y]||learn(Y,CMXF[0]))continue;if(pk==='b'?!(RT[ks]&&RT[ks][Y]===k):!(RT[Y]&&RT[Y][ks]===k))continue;const R0=rk(Y);if(!R0||!canCatch(R0)||learn(R0,CMXF[0]))continue;
      const ck=[R0,0,CMXF[0],0,0,0].join('|')+CLTAG(0),yk=[Y,0,CMXF[0],0,0,0].join('|'),e=DEK[R0].find(e=>e.k===Y&&e.lo<=0&&e.hi>=0);
      how[ck]={t:'catch'};how[yk]={t:'evo',from:ck,dp:e.dp};h[pk]=yk;cnt[ps]-=n;cnt[Y]=n;cnt[R0]=(cnt[R0]||0)+n;ch=true;break}})});
   return ch?{goal:pl.goal,how}:null};
  if(PL0&&!FIXED&&!NOC){const dv=diversify(PL0);if(dv){const p2=plan(dv);if(!overOf(p2).length&&p2.dna===PL0.dna&&keepsMain(p2))PL0=p2}}
  if(PL0&&MAINON){const H=PL0.how;let x=PL0.goal,g=0;while(H[x]&&g++<99){const h=H[x];if(h.t==='evo'){x=h.from;continue}if(h.t==='dna'){const tg=y=>/\|q$/.test(y)||(have[y]&&have[y].mn)||(H[y]&&H[y].t==='evo'&&tg(H[y].from));x=tg(h.a)?h.a:h.b;continue}break}
   const hv=have[x];if(hv&&hv.mn){const r0=hv.rows&&hv.rows[0];QNOTE+=`<div class="bcl bsmn"><span class="brole brlm">Main</span> Built from your <b>${DISP(P(x)[0])}</b>${hv.lv?` (Lv ${hv.lv}, `:' ('}Max level ${hv.ml}${hv.q!=null?`, Quality ${hv.q}`:''}). Follow the training stops to pass on its Quality. At equal levels, the higher Quality wins.</div>`}}
  if(NOCK.size&&PL0)QNOTE+=`<div class="bcl bsmn">Leaving out catches you can&rsquo;t find: <b>${[...NOCK].map(DISP).join(', ')}</b>. Undo under <b>Options</b>.</div>`;
  QNB=QNOTE;if(FIXMSG)QNOTE=FIXMSG+QNOTE;
  if(MKR&&!/bmkn/.test(QNOTE))QNOTE+=`<div class="bcl bmkn"><b>Route using only your Digimon</b> (no catches)${MKR.main&&MAINON?', starting from your Main':''}, as in &ldquo;What can I make right now?&rdquo;.${FULL?' It includes your Must use.':''} Your moves and Max level options weren&rsquo;t used.<div class="bmkb"><button type="button" class="bcopt" data-opt="mklist">&larr; Back to the list</button><button type="button" class="bcopt" data-opt="mine">Full search with my settings</button><small>catches, moves and Best stats, if you use them</small></div></div>`;
  if(window.__bcCE)QNOTE+=`<div class="bcl" style="margin:6px 0">Left out ${window.__bcCE} of your Digimon that a fresh catch can replace (DP 0, no higher level than a catch, none of your picked moves); with them the search gets much slower. If a step says to catch one you already have a spare of, use yours.</div>`;
  if(window.__bcMainOnly)QNOTE+=`<div class="bcw" style="margin:6px 0"><b>Only your Main${Object.keys(have).some(x=>have[x].mu)?' and Must use were':' was'} used.</b> There was no route with all your Digimon in the list (they make this search far bigger), so this route uses only your Main${Object.keys(have).some(x=>have[x].mu)?' and Must use':''} plus catches.</div>`;
  if(window.__bcLowCL)QNOTE+=`<div class="bcw" style="margin:6px 0"><b>Catch these at a low level.</b> There was no route with catches at your best cleared domain level, so this route plans them at the lowest level of their stage (Rookies Lv 1, Champions Lv 11, Ultimates Lv 21, Megas Lv 31). A catch joins at its own level, so catch them in a low domain: wild Digimon are about the domain&rsquo;s level.</div>`;
  if(progression)QNOTE+=searchByMoves
    ?'<div class="bcl">The search prioritized move donors and paths to the target. A shorter route may exist.</div>'
    :'<div class="bcl">This long chain was built in DP order. Other routes may require less training.</div>';
  if(FAST&&!FIXED)QNOTE+='<div class="bcl" style="margin:6px 0">This chain is big, so I used a quicker search. The route works, but a slightly shorter one may exist.</div>';
  const show=PLX=>{
   const bad=checkRoute(PLX);
   if(bad?.fatal){
    console.warn('Route not shown:',bad.text);LAST=null;
    warn('<b>This route failed the final check, so it isn&rsquo;t shown.</b> Press Find Route to search again.');return;
   }
   STEPL=[];const {goal,how,need,order}=PLX,TCV=PLX.tcap||(FIXED&&fix&&fix.tc)||{},TLV=PLX.tlv||(FIXED&&fix&&fix.tl)||0;
  // a DNA parent that could still digivolve has to be kept at its stage (Digimon only digivolve when you choose to); fodder trained to a cap stops below its Max level
  const DPAR=new Set(),PDN={};Object.keys(how).forEach(x=>{const h=how[x];if(h&&h.t==='dna'){DPAR.add(h.a);DPAR.add(h.b);PDN[h.a]=h.b;PDN[h.b]=h.a}});
  const canEv=x=>{const q=P(x),st=ST[q[0]],lv=TCV[x]!=null?TCV[x]:+q[2];return q[5]!=='1'&&st<3&&lv>=EVL[st]&&(DEK[q[0]]||[]).some(e=>+q[1]>=e.lo&&+q[1]<=e.hi)};
  const lvU=x=>TCV[x]!=null?Math.min(+P(x)[2],TCV[x]):+P(x)[2];
  const keepW=x=>{if(!(DPAR.has(x)&&canEv(x)))return '';const k=P(x)[0],L=lvU(x),o=PDN[x],lower=o&&P(o)[5]!=='1'&&L<=lvU(o);
   // the Max level sentence is for a partner or fodder: not for your Main or a carried one (mnX, carried are made below, before this is called)
   return `<b>Don&rsquo;t digivolve it</b> at Lv ${EVL[ST[k]]}: it must stay ${DISP(k)} for this DNA.`+(lower&&!Object.keys(how).some(r=>isJ(r)&&(how[r].a===x||how[r].b===x))&&!mnX(x)&&!carried(x)?` Training it to Lv ${L} adds +${Math.floor(L/5)} Max level.`:'')};
  const hasCatch=x=>{const h=how[x];if(!h)return false;if(h.t==='catch')return true;if(h.t==='evo')return hasCatch(h.from);if(h.t==='dna')return hasCatch(h.a)||hasCatch(h.b);return false};
  let nD=0,nE=0,nU=0;const steps=[],short=[],cat=[];
  
  const isJ=x=>{const h=how[x];return !!h&&h.t==='dna'&&!!jogOf(P(h.a)[0],P(h.b)[0])},mxQ=(a,b)=>a!=null&&b!=null?Math.max(a,b):null;
  const LB={},lb=s=>{if(LB[s]!=null)return LB[s];const h=how[s],hv=have[s];let v=0;if(hv)v=hv.ml||hv.lv||0;else if(h.t=='evo')v=lb(h.from);else if(h.t=='dna'){const a=lb(h.a),b=lb(h.b);v=Math.min(ML,Math.max(a,b)+Math.floor(Math.min(a,b)/5))}return LB[s]=v};
  const unk=s=>P(s)[5]==='1',mlr=s=>{const h=have[s];return h&&h.ml?h.ml:+P(s)[2]},mlt=v=>v>=ML?ML+'+':v;let mls=s=>unk(s)?'not set':mlt(mlr(s));
  // minimum Max level each unknown Digimon needs so every level-up in the chain is possible
  const REQ={},fML=(a,b)=>Math.max(a,b)+Math.floor(Math.min(a,b)/5),minX=(k,r)=>{for(let x=1;x<=99;x++)if(fML(k,x)>=r)return x;return 99},minS=r=>{for(let x=1;x<=99;x++)if(x+Math.floor(x/5)>=r)return x;return 99};
  REQ[goal]=Math.max(skN,tgt);
  for(let i=order.length-1;i>=0;i--){const s=order[i],h=how[s],r=REQ[s]||0;
   if(h.t=='evo'){const f=h.from,rf=Math.max(r,EVL[ST[P(f)[0]]]);REQ[f]=Math.max(REQ[f]||0,rf)}
   {const j=h.t=='dna'&&jogOf(P(h.a)[0],P(h.b)[0]);if(j)[h.a,h.b].forEach(x=>REQ[x]=Math.max(REQ[x]||0,JOG[j].lv))}
   if(h.t=='dna'&&r>0){const ka=unk(h.a)?null:mlr(h.a),kb=unk(h.b)?null:mlr(h.b);
    if(ka!=null&&kb==null)REQ[h.b]=Math.max(REQ[h.b]||0,ka>=r?0:minX(ka,r));
    else if(kb!=null&&ka==null)REQ[h.a]=Math.max(REQ[h.a]||0,kb>=r?0:minX(kb,r));
    else if(ka==null&&kb==null){const x=minS(r);REQ[h.a]=Math.max(REQ[h.a]||0,x);REQ[h.b]=Math.max(REQ[h.b]||0,x)}}}
  // the only unknowns are the Digimon you get (or listed without a Max level): show what they need, and what everything above them reaches when they have it
  const isLeafU=s=>unk(s)&&!!(have[s]||(how[s]&&how[s].t=='catch'));
  // on a Quality route, a partner with no Max level is planned at the lowest Max level its stage allows
  if(Object.keys(how).some(x=>/\|q$/.test(x)))order.forEach(s=>{if(!isLeafU(s))return;let top=s;Object.keys(how).forEach(r=>{const h=how[r];if(h.t=='evo'&&h.from===top)top=r});const st=ST[P(s)[0]];if(st>0)REQ[s]=Math.max(REQ[s]||0,EVL[st-1])});
  const EX={};order.forEach(s=>{const h=how[s],hv=have[s];let v=0;if(hv)v=hv.ml||REQ[s]||0;else if(h.t=='catch')v=REQ[s]||0;else if(h.t=='evo')v=Math.max(EX[h.from]||0,REQ[s]||0);else if(h.t=='dna')v=isJ(s)?0:Math.min(ML,fML(EX[h.a]||0,EX[h.b]||0));EX[s]=v});
  // a Jogress: its Max level depends on which parent has the higher stat total, so both possible values are shown
  const jLo=s=>{const h=how[s],a=TCV[h.a]??mlr(h.a),b=TCV[h.b]??mlr(h.b);return Math.min(ML,Math.min(a,b)+Math.floor(Math.max(a,b)/5))},jR=s=>!isJ(s)||unk(s)||jLo(s)>=mlr(s)?null:`${jLo(s)} or ${mlr(s)}`;
  const qPlus={};order.forEach(s=>{const h=how[s];qPlus[s]=!!h&&(h.t=='evo'?qPlus[h.from]:h.t=='dna'?(qPlus[h.a]||qPlus[h.b]||isLeafU(h.a)||isLeafU(h.b)||(unk(h.a)!==unk(h.b))):false)});
  mls=s=>!unk(s)?(qPlus[s]&&/\|q$/.test(s)?(mlr(s)>=ML?ML+'+':mlr(s)+'+'):jR(s)||mlt(mlr(s))):isLeafU(s)||!(EX[s]>0)?'not set':(EX[s]>=ML?ML+'+':EX[s]+'+');
  const leaves=s=>{const o=[],seen=new Set(),w=x=>{if(seen.has(x))return;seen.add(x);if(isLeafU(x)&&REQ[x]>0){o.push(x);return}const h=how[x];if(!h)return;if(h.t=='evo')w(h.from);if(h.t=='dna'){w(h.a);w(h.b)}};w(s);return o};
  const reqN=s=>isLeafU(s)&&REQ[s]>0?REQ[s]:0;
  // Chaos (fusion_2026-12-12): DNA passes on the higher-level parent's Quality WITHOUT the Chaos 10, and the child is Chaos (+10) when either parent is
  // each use of a grouped Digimon has its own copy (cpAssign), so Quality is worked out per use: p = where it is in the route
  // Quality passes from the parent at the higher LEVEL when you DNA: a parent the route trains only part way counts at that level
  const tvL=x=>TCV[x]!=null?Math.min(mlr(x),TCV[x]):mlr(x),lvOfK=x=>{const f=String(x).split('|')[6]||'';return /^L\d+$/.test(f)?+f.slice(1):0};
  // your Main in a DNA: for stats it only needs the end of its growth window (EL 42 for a Mega) and one level above the partner, so it still
  // passes on its Quality. Training it higher only adds Max level, so the route still shows its Max level but says what's needed.
  const MMIN={};order.forEach(x=>{const h=how[x];if(!h||h.t!=='dna'||isJ(x))return;const ma=/\|q$/.test(h.a)||!!(have[h.a]&&have[h.a].mn),mb=/\|q$/.test(h.b)||!!(have[h.b]&&have[h.b].mn);if(ma===mb)return;
   const m=ma?h.a:h.b,o=ma?h.b:h.a;if(unk(m)||unk(o))return;const st=ST[P(m)[0]];MMIN[m]=Math.max(growthEnd(P(m)[0]),st===3?42:0,tvL(o)+1)});
  const AS=asgOf(PLX),OCC=AS?AS.OC:{},rowOf=p=>AS?AS.row[p]:undefined;
  const COo={},cO=(s,p)=>{const k=s+'#'+p;if(k in COo)return COo[k];const h=how[s],hv=have[s];let v=false;if(hv){const r=rowOf(p);v=isChaos(s.split('|')[0],r?rQ(r):hv.q)}else if(h&&h.t=='evo')v=cO(h.from,p+'e');else if(h&&h.t=='dna')v=cO(h.a,p+'a')||cO(h.b,p+'b');return COo[k]=v},
   sQo=(x,p)=>{const q=qO(x,p);return q==null?null:Math.max(0,q-(cO(x,p)?10:0))},
   QOo={},qO=(s,p)=>{const k=s+'#'+p;if(k in QOo)return QOo[k];const h=how[s],hv=have[s];let v=null;if(hv){const r=rowOf(p);v=r?rQ(r):hv.q}else if(!h)v=null;else if(h.t=='evo')v=qO(h.from,p+'e');else if(isJ(s))v=mxQ(qO(h.a,p+'a'),qO(h.b,p+'b'));else if(h.t=='dna'&&qL(s)&&(qL(h.a)||qL(h.b))){const c=qL(h.a)?'a':'b';v=sQo(h[c],p+c);if(v!=null&&cO(s,p))v+=10}else if(h.t=='dna'&&!unk(h.a)&&!unk(h.b)){const qa=sQo(h.a,p+'a'),qb=sQo(h.b,p+'b'),va=tvL(h.a),vb=tvL(h.b);v=va>vb?qa:vb>va?qb:(qa!=null&&qb!=null?Math.max(qa,qb):null);if(v!=null&&cO(s,p))v+=10}return QOo[k]=v},
   QV=s=>OCC[s]?OCC[s].map(p=>qO(s,p)):null,vary=s=>{const L=QV(s);return !!L&&new Set(L).size>1},
   qF=s=>{const L=QV(s);if(!L||new Set(L).size<2)return qOf(s);return L.slice().sort((a,b)=>(b??-1)-(a??-1)).map(x=>x??'?').join(', ')};
  const CO={},cOf=s=>{if(s in CO)return CO[s];if(OCC[s])return CO[s]=OCC[s].some(p=>cO(s,p));const h=how[s],hv=have[s];let v=false;if(hv)v=isChaos(s.split('|')[0],hv.q);else if(h&&h.t=='evo')v=cOf(h.from);else if(h&&h.t=='dna')v=cOf(h.a)||cOf(h.b);return CO[s]=v},
   sQ=x=>{const q=qOf(x);return q==null?null:Math.max(0,q-(cOf(x)?10:0))},
   QS={},qL=x=>/\|q$/.test(x)||(have[x]&&have[x].fz),qOf=s=>{if(s in QS)return QS[s];if(OCC[s]){const L=OCC[s].map(p=>qO(s,p)).filter(x=>x!=null);return QS[s]=L.length?Math.max(...L):null}const h=how[s],hv=have[s];let v=null;if(hv)v=hv.q;else if(h.t=='evo')v=qOf(h.from);else if(isJ(s))v=mxQ(qOf(h.a),qOf(h.b));else if(h.t=='dna'&&qL(s)&&(qL(h.a)||qL(h.b))){v=sQ(qL(h.a)?h.a:h.b);if(v!=null&&cOf(s))v+=10}else if(h.t=='dna'&&!unk(h.a)&&!unk(h.b)){const qa=sQ(h.a),qb=sQ(h.b),va=tvL(h.a),vb=tvL(h.b);v=va>vb?qa:vb>va?qb:(qa!=null&&qb!=null?Math.max(qa,qb):null);if(v!=null&&cOf(s))v+=10}return QS[s]=v},
   QLB={},qLB=s=>{if(s in QLB)return QLB[s];const e=qOf(s);if(e!=null)return QLB[s]=e;const h=how[s],hv=have[s];let v=null;if(hv)v=null;else if(h&&h.t=='evo')v=qLB(h.from);else if(isJ(s)){const a=qLB(h.a),b=qLB(h.b);v=a==null&&b==null?null:Math.max(a??-1,b??-1)}else if(h&&h.t=='dna'&&!unk(h.a)&&!unk(h.b)){const va=TCV[h.a]!=null?Math.min(mlr(h.a),TCV[h.a]):mlr(h.a),vb=TCV[h.b]!=null?Math.min(mlr(h.b),TCV[h.b]):mlr(h.b),la=qLB(h.a),lb=qLB(h.b);v=va>vb?la:vb>va?lb:(la!=null||lb!=null?Math.max(la==null?-1:la,lb==null?-1:lb):null)}return QLB[s]=v},
   qShow=(s,lab)=>{if(vary(s))return ' &middot; '+qBars(qOf(s))+lab+qF(s);const q=qOf(s);if(q!=null)return ' &middot; '+qBars(q)+lab+q;const l=qLB(s);return l!=null&&l>=0?' &middot; '+qBars(l)+lab+l+'+':''};
  // on a Quality route, a new partner must not have a higher Max level than the Quality line it joins
  const QCAP={},QCN={};Object.keys(how).forEach(r=>{const h=how[r];if(h.t!='dna'||!qL(r)||isJ(r))return;const la=qL(h.a),lb=qL(h.b);if(la===lb)return;const line=la?h.a:h.b,cap=mlr(line);let x=la?h.b:h.a;
   for(;;){if(unk(x)){if(QCAP[x]==null||cap<QCAP[x])QCN[x]=DISP(P(line)[0]);QCAP[x]=Math.min(QCAP[x]??99,cap)}const hx=how[x];if(!hx||hx.t!='evo')break;x=hx.from}});
  const rq=s=>{const lo=reqN(s),hi=QCAP[s];return hi!=null?(lo?`${lo}+, train to Lv ${hi} at most`:`train to Lv ${hi} at most`):`${lo}+`};
  const capL=s=>QCAP[s]!=null&&unk(s)?`up to Lv ${QCAP[s]} for the DNA`:null;
  const anyQ=Object.keys(have).some(x=>have[x].q!=null);
  const ownK=new Set(Object.keys(have).map(x=>P(x)[0])),catchable=x=>ALLK[x]&&canCatch(x);
  const mkSame=(x,y,k)=>(RT[x]&&RT[x][y]==k)||(RT[y]&&RT[y][x]==k);
  // other partners for this DNA step: only swaps checked against the whole route (the same check as Swap one partner)
  const swaps=(st,h,k)=>{const E=STEPSW&&STEPSW.how===how&&STEPSW.st&&STEPSW.st[st];if(!E||!E.o.length)return '';const ka=P(h.a)[0],kb=P(h.b)[0],clk=!STEPSW.noClick;
   const tag=c=>c.own?yb:c.via?`<span class="bdpb bcy">from a ${DISP(c.via)}</span>`:'<span class="bdpb bcy">get</span>';
   const it=c=>{const i=STEPL.push(c)-1;return clk?`<button type="button" class="bssw" data-ssw="${i}" title="${rSum(c.res).replace(/<[^>]*>/g,'').replace(/"/g,'&quot;')}">${DISP(c.x)}</button>${tag(c)}`:`<span class="dg" data-dg="${DISP(c.x)}">${DISP(c.x)}</span>${tag(c)}`};
   const grp=kr=>{const L=E.o.filter((c,i,A)=>c.kr===kr&&A.findIndex(y=>y.kr===kr&&y.x===c.x&&y.own===c.own)===i);if(!L.length)return '';const keep=L[0].kk,a=L.map(it);return `<div class="bsl">Keep ${DISP(keep)}, swap ${DISP(kr)} for: ${a.slice(0,8).join(', ')}${L.length>8?`<span hidden>, ${a.slice(8).join(', ')}</span> <button type="button" class="bssw bssm">and ${L.length-8} more</button>`:''}</div>`};
   let sv='';const ca=how[h.a].t=='catch',cb=how[h.b].t=='catch',yo=kr=>E.o.find(c=>c.kr===kr&&c.own);if(cb&&yo(kb))sv=`Saves getting one: use your ${DISP(yo(kb).x)} instead of getting a ${DISP(kb)}.`;else if(ca&&yo(ka))sv=`Saves getting one: use your ${DISP(yo(ka).x)} instead of getting a ${DISP(ka)}.`;
   return `<details class="bswap"${sv?' open':''}><summary>Other partners that also make ${DISP(k)}</summary>${sv?`<span class="bsv">${sv}</span>`:''}`+grp(kb)+(ka!==kb?grp(ka):'')+
    `<div class="bcl">Each one is checked against the whole route.${clk?' Click one to see the route with it.':''}${E.bad?` ${E.bad} other${E.bad==1?'':'s'} make${E.bad==1?'s':''} ${DISP(k)} here but break${E.bad==1?'s':''} a later step, so ${E.bad==1?'it isn&rsquo;t':'they aren&rsquo;t'} listed.`:''}${STEPSW.cut?' Not every Digimon could be checked on a route this long.':''}</div></details>`};
  const mvl=b=>SEL.filter((x,i)=>b&(1<<i)),lrnTxt=(k,m,x)=>(LRN[k]||[]).filter(([i,l])=>i<SEL.length&&m>=l&&!(x&&l<=startEL(x,how))).map(([i,l])=>`learns ${SEL[i]} at Lv ${l}`).join(', ');
  const moveTrace=traceOf(PLX,true)||traceLateMoves(goal,how,rowOf,tvL);
  // the level by which a Digimon has certainly learned a picked move (null: it already knows it, or it can't be promised at this stop)
  const lrnAt=(x,i)=>{const l=moveTrace.info.get(x)?.at.get(SEL[i]);return l!=null&&l>startEL(x,how)?l:null};
  const knowsIt=(x,name)=>!!moveTrace.info.get(x)?.at.has(name);
  // a parent in a DNA must have learned the moves it passes on: anything still on its "to learn" list is lost
  const LW={};Object.keys(how).forEach(r=>{const h=how[r];if(h.t!='dna'||isJ(r))return;const rb=(+P(r)[4]||0),pass=(rb|(rb>>SKW))&SKM;[h.a,h.b].forEach(x=>{let L=0;const mv=[];SEL.forEach((nm,i)=>{if(!(pass&(1<<i)))return;const l=lrnAt(x,i);if(l!=null){L=Math.max(L,l);mv.push(nm)}});if(mv.length){const o=LW[x]||(LW[x]={L:0,mv:[]});o.L=Math.max(o.L,L);mv.forEach(z=>{if(!o.mv.includes(z))o.mv.push(z)})}})});
  // Ultimate / Mega moves a parent still has to learn are lost in the DNA (the search avoids this when it can)
  const vlBox=x=>{
   const groups=moveTrace.get(x);
   const label={lost:'Missing from the final route',pending:'Still pending at the end',duplicate:'Available from the other parent',relearned:'Can be learned again later',elsewhere:'Available from another branch'};
   const k=DISP(P(x)[0]);
   if(groups){
    const detail=[...groups].map(([status,names])=>label[status]+' · '+[...names].map(n=>E_(n)).join(', ')).join('<br>');
    return `<div class="blrn"><span class="blx">${groups.has('lost')?'!':'i'}</span><div><b>${k} may not have learned these moves yet, so don&rsquo;t count on them here.</b><br>${detail}</div></div>`;
   }
   return '';
  };
  // Full places: only shown when a move the player asked for, or one of the Main's, depends on it.
  const mustKeep=new Set([...MS,...(MAINON?mainMoves:[])]),andL=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
  const roomOf=(s,k)=>{const z=moveTrace.info.get(s)?.[k];if(!z)return null;const L=z.names.filter(n=>mustKeep.has(n));return L.length?{n:z.n,all:z.all,L}:null};
  const WIZ='Wizardmon, the Skill Teacher in your Guard Team HQ';
  const mainB=h=>MAINON&&(/\|q$/.test(h.b)||!!have[h.b]?.mn)&&!(/\|q$/.test(h.a)||!!have[h.a]?.mn);
  // What digivolving changes: when the new form starts learning, and what isn't confirmed.
  const evoNote=(s,x,el)=>{const lv=Math.max(el,startEL(x,how)),mx=mlr(x),k=P(s)[0],t=DISP(k),own=MVOWN(t),L=[],ex=(AT_ONCE[k]||[]).filter(n=>MS.includes(n)&&moveTrace.info.get(s)?.extra?.has(n));
   if(own&&!unk(x)){if(mx<=lv)L.push(`Max level ${mlt(mx)} reached. No level-up left to learn ${own}.`);else if(lv>el||s===goal)L.push(`${t} starts learning at its next level-up, Lv ${lv+1}.`)}
   if(ex.length&&s!==goal)L.push(`Check ${andL(ex)} in game. This DNA doesn&rsquo;t rely on ${ex.length>1?'them':'it'}.`);
   return L.length?`<br>${L.join(' ')}`:''};
  // 2.3.0 choices: the game asks which form or DNA child you want, so every step with a choice says which one this route needs
  const pickW=(k,L)=>` <span class="bpick"><b>When the game asks, choose ${DISP(k)}</b>, not ${L.map(DISP).join(', ').replace(/, ([^,]*)$/,' or $1')}.</span>`;
  const pickEvo=(from,k,d)=>{const L=openF(from,d).map(e=>e.k).filter(x=>x!==k);return L.length?pickW(k,L):''};
  const pickDna=(a,b,k,d)=>{for(const r of [RT[a]?.[b],RT[b]?.[a]])if(r&&isKid(r,d,k)){const L=[...new Set([swTo(r,d),r])].filter(x=>x!==k);return L.length?pickW(k,L)+'<br>':''}return ''};
  const roomB=x=>{const z=roomOf(x,'roomB');return z?` <b>Make room at ${WIZ}.</b> ${DISP(P(x)[0])} needs up to ${z.all} free place${z.all>1?'s':''} in total${z.n<z.all?`, so you may have to free ${z.n}`:''}. Win battles until ${andL(z.L)} appear${z.L.length>1?'':'s'} as known.`:''};
  const lwTip=x=>LW[x]?`Train it to Lv ${LW[x].L} before the DNA, to unlock ${LW[x].mv.join(' and ')}`:'';
  const lwB=x=>LW[x]?`<span class="blx" role="img" aria-label="${lwTip(x)}" title="${lwTip(x)}">!</span>`:'';
  const lwBox=(x,dna)=>{const w=LW[x];if(!w)return '';const hv=have[x];return `<div class="blrn"><span class="blx" aria-hidden="true">!</span><div><b>Train ${DISP(P(x)[0])} to Lv ${w.L} before this DNA</b>${hv&&hv.lv?` (it&rsquo;s Lv ${hv.lv} now)`:''}. Keep ${w.mv.join(' and ')}.${roomB(x)||(moveTrace.info.get(x)?.full?' Train in the front row to choose moves.':'')}</div></div>`};
  const AVOK=!SMC.checked&&!MKR&&!PROBE&&!anyT;
  // carried: a training stop that may be passed ("train to at least EL x"). In every DNA step that uses it, it is your Main (or in its line)
  // or, with no Main there, the strictly higher-level parent. In a tie the Main only counts when both Qualities are known and its is not lower.
  // stopUse gives per use 'c' (carried), or the partner's key when the Main ties with a partner of known better Quality (going higher would lose it), or ''.
  const mnX=x=>MAINON&&(/\|q$/.test(x)||!!have[x]?.mn);
  const stopUse=s=>{if(TCV[s]==null||unk(s))return [];return Object.keys(how).filter(r=>{const h=how[r];return h.t==='dna'?h.a===s||h.b===s:h.t==='evo'&&h.from===s}).map(r=>{const h=how[r];if(h.t!=='dna'||h.a===h.b)return '';const o=h.a===s?h.b:h.a,ms=mnX(s);if(mnX(o))return '';if(unk(o))return ms?'c':'';const v=tvL(s),w=tvL(o);if(v!==w)return v>w?'c':'';if(!ms)return '';const q=qOf(s),qo=qOf(o);return q==null||qo==null?'':q>=qo?'c':o})};
  const carried=s=>{const U=stopUse(s);return U.length>0&&U.every(u=>u==='c')};
  // the partner whose better Quality keeps the Main at its stop: only when that tie is the reason in every use that isn't carried
  const tieLoss=s=>{const U=stopUse(s),T=U.filter(u=>u&&u!=='c');return T.length&&U.every(u=>u)?T[0]:null};
  const mon=(s,res,cx,mn)=>{if(res===2&&QCAP[s]!=null&&(need[s]||1)===1)cx=true;const [k,d,m,,skv]=P(s),h=have[s],c=how[s]&&how[s].t=='catch',v=mlr(s),rm=res===2?[]:MS.filter(x=>AT_ONCE[k]?.includes(x)&&moveTrace.info.get(s)?.extra?.has(x)),wt=x=>rm.includes(x),kn=res===1||unk(s)?SEL.filter((x,i)=>(((+skv||0)&(1<<i))||how[s]?.t==='dna'&&moveTrace.info.get(s)?.at.get(x)===0)&&!wt(x)):SEL.filter(x=>knowsIt(s,x)&&!wt(x)),lt=(res===1||h||c)?lrnTxt(k,Math.min(+m,res===1?+m:tvL(s)),s):'';
   const isM=!res&&TCV[s]==null&&MMIN[s]!=null&&MMIN[s]<mlr(s)&&!(h&&h.lv&&h.lv>=mlr(s));
   const tl=!res&&tieLoss(s),cr=!res&&!tl&&carried(s),crW=cr||tl?[h&&h.lv===TCV[s]?`it&rsquo;s already Lv ${TCV[s]}`:c&&lvOfK(s)>=TCV[s]?`no training needed if you catch it at Lv ${lvOfK(s)}`:'',lt].filter(Boolean).join('; '):'';
   const note=(cr?`Train to at least Lv ${TCV[s]}${crW?` (${crW})`:''}.`:tl?`Train to Lv ${TCV[s]} only: at the same level, ${DISP(P(tl)[0])}&rsquo;s better Quality (${qOf(tl)}) is passed on${crW?` (${crW})`:''}.`:!res&&TCV[s]!=null&&TCV[s]>=mlr(s)?`Train to Lv ${TCV[s]} only, also if yours can go higher: the plan counts on that level.`:!res&&TCV[s]!=null?`Train to Lv ${TCV[s]} only, not its Max level ${mlr(s)}: ${TLV&&TCV[s]===TLV?`you&rsquo;re counting stats up to Lv ${TLV}, so nothing is trained past it`:have[s]&&have[s].lv===TCV[s]?`it&rsquo;s already Lv ${TCV[s]}, so it needs no more training`:c&&lvOfK(s)>=TCV[s]?`it needs no training if you catch it at Lv ${lvOfK(s)}`:TCV[s]===growthEnd(k)?`after Lv ${TCV[s]} ${/^U/.test(STG[ST[k]])?'an':'a'} ${STG[ST[k]]} hardly gains Attack or Defense, so more training would mostly raise the Max level after the DNA`:'this is the level used for the DNA and its inherited Quality'}`:res?'':unk(s)?(c?'Get it, then train it to its Max level':h&&h.lv?`Train it from Lv ${h.lv} to its Max level`:'Train it to its Max level'):mn?(h&&h.lv&&h.lv>=mn?`Lv ${h.lv} is already enough for this DNA`:`Train to Lv ${mn}${h&&h.lv?` (from Lv ${h.lv})`:''}: anything from ${mn} to ${mlt(v)} gives the same result`):h&&h.lv&&h.lv<h.ml?`Train from Lv ${h.lv} to its Max level, Lv ${h.ml}`:h&&h.lv&&h.lv>=v&&!unk(s)?`Already at its Max level, Lv ${mlt(v)}`:`Train to its Max level, Lv ${mlt(v)}`)+(lt&&!cr&&!tl?`${res?'':' ('}${res?lt.charAt(0).toUpperCase()+lt.slice(1):lt}${res?'':')'}`:'')+(isM?`. Stats only need Lv ${MMIN[s]}${h&&h.lv&&h.lv>=MMIN[s]?` (it&rsquo;s already Lv ${h.lv})`:''}. More levels mostly add Max level.`:'')+(!res&&keepW(s)?' '+keepW(s):'');
   const avd=AVOK&&!h&&k!==tk?`<button type="button" class="bavd" data-avoid="${k}" title="Find a route without ${DISP(k)}" aria-label="Find a route without ${DISP(k)}">&times;</button>`:'';
   return `<div class="bmon${res===1?' bres':''}" data-gs="${s}"><div class="bmn">${dn(k)}${h?yb:''}${c?'<span class="bdpb bcy">get</span>':''}${res===0?lwB(s):''}${avd}</div><div class="bsg">${STN[ST[k]]}</div><div class="bst">DP ${+d>=CAP?d+'+':d} &middot; ${(cx&&capL(s))||'Max level '+mls(s)}${qShow(s,'Quality ')}</div>${(()=>{const now=[],lat=[];kn.forEach(x=>{const l=lrnAt(s,SEL.indexOf(x));if(l!=null)lat.push(`${x} <span class="bcl">(learned by Lv ${l})</span>`);else now.push(x)});return (now.length?`<div class="bkn">Knows ${now.join(', ')}</div>`:'')+(lat.length?`<div class="bkn">To learn: ${lat.join(', ')}</div>`:'')})()}${(()=>{const hd=res===1||unk(s)?mvl((((+skv||0)>>SKW)|(+skv||0))&SKM).filter(x=>!kn.includes(x)&&!wt(x)):SEL.filter(x=>!knowsIt(s,x)&&moveTrace.info.get(s)?.waiting.has(x));return hd.length?`<div class="bkn bcarry">To learn later: ${hd.map(x=>`${x} <span class="bcl">(${MST[SEL.indexOf(x)]>ST[k]?`once it&rsquo;s a${/^U/.test(MVI[x][1])?'n':''} ${MVI[x][1]}, from Lv ${IL[MST[SEL.indexOf(x)]]}`:'not certain at this training stop'})</span>`).join(', ')}</div>`:''})()}${isLeafU(s)&&(reqN(s)||QCAP[s]!=null)?`<div class="bwarn" style="margin-top:4px;padding:3px 8px">${QCAP[s]!=null?`${reqN(s)&&!(cx&&reqN(s)>QCAP[s])?`<b>Needs Max level ${reqN(s)}+</b> &middot; `:''}<b>train ${cx||(need[s]||1)===1?'it':'the one for the DNA with '+QCN[s]} no higher than Lv ${QCAP[s]}</b>${cx||(need[s]||1)===1?' before the DNA with '+QCN[s]:''}, so your Quality carries on`:`<b>Needs Max level ${rq(s)}</b>${h?' &middot; check it in game':' &middot; get one this high'}`}</div>`:''}${rm.length?`<div class="bkn">Not confirmed: ${andL(rm)}. Check its known moves</div>`:''}${note?`<div class="bnt">${note}</div>`:''}</div>`};
  const DN=[];let first=true;const doneBtn=s=>{if(!first||DONE.has(s))return '';first=false;DN.push(s);return `<button class="qbtn bdone" type="button" data-s="${s}">Done, update my Digimon</button>`};
  const USED=[];order.forEach(s=>{const h=how[s],[k,d,m]=P(s),n=need[s],tag=n>1?` &times;${n} <small class="btimes">do this ${n} times</small>`:'';
   if(h.t=='catch'){{const ci=cat.length;const ad=CSADD[s]>0&&CSADD[s]<n?CSADD[s]:0;cat.push(`<div class="bcatch" data-n="${DISP(k)}" data-s="${s}"><div class="bcn"><b>Get ${ad?`${n-ad} more`:n>1?n:/^[AEIOU]/i.test(DISP(k))?'an':'a'}</b> ${dn(k)} <small>(${STN[ST[k]]}${ad?`, ${ad} of ${n} added`:''})</small>${window.__wildHint?window.__wildHint(k):''} <button type="button" class="qbtn bnoc" data-k="${k}" title="Plan the route again without catching this one">Can&rsquo;t find it</button>${(()=>{if(ST[k]!==0)return '';const ch=Object.keys(how).find(x=>how[x].t=='evo'&&how[x].from===s);return ch?`<div class="bcl">Level it up to its Champion form, <b>${DISP(P(ch)[0])}</b>, at Lv 11 before you use it. Rookies can&rsquo;t DNA Digivolve.</div>`:''})()}${QCAP[s]!=null?`<div class="bcl">${reqN(s)?`<b>Needs a Max level of ${reqN(s)} or more.</b> `:''}Before the DNA with ${QCN[s]}, train ${n>1?'one of them':'it'} <b>close to Lv ${QCAP[s]}, but not past it</b>, so your Quality carries on.</div>`:reqN(s)?`<div class="bcl"><b>Needs a Max level of ${reqN(s)} or more</b> for this chain.</div>`:''}</div><label for="bcc${ci}l">Level</label><input id="bcc${ci}l" class="bccl" type="number" min="1" max="${ST[k]<3?EVL[ST[k]]-1:99}" inputmode="numeric" placeholder="e.g. ${ST[k]===3?35:9}"><label for="bcc${ci}m">Max level</label><input id="bcc${ci}m" class="bccm" type="number" min="1" max="99" inputmode="numeric" placeholder="e.g. ${ST[k]===3?40:24}"><label for="bcc${ci}d">DP</label><input id="bcc${ci}d" class="bccd" type="number" min="0" max="99" inputmode="numeric" placeholder="0"><label for="bcc${ci}q">Quality</label><input id="bcc${ci}q" class="bccq" type="number" min="0" max="100" inputmode="numeric" placeholder="optional"><details class="bccst"><summary>Add its stats (optional)</summary><div class="bccsg">${[['hp','HP'],['mp','MP'],['at','Attack'],['df','Defense'],['sp','Speed']].map(([f,l])=>`<label for="bcc${ci}${f}">${l}</label><input id="bcc${ci}${f}" data-st="${f}" type="number" min="0" max="9999" inputmode="numeric" placeholder="optional">`).join('')}</div><p class="bcl">Only needed if you&rsquo;ve trained it. A fresh catch&rsquo;s stats are known from its Level.</p></details><button class="qbtn bcca" type="button">I got it, add to my Digimon</button></div>`)};return}
   if(h.t=='have'){{const A=(OCC[s]||[]).map(rowOf).filter(Boolean);USED.push(...(A.length?[...new Set(A)]:have[s].rows.slice(0,n)))}if(n>have[s].n)short.push(`${dn(k)} ${dpb(+d)}${have[s].ml?' '+mlb(have[s].ml):''}: you need ${n}, you listed ${have[s].n}`);return}
   if(h.t=='dna'){nD+=n;const da=+P(h.a)[1],db=+P(h.b)[1],va=TCV[h.a]!=null?Math.min(mlr(h.a),TCV[h.a]):mlr(h.a),vb=TCV[h.b]!=null?Math.min(mlr(h.b),TCV[h.b]):mlr(h.b),hi=Math.max(va,vb),lo=Math.min(va,vb),capd=(va>=ML&&!have[h.a])||(vb>=ML&&!have[h.b]);
    const mx=(!unk(s)&&unk(h.a)!==unk(h.b))?(()=>{const kn=unk(h.a)?h.b:h.a,un=unk(h.a)?h.a:h.b,km=mlr(kn),pm=EX[un]||0;if(QCAP[un]!=null){const cp=QCAP[un],st=ST[P(un)[0]],le=Math.min(cp,st>0?EVL[st-1]:1),f1=Math.floor(le/5),f2=Math.floor(cp/5),r1=Math.min(ML,km+f1),r2=Math.min(ML,km+f2),un2=DISP(P(un)[0]);return `Max level: ${DISP(P(kn)[0])} ${km} + (the ${un2} at Lv ${le===cp?cp:le+'&ndash;'+cp} when you DNA, &divide; 5 = ${f1===f2?f1:f1+'&ndash;'+f2}) = <b>${r1===r2?mlt(r1):r1+'&ndash;'+mlt(r2)}</b>${r2>r1?`. Train the ${un2} to Lv ${cp} for ${mlt(r2)}`:''}. DNA uses the levels the parents are at, so keep the ${un2} at Lv ${cp} or lower and ${DISP(P(kn)[0])}&rsquo;s Quality carries on`}return `Max level: ${DISP(P(kn)[0])} ${km} + (the ${DISP(P(un)[0])}, Max level ${pm} or more, &divide; 5 = ${Math.floor(pm/5)}) = <b>${mls(s)}</b>`})():unk(s)?(EX[s]>0&&leaves(s).length?`Max level: <b>${mls(s)}</b>, as long as ${leaves(s).map(x=>`the ${DISP(P(x)[0])}${how[x].t=='catch'?' you get':''} has Max level ${reqN(x)} or more`).join(' and ')}.`:'Max level: not worked out, because a parent in this line has none set'):capd?`Max level: the higher parent is already at Lv ${ML}+, so the new Max level is ${ML}+`:`Max level: higher parent ${hi} + (lower parent ${lo} &divide; 5 = ${Math.floor(lo/5)}) = <b>${hi+Math.floor(lo/5)}</b>`;
    const qa=qOf(h.a),qb=qOf(h.b);let qt='',tip='',jtx='';
    if(anyQ&&!unk(h.a)&&!unk(h.b)){if(qa!=null&&qb!=null){const na=DISP(P(h.a)[0]),nb2=DISP(P(h.b)[0]);
      const qv=vary(h.a)||vary(h.b);
      if(va==vb)qt=qv?`<br>Quality: both parents Lv ${va}, so each one you make gets the higher of its two: <b>${qF(s)}</b>`:`<br>Quality: both parents Lv ${va}, so the higher one = <b>${Math.max(qa,qb)}</b>`;
      else{const aH=va>vb,hiN=aH?na:nb2,hq=aH?qa:qb,loN=aH?nb2:na,lq=aH?qb:qa,lowL=Math.min(va,vb),hiS=aH?h.a:h.b,hvh=have[hiS];
       qt=vary(hiS)?`<br>Quality: from ${hiN}, the higher-level parent. Each ${hiN} has its own Quality, so you get <b>${qF(hiS)}</b>`:`<br>Quality: from ${hiN}, the higher-level parent = <b>${hq}</b>`;
       if(!qv&&lq>hq&&!(hvh&&hvh.lv&&hvh.lv>lowL)&&!lrnTxt(P(hiS)[0],+P(hiS)[2]))tip=`<div class="bwarn"><b>Quality tip:</b> Train ${hiN} only to Lv ${lowL} to get ${loN}&rsquo;s better Quality (${lq}). Max level will be ${lowL+Math.floor(lowL/5)} instead of ${hi+Math.floor(lo/5)}.</div>`}}
     else{const hq2=va>vb?qa:vb>va?qb:null,hn=va>vb?DISP(P(h.a)[0]):DISP(P(h.b)[0]);qt=hq2!=null?`<br>Quality: ${hn} has the higher Max level (Lv ${Math.max(va,vb)}), so it passes on its Quality, <b>${qF(va>vb?h.a:h.b)}</b>. The other parent&rsquo;s Quality doesn&rsquo;t matter.`:va===vb&&(qa!=null)!==(qb!=null)?`<br>Quality: both parents are Lv ${va}, so the higher Quality passes. ${qa!=null?DISP(P(h.a)[0]):DISP(P(h.b)[0])} has <b>${qa!=null?qa:qb}</b>, so the result gets <b>${qa!=null?qa:qb} or more</b>${(qa!=null?hasCatch(h.b):hasCatch(h.a))?' (the other one&rsquo;s Quality is random until you catch it)':''}.`:(hasCatch(h.a)||hasCatch(h.b)?'<br>Quality: from Digimon you catch, so it&rsquo;s random until you catch them (about 48 on average; see the odds under Options).':'<br>Quality: enter both parents&rsquo; Quality to work it out.')}}
    const jg=isJ(s);if(jg){const jn=jogOf(P(h.a)[0],P(h.b)[0]),q=qF(s);tip='';qt=qOf(s)!=null?`<br>Quality: the better of both = <b>${q}</b>`:qLB(s)>=0?`<br>Quality: the better of both, so <b>${qLB(s)} or more</b>`:anyQ?'<br>Quality: the better of both.':'';
     jtx=`<b>In the DNA tab, check that the Result box shows ${jn}.</b> If it shows Angemon, one of them is under Lv ${JOG[jn].lv}.<br>DP: the higher of both, with no +1 = <b>${+d>=CAP?d+'+':d}</b><br>`+(unk(s)?'Max level: not worked out, because a parent in this line has none set':`Max level: ${va===vb?`both parents are Lv ${va}: ${va} + (${vb} &divide; 5 = ${Math.floor(vb/5)}) = <b>${mlt(Math.min(ML,hi+Math.floor(lo/5)))}</b>`:`<b>${mlt(Math.min(ML,hi+Math.floor(lo/5)))}</b> if ${DISP(P(va>vb?h.a:h.b)[0])} has the higher stat total (${hi} + ${lo} &divide; 5), or <b>${mlt(Math.min(ML,lo+Math.floor(hi/5)))}</b> if ${DISP(P(va>vb?h.b:h.a)[0])} does (${lo} + ${hi} &divide; 5)`}`)+`${qt}<br>Level: the one of the parent with the higher stat total (max HP + max MP + Attack + Defense + Speed).<br>Stats: the higher of each, +30 max HP and MP. So train both all the way.<br>Moves: those of both parents, and what they still had to learn.`}
    // the lower parent only adds its level ÷ 5, so it may not need to be trained all the way
    let SCs=null,SCL=0,sct='';if(!jg&&!unk(h.a)&&!unk(h.b)&&va!==vb&&!tip){const ls=va<vb?h.a:h.b,lm=Math.min(va,vb),hm=Math.max(va,vb),[lk,,,,lsk]=P(ls),st=ST[lk],res=Math.min(ML,hm+Math.floor(lm/5));
     let nl=st>0?EVL[st-1]:1;if(SKL[st]&&lm>=SKL[st])nl=Math.max(nl,SKL[st]);(LRN[lk]||[]).forEach(([i,l])=>{if(i<SEL.length&&((+lsk||0)&(1<<i))&&lm>=l)nl=Math.max(nl,l)});if(LW[ls])nl=Math.max(nl,LW[ls].L);
     let L=Math.min(nl,lm);while(L<lm&&Math.min(ML,hm+Math.floor(L/5))<res)L++;
     if(L<lm){SCs=ls;SCL=L;const hv=have[ls],nm=DISP(lk);sct=`<br><b>Shortcut:</b> ${nm} only needs <b>Lv ${L}</b>: anything up to ${lm} gives the same Max level (${mlt(res)}).${hv&&hv.lv&&hv.lv>=L?` Already Lv ${hv.lv}, so it&rsquo;s ready.`:''}`}}
    steps.push(`<li${DONE.has(s)?' class="isdone"':''}><div class="bstep"><label class="bdn"><input type="checkbox" class="bdck" data-s="${s}"${DONE.has(s)?' checked':''}> Mark as done</label><span class="k">${jg?'Jogress':'DNA Digivolve'}${tag}${(LW[h.a]||LW[h.b])?`<span class="blx" role="img" aria-label="A parent has to learn a move first" title="A parent has to learn a move first">!</span>`:''}</span><div class="bdna">${(L=>mainB(h)?L.reverse():L)([mon(h.a,0,qL(s)&&qL(h.b)&&!qL(h.a),SCs===h.a&&h.a!==h.b?SCL:0),mon(h.b,0,qL(s)&&qL(h.a)&&!qL(h.b),SCs===h.b&&h.a!==h.b?SCL:0)]).join('<span class="bop">+</span>')}<span class="bop">=</span>${mon(s,1)}</div>`+
     `${lwBox(h.a)}${h.b!==h.a?lwBox(h.b):''}${vlBox(h.a)}${h.b!==h.a?vlBox(h.b):''}<div class="bmath">${jg?jtx:''}<span${jg?' hidden':''}>${pickDna(P(h.a)[0],P(h.b)[0],k,+d)}DP: higher parent ${Math.max(da,db)} + 1 = <b>${+d>=CAP?d+'+':d}</b><br>${mx}${qt}${cOf(s)&&!cOf(h.a)!==!cOf(h.b)&&qOf(s)!=null?`<br>Chaos: one parent is Chaos, so the new Digimon is too. DNA passes on the Quality without the Chaos 10, then adds 10: <b>Quality ${qF(s)}</b>.`:cOf(s)&&qOf(s)!=null?`<br>Chaos: both parents are Chaos, so the new Digimon is too: <b>Quality ${qF(s)}</b>.`:''}${sct}</span></div>${tip}${swaps(s,h,k)}${doneBtn(s)}</div></li>`)}
   if(h.t=='evo'){nE+=n;const kf=P(h.from)[0],el=EVL[ST[kf]],v=mlr(h.from);
    steps.push(`<li${DONE.has(s)?' class="isdone"':''}><div class="bstep"><label class="bdn"><input type="checkbox" class="bdck" data-s="${s}"${DONE.has(s)?' checked':''}> Mark as done</label><span class="k">Level up${tag}</span><div class="bdna">${mon(h.from,2)}<span class="bop ar">&rarr;</span>${mon(s,1)}</div>`+
     `<div class="bmath">${DISP(kf)} digivolves into ${DISP(k)} at Lv ${el}${!unk(h.from)&&startEL(h.from,how)>el?` (yours is already Lv ${startEL(h.from,how)})`:''}. ${parseInt(h.dp)?`It needs DP ${parseInt(h.dp)} or more and has ${+d>=CAP?d+'+':d}`:'Any DP works'}.${pickEvo(kf,k,+d)}${unk(h.from)?'':` Its Max level stays ${mlt(v)}.`}${evoNote(s,h.from,el)}</div>${unk(h.from)&&lb(h.from)<el?(nU++,`<div class="bwarn"><b>Needs a Max level of ${el} or more.</b> ${DISP(kf)}&rsquo;s Max level isn&rsquo;t known, so check it in game before you start. If it&rsquo;s below ${el}, it can&rsquo;t digivolve: add it to your Digimon with its real Max level and find the route again.</div>`):''}${doneBtn(s)}</div></li>`)}});
  const gEv=how[goal].t==='evo'?Math.max(startEL(goal,how),EVL[ST[P(goal)[0]]-1]):0,gOwn=Math.max(skN,gEv?gEv+1:0),gNo=!!gEv&&!unk(goal)&&gOwn>mlr(goal);
  const [gk,gd,gm]=P(goal),SLVS=trainLimit?Math.max(trainLimit,startEL(goal,how)):0,toL=()=>SLVS&&!unk(goal)&&mlr(goal)>SLVS?` to Lv ${SLVS}, ${SLVS>trainLimit?"its current level":"the level you picked"} (its Max level is ${mlt(mlr(goal))}, so it can go further)`:` to its Max level${unk(goal)?'':`, Lv ${jR(goal)||mlt(mlr(goal))}`}, for the best stats`,fin2=isJ(goal)?`<li><div><span class="k">Train</span>${dn(gk)}${toL()}. She keeps her parent&rsquo;s Level and learns Chaos Degradation as she levels up. When she gets X-Aura isn&rsquo;t confirmed.</div></li>`:`<li><div><span class="k">Train</span>${dn(gk)}${toL()}${skN?gNo?`. It can&rsquo;t learn its own new move: that needs Lv ${gOwn}, above its Max level`:`. It learns its new move at Lv ${gOwn}${SLVS&&gOwn>SLVS?', beyond the level used for these stats':''}`:''}${(()=>{const gs=+P(goal)[4]||0,L=[];SEL.forEach((x,i)=>{const l=lrnAt(goal,i);if(l!=null)L.push(`${x} by Lv ${l}`);else if(!knowsIt(goal,x)&&moveTrace.waits(x)){const b=moveTrace.by(x);L.push(b!=null?`${x} by Lv ${b}${SLVS&&b>SLVS?' (beyond the level used for these stats)':''}`:`${x} from Lv ${IL[MST[i]]}`)}});return L.length?`. It learns ${L.join(' and ')} from its &ldquo;to learn&rdquo; list on the way`:''})()}.${roomB(goal)}</div></li>`;
  const gq=qOf(goal),tgtTxt=tgt?(unk(goal)?` <span class="bdpb">Max level target ${tgt}: depends on Max levels you haven&rsquo;t entered</span>`:jR(goal)&&jLo(goal)<tgt?` <span class="bdpb">Max level target ${tgt}: only if the parent trained higher also has the higher stat total</span>`:` <span class="bdpb">Max level target ${tgt} reached</span>`):'',qTxt=gq!=null?` <span class="bdpb">Quality ${gq}</span>`:(qLB(goal)!=null&&qLB(goal)>=0?` <span class="bdpb" title="A parent&rsquo;s Quality isn&rsquo;t known: the result gets the higher of the two">Quality ${qLB(goal)}+</span>`:'');
  const icoK=k=>PIC[k]?`<img class="bxico" src="${PIC[k]}" alt="">`:'';
  const qShowP=(s,p,lab)=>{if(!OCC[s])return qShow(s,lab);const q=qO(s,p);if(q!=null)return ' &middot; '+qBars(q)+lab+q;return qShow(s,lab)};
  const tnode=(s,cx,p='')=>{const h=how[s],[k,d]=P(s),hv=have[s],c=h.t=='catch',n=need[s];const kids=h.t=='dna'?[h.a,h.b]:h.t=='evo'?[h.from]:[],kp=h.t=='dna'?['a','b']:['e'];
   return `<div class="bxn"><div class="bxcard${s==goal?' bxgoal':''}" data-s="${s}" data-p="${p}">${icoK(k)}<div>${dn(k)}${lwB(s)}${hv?yb:''}${c?'<span class="bdpb bcy">get</span>':''}${n>1&&s!=goal?` <small title="You need ${n} of these">&times;${n}</small>`:''}<div class="bst">DP ${+d>=CAP?d+'+':d} &middot; ${(cx&&capL(s))||'Max level '+mls(s)}${qShowP(s,p,'Q ')}${TCV[s]!=null||keepW(s)?`</div><div class="bst" style="color:#d08a00">${[TCV[s]!=null?(carried(s)?`train to at least Lv ${TCV[s]}`:`train to Lv ${TCV[s]} only`):'',keepW(s)?`keep it ${/^[AEIOU]/.test(STN[ST[k]])?'an':'a'} ${STN[ST[k]]}, don&rsquo;t digivolve`:''].filter(Boolean).join(' &middot; ')}`:''}${isLeafU(s)&&(reqN(s)||(cx&&QCAP[s]!=null))?` &middot; <span style="color:#d08a00">${cx&&QCAP[s]!=null?(reqN(s)&&reqN(s)<=QCAP[s]?`Max level ${reqN(s)}+, `:'')+`train to Lv ${QCAP[s]} at most`:(c?'get one with ':'needs ')+(reqN(s)?reqN(s)+'+':'Max level '+mls(s))}</span>`:''}</div></div></div>`+
    (kids.length?`<div class="bxlab">${h.t=='dna'?(isJ(s)?'Jogress, both Lv 31+':'DNA Digivolve'):'Level up at Lv '+EVL[ST[P(h.from)[0]]]}</div><div class="bxkids">${kids.map((x,i)=>tnode(x,h.t=='evo'?cx:(qL(s)&&!qL(x)&&qL(x===h.a?h.b:h.a)),p+kp[i])).join('')}</div>`:'')+'</div>'};
  const treeH=steps.length?`<div class="bxtree"><p class="bxcap">The Digimon you want is at the top. Follow the lines down to see what each one is made from. Every step you can do right now has its own Done button, so you can work on several paths at once. Wide diagram? Click and drag to move around it.${Object.values(EX).length&&order.some(x=>unk(x)&&!isLeafU(x))?' A Max level like <b>29+</b> means at least that, as long as each Digimon you get has the Max level shown on it.':''}</p><div class="bxroot">${tnode(goal)}</div></div>`:'';
  const LEFTN=leftNote();
  out.innerHTML=!steps.length?`<div class="bcsum"><b>You already have ${dn(gk)}.</b> Train it${toL()}${skN?`. It learns its new move at Lv ${skN}`:''}.</div>`:
   `<div class="bcsum"><b>${isJ(goal)?(nD>1?`${nD-1} DNA Digivolve${nD==2?'':'s'}, `:'')+'1 Jogress':`${nD} DNA Digivolve${nD==1?'':'s'}`}</b> and <b>${nE} level-up${nE==1?'':'s'}</b> to reach ${dn(gk)} ${dpb(+gd)}${unk(goal)?'':' '+(jR(goal)?`<span class="bdpb" title="It depends on which parent has the higher stat total">Max level ${jR(goal)}</span>`:mlb(+gm))}${qTxt}${tgtTxt}${(()=>{if(!MS.length)return '';const kk=MS.filter(x=>knowsIt(goal,x)),hh=MS.filter(x=>!kk.includes(x)&&moveTrace.waits(x));const rz=new Set(order.flatMap(s=>roomOf(s,'roomB')?.L||[])),nc=MS.filter(x=>!kk.includes(x)&&!hh.includes(x)&&moveTrace.extra.has(x));let t=kk.length?` with the moves you asked for: ${kk.map(x=>x+(rz.has(x)?' (if you make room for it, see the steps)':'')).join(', ')}`:'';if(hh.length)t+=(kk.length?', and':'')+` with ${hh.length>1?'these':'this'} on its &ldquo;to learn&rdquo; list: ${hh.map(x=>{const b=moveTrace.by(x),full=!!moveTrace.info.get(goal)?.full;if(b!=null)return `${x} (needs Lv ${b}${full?', in the front row. Choose a move to replace':''})`;const p=evoPath(P(goal)[0],+P(goal)[1],+P(goal)[2],({Rookie:0,Champion:1,Ultimate:2,Mega:3})[MVI[x][1]]);return `${x} (${rz.has(x)?'make room for it first, see the steps; then ':''}available when it digivolves${p&&p.length?' to '+p.map(DISP).join(' → '):''} and trains past Lv ${IL[MST[SEL.indexOf(x)]]-1})`}).join(', ')}`;if(nc.length)t+=`${t?'.':''} <b>Not confirmed: ${nc.join(' and ')}.</b> Check ${DISP(P(goal)[0])}&rsquo;s known moves in game.`;return t})()}.</div>`+
   (nU?`<div class="bcw bwarn"><b>${nU} level-up${nU>1?'s depend':' depends'} on a Max level you haven&rsquo;t entered.</b> A Digimon needs a Max level of at least 11 to reach Champion, 21 for Ultimate and 31 for Mega. Those steps are marked below, so check them before you start.</div>`:'')+(cat.length?`<div class="bcw bcc"><b>To finish this chain, get:</b>${resExcl().size?` <span class="bcl">(${resExcl().size} Digimon are left out because your saved plans use them. Tick <b>Use reserved Digimon</b> to use them first.)</span>`:''}${cat.join('')}<div class="bcl" style="margin-top:6px">Once you&rsquo;ve got one, enter its Level and Max level and press <b>I got it</b>. It moves to your Digimon and the route stays the same with its real stats; if it doesn&rsquo;t fit, you get a new route and the reason.</div></div>`:'')+LEFTN+(short.length?`<div class="bcw"><b>You'll need extra copies:</b><br>${short.join('<br>')}</div>`:'')+`<ol class="bcs">${steps.join('')}${fin2}</ol>`+treeH;
if(mainMoves.size&&MAINON)out.querySelector('.bcsum')?.insertAdjacentHTML('afterend',`<div class="bcl">Choose which of your Main&rsquo;s ${mainMoves.size} moves to keep as you train in the front row.<details class="bchelp"><summary>How to keep moves</summary>Only known moves pass through DNA. You can replace moves even with all 12 slots full. Choosing Later sends a move to memory. Wizardmon can restore it for 1 Microprocessor before DNA.</details></div>`);
  if(targeted&&!SMON){
    const why=fix&&fix.held?'A shorter route may exist.':FIXED?'This is a saved route. Find Route runs a fresh comparison with your current settings.':
      highest?'Highest Quality favors the final Quality. It may take more DNA steps.':
      bestMode?'The stats comparison is unavailable for this route.':
      'Fewest steps weighs DNA steps, training, catches and lost move groups. A shorter route may exist.';
    const checks=[short.length?'Check the extra copies listed below.':'',nU?'Enter missing Max levels to confirm the marked evolutions.':'',
      cat.length?'Check the catches and their levels before starting.':'',MS.length?'Follow the move training stops before each DNA.':''].filter(Boolean);
    out.querySelector('.bcsum')?.insertAdjacentHTML('afterend',`<details class="bsmd bcwhy"><summary>Why this route?</summary><p>${why} ${checks.join(' ')}</p></details>`);
  }
  VW.hidden=!steps.length;out.dataset.v=VIEW;
  LAST={goal,how,need,have,moves:moveTrace,lvl:tvL,mainB,main:MAINON?[...mainMoves]:[],mvl,mlr,unk,P,qOf,occ:OCC,row:AS?AS.row:{},qO,made:{},odone:new Set([...ODN].map(x=>x.split('@')).filter(([x,q])=>OCC[x]&&OCC[x].includes(q)).map(([,q])=>q)),skw:SKW,qn:QNB,mk:!!MKR,src:SRCN,tc:Object.keys(TCV).length?TCV:null,tl:TLV,sel:[...SEL],ss:(()=>{try{return sigSet()}catch(e){return null}})()};if(!FIXED)REOPEN=null;out.querySelectorAll('.bcs li:not(.isdone) .bdck[data-s]').forEach(c=>{const x=c.dataset.s,L=OCC[x];if(!L)return;const n=L.filter(q=>LAST.odone.has(q)).length;if(n>0&&n<L.length)c.closest('li')._left=L.length-n});markNext();if(window.__bcUsed)__bcUsed(USED)};
  // ---- Optimize stats (BETA): look for routes that end with better stats, score each with the DNA Stats formulas, and offer the best next to the fastest ----
  const markF=F=>{if(!F||!F.size)return;out.querySelectorAll('.bdck[data-s]').forEach(c=>{if(!F.has(c.dataset.s))return;const li=c.closest('li');if(!li||li.classList.contains('bfodl'))return;li.classList.add('bfodl');const k=li.querySelector('.k');if(k)k.insertAdjacentHTML('beforeend',' <span class="brole brlf">Fodder</span>')});
   // Steps: fold each run of fodder steps into one closed block, so the main route stays easy to follow
   out.querySelectorAll('ol').forEach(ol=>{const kids=[...ol.children];let run=[];const flush=()=>{if(run.length>=2){const last=run[run.length-1],ck=last.querySelector('.bdck[data-s]'),nm=ck?DISP(P(ck.dataset.s)[0]):'the fodder',nD=run.filter(li=>/DNA/i.test((li.querySelector('.k')||{}).textContent||'')).length;
     const w=document.createElement('li');w.className='bfgrp';w.innerHTML=`<details><summary><span class="brole brlf">Fodder</span> <b>Build ${nm}</b> <span class="bcl">${run.length} steps: ${nD} DNA, ${run.length-nD} level-up${run.length-nD==1?'':'s'}. Open to see them.</span></summary><ol class="bfgol"></ol></details>`;ol.insertBefore(w,run[0]);const inner=w.querySelector('ol');run.forEach(li=>inner.appendChild(li))}run=[]};
    kids.forEach(li=>{if(li.classList&&li.classList.contains('bfodl'))run.push(li);else flush()});flush()});
   // Diagram: fold each fodder build into its top card, with a button to open it
   out.querySelectorAll('.bxcard[data-s]').forEach(c=>{if(!F.has(c.dataset.s))return;if(!c.querySelector('.brlf'))c.insertAdjacentHTML('beforeend','<span class="brole brlf bxfod">Fodder</span>');const n=c.parentElement,up=n&&n.parentElement&&n.parentElement.closest('.bxn'),upc=up&&up.querySelector(':scope>.bxcard');
    if(n&&n.querySelector(':scope>.bxkids')&&!(upc&&F.has(upc.dataset.s))){const k=new Set([...n.querySelectorAll('.bxn')].filter(x=>x.querySelector(':scope>.bxkids')).map(x=>x.querySelector(':scope>.bxcard').dataset.s)).size;n.classList.add('bxfold');c.insertAdjacentHTML('beforeend',`<button type="button" class="qbtn bxft" aria-expanded="false">Show how to build it (${k} step${k==1?'':'s'})</button>`)}})};
  // catch levels on the "get" cards and the shopping list
  const markCLv=mins=>{const lab=st=>{const m=mins[st];return m!=null&&m>[1,11,21,31][st]?`Level ${m}+ (Max level ${mlT(st,m)})`:''};
   out.querySelectorAll('.bcatch[data-s]').forEach(c=>{const st=ST[P(c.dataset.s)[0]],t=st!=null?lab(st):'';const n=c.querySelector('.bcn');if(t&&n&&!n.querySelector('.bclv')){const sm=n.querySelector('small');(sm||n).insertAdjacentHTML(sm?'afterend':'beforeend',` <span class="bsmp bclv">Catch at ${t}</span>`)}});
   out.querySelectorAll('.bmon').forEach(m=>{if(!m.querySelector('.bcy')||m.querySelector('.bclv'))return;const nm=(m.querySelector('.bmn')||{}).textContent||'',k=KEY((nm.match(/^\s*([^\s].*?)\s*get\b/)||[])[1]||nm.replace(/get$/,'').trim()),st=ST[k],t=st!=null?lab(st):'';if(t)m.querySelector('.bcy').insertAdjacentHTML('afterend',` <span class="bsmp bclv">Lv ${mins[st]}+</span>`)})};
  const CLFM=CLF.map((v,st)=>v>[1,11,21,31][st]?v:null);
  SMSW=null;
  const SMON=bestMode&&!FIXED&&!!PL0&&!overOf(PL0).length&&!!window.__dw2Stats;
  // ---- Swap one partner: the route with one DNA parent swapped for another Digimon that makes the same result, worked out again step by step ----
  const swR=swTo;
  const leafK=k=>k+'|0|'+CMXF[ST[k]]+'|0|'+(extraBits(k)|learn(k,CMXF[ST[k]]))+'|0'+CLTAG(ST[k]);
   const okCatch=canCatch;
  // ways to get Digimon x as a DNA parent: one of yours, a catch, or (a Champion) a caught Rookie levelled up into it
  const srcOf=x=>{const o=[];Object.keys(have).filter(s=>P(s)[0]===x).sort((a,b)=>+P(b)[2]-+P(a)[2]).forEach(s=>o.push({how:{[s]:{t:'have'}},top:s,own:1}));
   if(okCatch(x)){const c=leafK(x);o.push({how:{[c]:{t:'catch'}},top:c})}
   else if(ST[x]===1&&!NOC&&CMXF[0]>=EVL[0])for(const r of Object.keys(DEK)){if(ST[r]!==0||!okCatch(r))continue;const e=(DEK[r]||[]).find(e=>e.k===x&&0>=e.lo&&0<=e.hi);if(!e)continue;const c=leafK(r),t=x+'|0|0|0|0|0|#sw';o.push({how:{[c]:{t:'catch'},[t]:{t:'evo',from:c}},top:t,via:r});break}
   return o};
  // the same checks as the search: DNA results (DP swaps too), level-up DP ranges and levels, moves, Must use, and never using one of yours twice
  const reSim=(OH,g0)=>{try{const left={};Object.keys(have).forEach(x=>left[x]=have[x].n);const H2={};
   const put=(o,h)=>{const e=H2[o];if(e){if(e.t!==h.t||e.from!==h.from||e.a!==h.a||e.b!==h.b)throw 'clash';return}H2[o]=h};
   const sim=x=>{const h=OH[x];let o;if(!h)throw 'missing';
    if(h.t=='have'){if(!(left[x]>0))throw 'none';left[x]--;o=x;put(o,{t:'have'})}
    else if(h.t=='catch'){o=x;put(o,{t:'catch'})}
    else if(h.t=='evo'){const f=sim(h.from),[k0,d,m,mk,sk,u]=P(f),k=P(x)[0],st=ST[k0];if(u!=='1'&&+m<EVL[st])throw 'evo';const e=(DEK[k0]||[]).find(e=>e.k===k&&+d>=e.lo&&+d<=e.hi);if(!e)throw 'evo';o=[k,d,m,mk,evoSk(k,+m,+sk),u].join('|')+gtag(x);if(have[o])throw 'own';put(o,{t:'evo',from:f,dp:e.dp})}
    else{const a=sim(h.a),b=sim(h.b),A=P(a),B=P(b),k=P(x)[0];if((+A[3])&(+B[3]))throw 'twice';const nd=Math.min(CAP,Math.max(+A[1],+B[1])+dUp(A[0],B[0])),r=RT[A[0]]&&RT[A[0]][B[0]];if(!r||!isKid(r,nd,k))throw 'result';
     if(jogLow(A[0],B[0],Math.min(+A[2],+B[2])))throw 'level';
     const hi=Math.max(+A[2],+B[2]),lo=Math.min(+A[2],+B[2]),nu=(A[5]==='1'||B[5]==='1')?1:0,nm=Math.min(ML,hi+Math.floor(lo/5));o=[k,nd,nm,(+A[3])|(+B[3]),dnaSk(k,nm,+A[4],+B[4]),nu].join('|')+gtag(x);if(have[o])throw 'own';put(o,{t:'dna',a,b})}
    return o};
   const g=sim(g0),G=P(g);if(!anyT&&G[0]!==tk)return null;if(G[5]!=='1'&&+G[2]<need0)return null;if(!skOK(G[0],+G[1],+G[2],+G[4],SFULL))return null;if(((+G[3])&FULL)!==FULL)return null;
   const np=plan({goal:g,how:H2});if(overOf(np).length||!keepsMain(np))return null;return np}catch(e){return null}};
  // every swap that still gives a working route; broken = how many Digimon make the same result but break a later step
  const swapList=pl=>{const o=[],bad=new Set(),st={};let cut=false;if(!pl||MAINON||anyT)return {o,bad:0,st,cut,how:pl&&pl.how};const H=pl.how,cs=resOf(pl).sig;let tries=0;
   Object.keys(H).forEach(s=>{const h=H[s];if(h.t!=='dna')return;const k=P(s)[0],nd=+P(s)[1];
    [['a','b'],['b','a']].forEach(([keep,rep])=>{const kk=P(h[keep])[0],kr=P(h[rep])[0];
     Object.keys(ST).forEach(x=>{if(x===kr||!ALLK[x])return;if(tries>400){cut=true;return}const f=RT[kk]&&RT[kk][x],b=RT[x]&&RT[x][kk];if(!((f&&(f===k||swR(f,nd)===k))||(b&&(b===k||swR(b,nd)===k))))return;
      let ok=null;for(const src of srcOf(x)){tries++;const OH=Object.assign({},H,src.how);
       for(const ab of [[h[keep],src.top],[src.top,h[keep]]]){OH[s]={t:'dna',a:ab[0],b:ab[1]};const np=reSim(OH,pl.goal);if(np){const res=resOf(np);if(res.sig!==cs){ok={k,kk,kr,x,own:!!src.own,via:src.via||null,np,res}}break}}if(ok)break}
      // per step: every working swap (the list under each step), and how many make the same Digimon there but break the route
      const E=st[s]||(st[s]={o:[],bad:0});if(ok){ok.s=s;E.o.push(ok);if(!o.some(y=>y.res.sig===ok.res.sig))o.push(ok)}else{E.bad++;bad.add(k+'>'+x)}})})});
   const wk=(a,b)=>work(a.res)-work(b.res)||b.res.m-a.res.m;o.sort(wk);Object.values(st).forEach(E=>E.o.sort((a,b)=>(b.own-a.own)||wk(a,b)));return {o,bad:bad.size,st,cut,how:H}};
  let SWB=null;if(!SMON&&!PROBE&&!MKR&&mode!=='make'&&PL0&&!overOf(PL0).length){try{SWB=swapList(PL0)}catch(e){SWB=null}
   if(OV.swap){const w=OV.swap,L=SWB&&[].concat(...Object.values(SWB.st).map(E=>E.o)).find(c=>c.k===w.k&&c.kk===w.kk&&c.kr===w.kr&&c.x===w.x&&c.own===w.own&&(w.s==null||c.s===w.s));if(L){PL0=L.np;LASTRES=resOf(PL0);try{STEPSW=swapList(PL0);STEPSW.noClick=true}catch(e){STEPSW=null}}else QNOTE+='<div class="bcw">That swap doesn&rsquo;t fit the route any more, so this is the route without it.</div>'}}
  SWAPS=SWB;if(!OV.swap||!STEPSW||STEPSW.how!==(PL0&&PL0.how))STEPSW=SWB;

  if(!SMON){show(PL0);markCLv(CLFM);if(FIXED&&fix&&fix.sm&&Array.isArray(fix.sm.f)){markF(new Set(fix.sm.f));if(LAST)LAST.sm=fix.sm}
   if(PENDFILL){const pf=PENDFILL;PENDFILL=null;setTimeout(()=>solve(undefined,{keep:1,fill:pf.fill,back:pf.back}),30)}
   if(bestMode&&FIXED&&!fix?.sm&&!fix?.held)QNOTE+='<div class="bcl bsmn">This is your saved route, kept as it was. Press <b>Find Route</b> to look for a Best stats route again.</div>';
   return}
  const SS=window.__dw2Stats,PRIO=SMP.value||'bal',SLV=PRIO==='ml'?0:bsLv(),WCUT=PRIO!=='ml',NOCAT=NOC,QD=50,SL=[1,11,21,31];
  // catches: Rookies at the level picked (their Max level follows from it); Champions, Ultimates and Megas at the lowest level of their stage
  // catches: up to the level picked for each stage (Max level follows from the level); catch Quality is random, so the level picked is assumed
  const gv=id=>+((document.getElementById(id)||{}).value)||0;
  const CLM=CLF,CQ=+CQS.value||48,OQ=48;// CQ: catches, as picked in the options. OQ: one of yours without a Quality
  const rowL=(st,lv)=>(CATCHT[st]||[]).find(r=>r[0]===lv),mlAt=(st,lv)=>{const r=rowL(st,lv);return r?r[1]:CMX[st]},cmxOf=CL=>[mlAt(0,CL[0]),mlAt(1,CL[1]),mlAt(2,CL[2]),CL[3]?mlAt(3,CL[3]):CMX[3]];
  // the catch levels worth comparing: the first level of each Max level step, up to the highest level picked
  const stepsOf=(st,mx)=>{const o=[];let pm=-1;(CATCHT[st]||[]).forEach(r=>{if(r[0]<=mx&&r[1]!==pm&&(r[0]<28||r[0]%5===0||r[0]===[1,11,21,31][st])){o.push(r[0]);pm=r[1]}});if(rowL(st,mx)&&!o.includes(mx))o.push(mx);return o.length?o:[mx]};
  let CLX=CLM,CMXS=cmxOf(CLM);const cLv=st=>st<3?CLX[st]:(CLX[3]>31?CLX[3]:0);
  const lvOf=x=>{const f=String(x).split('|')[6]||'';return /^L\d+$/.test(f)?+f.slice(1):0};
  const ckey=(k,cm,lv)=>k+'|0|'+cm+'|0|'+(extraBits(k)|learn(k,trained(cm,lv||1+10*ST[k])))+'|0'+(lv?'|L'+lv:'');
  const catchRow=(st,m,lv)=>{if(lv){const r=rowL(st,lv);if(r&&r[1]===m)return {r,ex:true}}const T=CATCHT[st]||[];let r=T.find(x=>x[1]===m);if(r)return {r,ex:true};r=T.filter(x=>x[1]<=m).pop()||T[0];return r?{r,ex:false}:null};
  const PNM={bal:'Balanced',atk:'Attack',as:'Attack + Speed',def:'Defense',spd:'Speed',hp:'HP / MP',ml:'Max level'}[PRIO]||'Balanced';
  const PIX={bal:[0,1,2,3,4],atk:[2],as:[2,4],def:[3],spd:[4],hp:[0,1],ml:[]}[PRIO]||[0,1,2,3,4];
  const GR=k=>{const g=growOf(CNAME[k]||TNAME[k]||k)||'BBBBB';return [...g].map(x=>'ABC'.indexOf(x))};
  const gcost=k=>{if(!PIX.length)return 0;const g=GR(k);let t=0;PIX.forEach(i=>t+=g[i]);return t/PIX.length};
  const snapS2=()=>({have,nb,MB,FULL,seeds,B:[...BITS]}),restS2=o=>{have=o.have;nb=o.nb;MB=o.MB;FULL=o.FULL;seeds=o.seeds;BITS.clear();o.B.forEach(x=>BITS.add(x))};
  const bankOf=r=>{if(!r||!r._bid||!window.DWB)return null;return DWB.get().find(x=>x.id===r._bid)||null};
  // stats of a Digimon raised from a fresh Level 1 Rookie (26 / 25 / 24 / 24 / 13), for one whose real stats aren't known
  const estAt=(k,L)=>{const st=ST[k],g=GR(k);return SS.egrow({st:SS.BASE1,l0:1,l1:Math.max(L,SL[st]),r0:0,dv:[0,st>=1?11:0,st>=2?21:0,st>=3?31:0],cls:g,clsR:[g,g,g,g]},QD)};
  // expected stats along a route: every Digimon trained to its Max level (digivolving at EL 11 / 21 / 31) before its DNA
  // training EXP: the total EXP to reach each level, the game's own formula (client 2.0.6, datamine 2026-12-16; Lv 62+ changed in 2.0.6)
  const XPC=(()=>{const N=L=>{if(L<=10)return Math.floor(L*L*L/3)+L*(L+5);if(L<=20){const a=L-10;return 480+107*a+10*a*a+Math.floor(10*a*a*a/3)}
    if(L<=30){const a=L-20;return 10*a*a*a+30*a*a+1220*a+5880}if(L<=61){const a=L-30;return 20*a*a*a+60*a*a+4580*a+31080}
    const d=L-61;return 826540+Math.floor(65535*(d*(d+1)/2+50*d)/50)};const t=[0,0];for(let L=2;L<=99;L++)t[L]=N(L-1);return t})(),
   xpAt=L=>L<=1?0:XPC[Math.min(99,L)];
  const score=pl=>{const how=pl.how,M={},ENT=[];let cat=0,missingQ=false,tableStats=false,fromBase=false;const AS=asgOf(pl),VK=AS?AS.VK:new Set();
   // a Digimon made from copies that differ is worked out once per use (its key + where it is in the route)
   const fin=(x,p='')=>{const mk=VK.has(x)?x+'#'+p:x;if(M[mk])return M[mk];const path=[];let r=x,rp=p;while(how[r]&&how[r].t==='evo'){path.unshift(r);r=how[r].from;rp+='e'}
    const pr=P(r),rk=pr[0],r0=ST[rk],h=how[r]||{t:'have'},hv=have[r];let st0,l0,q=QD,qk=false,e=0,ex=[];
    if(h.t==='dna'){const A=fin(h.a,rp+'a'),B=fin(h.b,rp+'b'),o=k=>({hp:k[0],mp:k[1],at:k[2],df:k[3],sp:k[4]}),c=dnaStart(o(A.st),o(B.st),r0);
     st0=[c.hp,c.mp,c.at,c.df,c.sp];
     l0=SL[r0];e=A.e+B.e;ex=A.ex.concat(B.ex);const H=A.L>B.L?A:B.L>A.L?B:(A.q>=B.q?A:B);q=H.q;qk=A.L===B.L?A.qk&&B.qk:H.qk}
    else if(h.t==='catch'){cat++;q=CQ;const cr=catchRow(r0,+pr[2],lvOf(r));if(cr){st0=cr.r.slice(2);l0=cr.r[0];if(!cr.ex){e++;ex.push(DISP(rk)+' (caught, stats from the nearest level)')}}else{st0=estAt(rk,SL[r0]);l0=SL[r0];e++;ex.push(DISP(rk)+' (caught)')}}
    else{const ar=AS&&AS.row[rp],row=ar||(hv&&hv.rows&&hv.rows[0]),bk=bankOf(row),S=(bk&&bk.st)||(row&&row._st)||null,ok=S&&['hp','mp','at','df','sp'].every(z=>S[z]!=null&&S[z]!=='');
     // Quality not entered: counted the same as a catch (your Catch Quality), so a fresh catch never looks better than the same Digimon you already have
     const rq=ar?rQ(ar):hv?hv.q:null;if(rq!=null){q=rq;qk=true}else{q=OQ;missingQ=true}
     const fr=!ok&&hv&&hv.lv&&hv.ml?rowL(r0,hv.lv):null;
     if(ok){st0=[+S.hp,+S.mp,+S.at,+S.df,+S.sp];l0=Math.max(1,(bk&&bk.lv)||(hv&&hv.lv)||SL[r0])}
     // its Level and Max level match a fresh catch: every fresh catch at that stage and level has the same stats
     else if(fr&&fr[1]===hv.ml){tableStats=true;st0=fr.slice(2);l0=hv.lv}
     else{l0=Math.max(SL[r0],(hv&&hv.lv)||SL[r0]);fromBase=true;st0=estAt(rk,l0);e++;ex.push(DISP(rk)+' (no stats)')}}
    const px=P(x),u=px[5]==='1';let L=u?Math.max(l0,(hv&&hv.lv)||0,CMX[ST[px[0]]]):+px[2];if(pl.tcap&&pl.tcap[x]!=null)L=Math.min(L,pl.tcap[x]);const Lr=Math.max(L,l0);if(SLV&&x===pl.goal)L=Math.min(L,SLV);if(u){e++;ex.push(DISP(px[0])+' (no Max level)')}L=Math.max(L,l0);
    const clsR=[],dv=[0,0,0,0];clsR[r0]=GR(rk);path.forEach(f=>{const s2=ST[P(f)[0]];if(s2>0){dv[s2]=EVL[s2-1];clsR[s2]=GR(P(f)[0])}});for(let s2=1;s2<4;s2++)if(!clsR[s2])clsR[s2]=clsR[s2-1]||clsR[r0];
    // Digivolving adds 30 HP and 30 MP. One that is already past that level gets it before its next level-up.
    const early=path.filter(f=>ST[P(f)[0]]>0&&EVL[ST[P(f)[0]]-1]<=l0).length;
    if(early&&!(e&&fromBase)){st0=st0.slice();st0[0]=Math.min(1200,st0[0]+30*early);st0[1]=Math.min(1200,st0[1]+30*early)}
    const c={st:st0,l0,l1:L,r0,dv,cls:clsR[r0],clsR};
    if(rk==='armageddemon'&&L>41&&L>l0){
      c.arm=true;
      // The bank stores no fusion level. Use the minimum left under the current ten-level rule.
      c.armLeft=Math.max(0,Math.min(10,51-l0));
      if(l0>41){e++;ex.push('Armageddemon (fusion level unknown, counting '+c.armLeft+' remaining boosted levels)')}
    }
    const res={st:L>l0?SS.egrow(c,q):st0.slice(),L,Lr,q,qk,e,ex,c,x,n:VK.has(x)?1:(pl.need[x]||1)};ENT.push(res);return M[mk]=res};
   const G=fin(pl.goal);let nE=0;pl.order.forEach(s=>{if(pl.how[s].t==='evo')nE+=pl.need[s]||1});
   // training EXP for every Digimon the route trains (each copy counts), except the final one: that's your goal, not extra work
   let xp=0,xs=0,xu=false;ENT.forEach(m=>{if(m.x===pl.goal)return;if(m.L>m.c.l0){const d=m.n*(xpAt(m.L)-xpAt(m.c.l0));xp+=d;
    // xs: the training Best stats charges for. Your Main is charged only up to the end of its growth window (EL 42 for a Mega): players level
    // their Main anyway, and past that it mostly adds Max level
    const mn=MAINON&&(/\|q$/.test(m.x)||!!(have[m.x]&&have[m.x].mn)),st=ST[P(m.x)[0]],cap=mn?Math.max(m.c.l0,growthEnd(P(m.x)[0])+(st===3?1:0)):99;xs+=m.L>cap?m.n*(xpAt(cap)-xpAt(m.c.l0)):d;if(m.L>41)xu=true}});
   // vl ranks routes: a parent that learned an Ultimate or Mega move and is used too early, unless the move comes back later.
   // lost is what the page shows: every such move group from your own Digimon that never comes back.
   let vl=0;const lost=traceOf(pl)?.lost;{pl.order.forEach(s=>{const h=how[s];if(h&&h.t==='dna')vl+=(pl.need[s]||1)*(vlOf(h.a)+vlOf(h.b))})}
   if(lost!=null)vl=Math.min(vl,lost);
   return {missingQ,tableStats,fromBase,st:G.st,ml:G.Lr,q:G.q,qk:G.qk,e:G.e,ex:[...new Set(G.ex)],c:G.c,cat:pl.acq,dna:pl.dna,evo:nE,xp,xs,xu,M,vl,lost:lost??vl}};
  const swK=swTo;
  // work a changed route out again step by step (like repair, but it also checks every DNA result and the Main rules); F = the fodder steps
  const resim=(OH,g0,F0,stops=null)=>{try{const left={};Object.keys(have).forEach(x=>left[x]=have[x].n);const H2={},F=new Set(),MAP={},STOPS={},USED=new Map();
    // Each use of a state keeps its own training stop. A second use with a different
    // stop becomes its own step. Interchangeable owned copies can't be told apart here:
    // they share one stop when it teaches the same moves, and the replay below still
    // has to give every child the same Max level at that stop.
    const setStop=(from,s,lv)=>{
      if(lv!=null&&lv>=+P(s)[2])lv=null;
      let key=s;
      if(USED.has(s)&&USED.get(s)!==lv){
        if(H2[s].t==='have'){
          const [k,,m,,sk]=P(s),at=v=>v==null?+sk&SKM:learnedAt(k,v,+sk,s,null);
          // The searches that need separate copies give each one its own key first ("|copy").
          if(at(lv)!==at(USED.get(s)))throw 'stops';
          lv=Math.min(lv??+m,USED.get(s)??+m);
          USED.set(s,lv);STOPS[s]=lv;return s;
        }
        const same=x=>x.replace(/\|#t\d+/,'')===s.replace(/\|#t\d+/,'')&&USED.get(x)===lv;
        key=[...USED.keys()].find(same)||stopTag(s,x=>H2[x]||have[x]||OH[x]);
        H2[key]={...H2[s]};if(F.has(s))F.add(key);MAP[from]=key;
      }
      USED.set(key,lv);
      if(lv!=null)STOPS[key]=lv;
      return key;
    };
    const useLevel=(key,x,max)=>{
      const floor=Math.max(startEL(x,H2),1+10*ST[P(x)[0]]),limit=trained(max,floor);
      const lv=stops?.[key]??limit;
      if(lv<floor||lv>limit)throw 'training level';
      return lv;
    };
    const alts=x=>{const [k,d,m]=P(x);return Object.keys(have).filter(y=>y!==x&&P(y)[0]===k&&!have[y].mn).sort((a,b)=>{const A=P(a),B=P(b);return (+A[1]!==+d)-(+B[1]!==+d)||(+B[2])-(+A[2])})};
   const catchOK=canCatch;
    const put=(o,h)=>{const e=H2[o];if(e){if(e.t!==h.t||e.from!==h.from||e.a!==h.a||e.b!==h.b)throw 'clash';return}H2[o]=h};
    const tagd=o=>MAINON&&(/\|q$/.test(o)||(!!have[o]&&!!have[o].mn));
    const sim=x=>{const h=OH[x];let o;if(!h)throw 'missing';
     if(h.t=='have'){const y=left[x]>0?x:alts(x).find(z=>left[z]>0);
      if(y){left[y]--;o=y;put(o,{t:'have'})}
      else{const k=P(x)[0];if(+P(x)[1]!==0||!catchOK(k)||NOCAT)throw 'none';const st=ST[k],cm=CMXS[st];o=ckey(k,cm,cLv(st));put(o,{t:'catch'})}}
     else if(h.t=='catch'){if(NOCAT)throw 'catch';o=x;put(o,{t:'catch'})}
     else if(h.t=='evo'){const f=sim(h.from),[k0,d,m,mk,sk,u]=P(f),k=P(x)[0],st=ST[k0];if(trained(+m,startEL(f,H2))<EVL[st])throw 'evo';
      const e=(DEK[k0]||[]).find(e=>e.k===k&&+d>=e.lo&&+d<=e.hi);if(!e)throw 'evo';o=[k,d,m,mk,evoSk(k,trained(+m,startEL(f,H2)),+sk),u].join('|')+gtag(x)+(tagd(f)?'|q':'');if(have[o])o+='|made1';put(o,{t:'evo',from:f,dp:e.dp})}
     else{const a=sim(h.a),b=sim(h.b),A=P(a),B=P(b),k=P(x)[0];if((+A[3])&(+B[3]))throw 'twice';
      const nd=Math.min(CAP,Math.max(+A[1],+B[1])+dUp(A[0],B[0])),r=RT[A[0]]&&RT[A[0]][B[0]];if(!r||!isKid(r,nd,k))throw 'result';
      const ta=tagd(a),tb=tagd(b),ua=A[5]==='1',ub=B[5]==='1';let la=useLevel(h.a,a,+A[2]),lb=useLevel(h.b,b,+B[2]),hi=Math.max(la,lb),lo=Math.min(la,lb),nu=(ua||ub)?1:0,tag=0;const TC={};if(la<+A[2])TC[a]=la;if(lb<+B[2])TC[b]=lb;
      if(MAINON&&(ta||tb)){if(ta&&tb)throw 'two mains';
       if(ua!==ub){const kt=ua?tb:ta,km=ua?lb:la,su=ST[(ua?A:B)[0]],pm=su>0?EVL[su-1]:1;if(!kt||km<pm)throw 'main';hi=km;lo=pm;nu=0;tag=1}
       else if(!ua){tag=la>lb?ta:lb>la?tb:0;
        // the partner's Max level is above the Main's: train it only up to the Main's level, so the Main still passes on its Quality
        if(!tag){const mL=ta?la:lb,oth=ta?b:a,stop=partnerEL(mL,ta?lb:la,startEL(oth,H2),have[ta?a:b]?.q,have[oth]?.q);if(!stop)throw 'main';TC[oth]=stop;hi=mL;lo=stop;tag=1}}else throw 'main'}
      // the lower-level parent (fodder or partner) only needs training to the end of its stage's growth window: Attack and Defense
      // grow for 10 levels per stage (Rookie to EL 11, Champion 21, Ultimate 31, Mega 41; game code), HP/MP only a little more.
      // Past that, the extra levels mostly add Max level (Level / 5) to the new Digimon. Not with "Best means: Max level".
      if(!stops&&WCUT&&!ua&&!ub){const ea=TC[a]!=null?Math.min(la,TC[a]):la,eb=TC[b]!=null?Math.min(lb,TC[b]):lb;
       // the partner: the one that isn't your Main, or else the lower-level one (none when both are the same level and neither is a Main)
       const mA=MAINON&&tagd(a),mB=MAINON&&tagd(b),lx=mA?b:mB?a:ea<eb?a:eb<ea?b:null;
       // two parents at the same level and neither is your Main (fodder from two catches, say): neither needs training past the end of
       // its growth window, or past the level it already is (a Lv 60 catch needs none)
       if(!lx&&!mA&&!mB&&ea===eb){const cu=[[a,A],[b,B]].map(([x,X])=>{const hv=have[x],now=hv&&hv.lv?hv.lv:startEL(x,H2);return Math.max(ST[X[0]]*10+11,now||0)}),la2=Math.min(ea,cu[0]),lb2=Math.min(eb,cu[1]);
        if(la2<ea||lb2<eb){if(la2<ea)TC[a]=la2;if(lb2<eb)TC[b]=lb2;hi=Math.max(la2,lb2);lo=Math.min(la2,lb2)}}
       if(lx){const LP=lx===a?A:B,el=lx===a?ea:eb,hv=have[lx],now=hv&&hv.lv?hv.lv:startEL(lx,H2),cut=Math.max(ST[LP[0]]*10+11,now||0);
        if(cut<el){TC[lx]=cut;lo=Math.min(lo,cut);hi=Math.max(lx===a?eb:ea,cut)}}}
      // "Count stats up to Lv N": nothing is trained past that level (one already above it stays where it is)


      const kept=(s,X)=>TC[s]==null?+X[4]:learnedAt(X[0],TC[s],+X[4],H2[s].t==='dna'?null:s,H2[s].from?()=>+P(H2[s].from)[4]:null);
      const nm=Math.min(ML,hi+Math.floor(lo/5));o=[k,nd,nm,(+A[3])|(+B[3]),dnaSk(k,trained(nm,1),kept(a,A),kept(b,B)),nu].join('|')+gtag(x)+(tag?'|q':'');if(have[o])o+='|made1';put(o,{t:'dna',a:setStop(h.a,a,TC[a]??null),b:setStop(h.b,b,TC[b]??null)})}
     if(F0.has(x))F.add(o);MAP[x]=o;return o};
    const g=sim(g0),G=P(g);
   // A repeated state has one displayed training stop. A later use may have
   // shortened it after an earlier child was already simulated (e.g. twins).
   // Reject a build unless every known child replays at the final stops.
   for(const [x,h] of Object.entries(H2)){
    if(h.t!=='dna')continue;
    const a=P(h.a),b=P(h.b);
    if(a[5]==='1'||b[5]==='1')continue;
    const la=STOPS[h.a]??+a[2],lb=STOPS[h.b]??+b[2];
    if(+P(x)[2]!==Math.min(ML,Math.max(la,lb)+Math.floor(Math.min(la,lb)/5)))return null;
   }
    if(!anyT&&G[0]!==tk)return null;if(G[5]!=='1'&&+G[2]<need0)return null;if(!skOK(G[0],+G[1],trained(+G[2],startEL(g,H2)),+G[4],SFULL))return null;if(((+G[3])&FULL)!==FULL)return null;if(MAINON&&!tagd(g))return null;
    const np=plan({goal:g,how:H2});if(overOf(np).length)return null;np.tcap=Object.keys(STOPS).length?STOPS:undefined;if(SLV)np.tlv=SLV;if(!keepsMain(np)||checkRoute(np))return null;return {pl:np,F,MAP}}catch(e){return null}};
  // show the fastest route now, then look for better stats
  show(PL0);SPART=true;out.insertAdjacentHTML('afterbegin',`<div class="bcl bwait bsmwait">${SPIN}<span data-search-progress>Comparing Best Stats routes&hellip;</span> ${STOPB}</div>`);
  const progressLabel=out.querySelector('[data-search-progress]');
  const reportPhase=label=>{if(progressLabel)progressLabel.textContent=label};
  if(performance.now()>SLICE_END)yield 0;
  if(QNOTE){const sm=out.querySelector('.bcsum');if(sm)sm.insertAdjacentHTML('afterend',QNOTE)}
  const base=snapS2(),FAST0={pl:PL0,st:base},capL=pl=>{if(!SLV)return pl;const r=resim(pl.how,pl.goal,new Set());return r?r.pl:pl},PLB=PL0;let fs;try{fs=score(PLB)}catch(e){fs=null}
  const routeSig=pl=>JSON.stringify(pl.order.map(s=>{
    const h=pl.how[s];return [s,h.a,h.b,h.from,pl.tcap?.[s],h.t==='have'?have[s]?.rows.map(r=>r._ri):null];
  }));
  const baseSig=routeSig(PL0),seenRoutes=new Set([baseSig]);
  let routeCuts=0;
  const cands=[];PHASE='extra';TO=false;HARD=Math.max(HARD,VNOW())+6000;
  if(progression)for(const {pl} of longPlans){
    const sig=routeSig(pl);
    if(!seenRoutes.has(sig)){seenRoutes.add(sig);cands.push({pl,sig,st:base,sc:score(pl),px:null})}
  }
  const PENS=[{rk:600,ch:200,weak:150,gr:0,far:.25,cm:1.3},{rk:1500,ch:500,weak:350,gr:0,far:.25,cm:1.6},{rk:4000,ch:1500,weak:800,gr:0,far:.2,cm:2.5},{rk:1500,ch:500,weak:350,gr:500,far:.25,cm:1.6},{rk:800,ch:300,weak:200,gr:1500,far:.25,cm:1.3}];
  if(PRIO==='ml')PENS.forEach(x=>{x.weak*=3;x.gr=0});
  // Build a new one: leave out Digimon that are already on the target's line (they could just level up into it), so the route makes a fresh, stronger copy
  const BNEW=rules.buildNew,LINE=new Set([tk]);if(BNEW){let ch=true;while(ch){ch=false;Object.keys(DEK).forEach(k=>{if(!LINE.has(k)&&(DEK[k]||[]).some(e=>LINE.has(e.k))){LINE.add(k);ch=true}})}PENS.unshift({rk:0,ch:0,weak:0,gr:0,far:1,cm:1})}
  const sdOf=sd=>BNEW?sd.filter(x=>!(x[2]&&x[2].t==='have'&&LINE.has(String(x[0]).split('|')[0]))):sd;
  // one candidate search: PX = its penalties, sx changes the starting Digimon (yours), dl = its time limit
  // (gs: extra work per growth grade step in the stats you picked, for catches and for yours)
  // (PX null: a plain Fewest steps search)
  // The first search as before. If its route would lose a move your Digimon know, once more with those kept safe.
  const STRICT=GUARD,guards=STRICT?[1]:HASG?[0,1]:[0];
  const tryP=function*(PX,sx,dl){for(const gd of guards){if(gd&&!STRICT){if(!LOSS)break;HARD+=dl}LOSS=null;GUARD=gd;yield* tryOne(PX,sx,dl)}GUARD=STRICT};
  let TOPF=false;
  const tryOne=function*(PX,sx,dl){restS2(base);if(GUARD&&!STRICT){build(BITS);seeds=Object.keys(have).map(s=>[s,0,{t:'have'}])}if(PX)PX.g=gcost;let pl=null;
   for(let it=0;it<6;it++){const cs=NOCAT?[]:mkCatch(CUk?2:1,CMXS,CLX).map(x=>[x[0],Math.round(x[1]*(PX?PX.cm:1)+(PX&&PX.gs?PX.gs*gcost(P(x[0])[0]):0)),x[2]]);const deadline=Math.min(HARD,VNOW()+dl);const R2=yield* run(sx(sdOf(seeds)).concat(cs),PX?{pen:PX,top:TOPF,dl:Math.min(HARD,VNOW()+dl)}:{top:TOPF,dl:Math.min(HARD,VNOW()+dl)});if(!R2.goal&&(TO||VNOW()>=deadline))routeCuts++;TO=false;if(!R2.goal){pl=null;break}
    pl=plan(R2);const over=overOf(pl);if(!over.length)break;const rp=repair(pl,true);if(rp){pl=rp;break}if(!grow(over)){pl=null;break}}
   if(pl&&!overOf(pl).length&&(!NOCAT||!pl.acq)){
     const pc=capL(splitStops(pl)),sig=routeSig(pc);
     if(keepsMain(pc)&&!checkRoute(pc)&&!seenRoutes.has(sig)){const sc=score(pc);seenRoutes.add(sig);cands.push({pl:pc,sig,st:snapS2(),sc,px:PX})}
   }};


  if(!fs){SPART=false;show(PL0);out.insertAdjacentHTML('afterbegin','<div class="bcw">Stats could not be calculated. Showing the starting route.</div>');return}
  const rat=(a,i)=>a.st[i]/Math.max(1,fs.st[i]),bal=a=>[0,1,2,3,4].reduce((t,i)=>t+rat(a,i),0)/5;
  const PSC={bal:a=>bal(a),atk:a=>rat(a,2)+.05*bal(a),as:a=>(rat(a,2)+rat(a,4))/2+.05*bal(a),def:a=>rat(a,3)+.05*bal(a),spd:a=>rat(a,4)+.05*bal(a),hp:a=>(rat(a,0)+rat(a,1))/2+.05*bal(a),ml:a=>a.ml/Math.max(1,fs.ml)+.05*bal(a)}[PRIO];
  // a route's worth: its stats, less a price for the extra training it needs (per 10,000 EXP), so extra work has to earn real gains. valR: stats only (Max stats)
  // CP: each catch beyond the Fewest steps route's costs a little (0.15%), so a catch that only adds a point or two is dropped, and one that adds real stats is still asked for
  // VLP: each kind of Ultimate/Mega move a route loses (a parent DNA'd before it learned them) costs 10% of the stats, so Best stats keeps them whenever it can
  const LAM=0.001,CP=0.0015,VLP=0.1,valR=a=>PSC(a)+a.q/100000-a.dna/1e7-VLP*((a.vl||0)-(fs.vl||0)),past=a=>REFX<Infinity?LAM*.2*Math.max(0,a.xp-a.xs-REFX)/1e4:0,val=a=>valR(a)-LAM*(a.xs-fs.xs)/1e4-CP*((a.cat||0)-(fs.cat||0))-past(a);let REFX=Infinity;
  const fv=val(fs),GAIN=PRIO==='ml'?0.01:0.005,okR=c=>BNEW||(c.v>fv+0.002&&PSC(c.sc)>PSC(fs)+GAIN);
  // A manual Stop can retain a completed, scored route. Never use an in-flight graph.
  let completed=[];
  if(CUR)CUR.keep=()=>{
   const ranked=[...cands,...completed].map(c=>({...c,v:val(c.sc)})).filter(okR).sort((a,b)=>b.v-a.v);
   for(const c of ranked){
    restS2(c.st);
    if(overOf(c.pl).length||NOCAT&&c.pl.acq)continue;
    show(c.pl);markCLv(c.CL||CLM);if(c.F)markF(c.F);return true;
   }
   restS2(base);return false;
  };
  if(fs&&!progression)for(const PX of PENS){if(SAFEHIT||VNOW()>HARD-300){routeCuts++;break}yield* tryP(PX,x=>x,1800)}
  // starting routes that use only the top forms and children: other places to begin from
  if(fs&&!progression&&!SAFEHIT){TOPF=true;HARD=Math.max(HARD,VNOW()+3000);try{for(const PX of [null,PENS[1]]){if(SAFEHIT||VNOW()>HARD-300)break;yield* tryP(PX,x=>x,1800)}}finally{TOPF=false}}
  restS2(base);TO=false;
  // Best stats' own extra searches. In the searches above your Digimon are free and catches cost more, so a route that
  // catches a stronger Digimon instead of using one of yours rarely came up. These only add routes; the ranking still picks.
  // (time left before the 90-second safety stop; these extra searches never use the time the fodder plans need)
  // v278: these extra checks no longer depend on the clock (they used to be skipped when a device was slow), so the same setup gives the same route
  // on every device; only the 90-second safety stop (SAFEHIT) can still cut them, and the page says when it does
  const LEFT=()=>SAFEHIT?0:1e9,XB=9000;
  if(!progression&&!BNEW&&!SAFEHIT&&LEFT()>XB+1000){HARD=Math.max(HARD,VNOW()+4000);
   const ownS=x=>x[2]&&x[2].t==='have'&&have[x[0]]&&!have[x[0]].mn&&!have[x[0]].mu;
   // 1) yours cost about as much as catching them, and Digimon with weak growth in the stats you picked count as a bit more work
   const OWNP={...PENS[0],cm:1,gs:PIX.length?400:0};
   if(LEFT()>XB+1000)yield* tryP(OWNP,sd=>sd.map(x=>ownS(x)?[x[0],(CW[ST[P(x[0])[0]]]||2500)+OWNP.gs*gcost(P(x[0])[0]),x[2]]:x),1200);
   // 2) leave out, once each, the Digimon of yours that the best route so far uses (not your Main or a Must use)
   const top=cands.map(c=>({c,v:val(c.sc)})).sort((a,b)=>b.v-a.v)[0],src=top&&top.v>fv?top.c.pl:PL0;
   const used=src.order.filter(x=>src.how[x]&&src.how[x].t==='have'&&have[x]&&!have[x].mn&&!have[x].mu);
   // (first as a plain Fewest steps search without it, then with the best route's stat settings)
   for(const u of used.slice(0,3)){if(SAFEHIT||VNOW()>HARD-300||LEFT()<XB+1000){routeCuts++;break}yield* tryP(null,sd=>sd.filter(x=>x[0]!==u),1200)}
   for(const u of used.slice(0,3)){if(SAFEHIT||VNOW()>HARD-300||LEFT()<XB+1000){routeCuts++;break}yield* tryP(top&&top.c.px||PENS[0],sd=>sd.filter(x=>x[0]!==u),1200)}
   restS2(base);TO=false}
  // Revisit DNA parents that the cost search merged before stats were available.
  // Replay each substitution in context, including the other parent's inventory.
  const dominates=(a,b)=>{
    let better=false;
    for(let i=0;i<a.length;i++){if(a[i]<b[i])return false;if(a[i]>b[i])better=true}
    return better;
  };
  const retain=(front,c)=>{
    if(front.some(o=>dominates(o.vector,c.vector)))return false;
    for(let i=front.length-1;i>=0;i--)if(dominates(c.vector,front[i].vector))front.splice(i,1);
    front.push(c);return true;
  };
  const metrics=s=>[...s.st,s.ml,s.q,+s.qk,-s.e,-s.xp,-s.xs,-s.cat,-s.dna,-s.evo,-s.vl];
  const baseline={pl:PLB,st:base,sc:fs,sig:baseSig};
  const rankEffort=(a,b)=>val(b.sc)-val(a.sc)||a.sc.xp-b.sc.xp||a.sig.localeCompare(b.sig);
  const rankStats=(a,b)=>PSC(b.sc)-PSC(a.sc)||rankEffort(a,b);
  // Share work between routes. A short queue returns all unused attempts.
  const catchCount=NOC?0:Object.keys(ST).filter(canCatch).length;
  const complexity=rowsN+catchCount+SEL.length*12+PLB.dna*16;
const limits={parents:Math.min(8192,512+4*complexity),training:0,partial:false,
donorCalls:0,donorHits:0,donorSkipped:0,donorCuts:0,slotCuts:0,parentCuts:0,trainingCuts:0,maxPasses:0};
  const expandParents=function*(src){
    const {pl,st}=src,H=pl.how,groups=new Map();
    let tries=0;
    const signatures=new Map();
    const uniqueRows=hv=>{
      if(hv.n===1)return hv.rows;
      if(!signatures.has(hv)){
        const copies=new Map();
        for(const row of hv.rows){
          const stats=bankOf(row)?.st||row._st;
          const id=JSON.stringify([row.querySelector('.blv').value,rQ(row),stats,row._mv,row._hm,row._bl]);
          if(!copies.has(id))copies.set(id,row);
        }
        signatures.set(hv,[...copies.values()]);
      }
      return signatures.get(hv);
    };
    restS2(st);
    const forms=[];
    for(const seed of Object.keys(st.have)){
      const hv=st.have[seed],p=P(seed),path=[];
      if(hv.mn||hv.mu||hv.fz||p[5]==='1'||(BNEW&&LINE.has(p[0])))continue;
      const limit=trained(+p[2],startEL(seed,H));
      const walk=(k,path)=>{
        if(ALLK[k]||k===tk)forms.push({seed,k,path,dp:+p[1]});
        if(ST[k]>=3||limit<EVL[ST[k]])return;
        for(const e of openF(k,+p[1]))walk(e.k,path.concat(e.k));
      };walk(p[0],path);
    }
    outer:for(const node of pl.order){
      const direct=!pl.dna&&node===pl.goal;
      if(direct&&(MAINON||FULL||BNEW))continue;
      const h=direct?{a:node,b:node}:H[node];
      if((!direct&&h.t!=='dna')||pl.need[node]!==1)continue;
      for(const side of direct?['a']:['a','b']){
        const old=h[side],other=h[side==='a'?'b':'a'],q=P(other),want=P(node)[0];
        if(pl.need[old]!==1||(+P(old)[3]&FULL)||(MAINON&&(/\|q$/.test(old)||st.have[old]?.mn)))continue;
        for(const {seed,k,path,dp} of forms){
          if(direct){if(k!==want)continue}
          else{
            if(!ALLK[k])continue;
            const raw=side==='a'?RT[k]?.[q[0]]:RT[q[0]]?.[k];
            if(!raw||!isKid(raw,Math.min(CAP,Math.max(dp,+q[1])+1),want))continue;
          }
          const hv=st.have[seed];
          for(const row of uniqueRows(hv)){
            if(SAFEHIT||performance.now()-IDLE>SAFE){limits.partial=true;break outer}
            if(performance.now()>SLICE_END)yield 0;
            if(old===seed&&!path.length&&hv.n===1)continue;
            if(tries&&tries%32===0){yield 1;restS2(st)}
            if(limits.parents<=0){limits.parentCuts++;limits.partial=true;break outer}
            limits.parents--;tries++;
            have=st.have;
            let x=seed;
            if(hv.n>1){
              // Separate this physical copy without allocating another search bit.
              x=seed+'|copy'+row._ri;
              const rest=hv.rows.filter(r=>r!==row);
              have={...st.have,[seed]:{...hv,n:rest.length,rows:rest,q:rest.reduce((v,r)=>rQ(r)==null?v:Math.max(v??-1,rQ(r)),null)},
                [x]:{...hv,n:1,rows:[row],q:rQ(row),lv:+row.querySelector('.blv').value||hv.lv}};
            }
            const graph={...H,[x]:{t:'have'}};
            for(const form of path){
              const from=x;x=form+'|#parent';graph[x]={t:'evo',from};
            }
            if(!direct)graph[node]={...h,[side]:x};
            const trial=resim(graph,direct?x:pl.goal,new Set(),{});
            if(!trial)continue;
            const alt=trial.pl;
            if(alt.acq>pl.acq||(NOCAT&&alt.acq)||overOf(alt).length)continue;
            const sig=routeSig(alt);
            if(seenRoutes.has(sig))continue;
            const sc=score(alt),child=direct?alt.goal:trial.MAP[node];
            const mid=sc.M[child]||sc.M[trial.MAP[x]];
            const vector=metrics(sc);
            if(mid)vector.push(...mid.st,mid.q,mid.L);
            const p=P(child),bucket=[node,p[0],p[1],p[4],p[5],vector.length].join('/');
            if(!groups.has(bucket))groups.set(bucket,[]);
            retain(groups.get(bucket),{pl:alt,sc,sig,st:snapS2(),px:null,vector});
            seenRoutes.add(sig);
          }
        }
      }
    }
    restS2(base);
    return [...groups.values()].flat();
  };
  if(!SAFEHIT){
    const initial=cands.slice().sort(rankEffort);
// Give the raw-stat winner a chance to improve even when the EXP ranking differs.
const starts=[...new Map([...(BNEW?initial.slice(0,2):[baseline,...initial.slice(0,1)]),
...initial.slice().sort(rankStats).slice(0,1)].map(c=>[c.sig,c])).values()];
    const found=[];
    function* compareBatch(sources,remaining){
      const queue=[...sources].map(src=>expandParents(src));
      while(queue.length){
        const job=queue.shift();
        let part;
        do{part=job.next();if(!part.done&&!part.value)yield 0}while(!part.done&&!part.value);
        if(part.done)found.push(...part.value);
        else queue.push(job);
        if(limits.parents<=remaining&&remaining>0)break;
      }
      return queue;
    }
    reportPhase('Comparing partners and move donors…');
    try{
      const pending=yield* compareBatch(starts,Math.floor(limits.parents/4));
      // A more expensive intermediate can win after a second parent is replaced.
      const follow=new Set([...found.slice().sort(rankStats).slice(0,2),...found.slice().sort(rankEffort).slice(0,2)]);
      yield* compareBatch([...follow],0);
      for(const job of pending){
        let part;
        do{part=job.next();if(!part.done&&!part.value)yield 0}while(!part.done);
        found.push(...part.value);
      }
    }finally{restS2(base)}
    cands.push(...found);
  }
  // Try every way to combine a short list of your Digimon. The searches above change one parent
  // at a time and can miss a tree in which several branches have to change together.
  // TOPF (declared above): only the form and child with the highest DP. The two searches below run with it first, then with every choice, and keep what both find:
  // with every choice there is much more to try, so on their own they can miss a strong route that uses only the top ones.
  const both=function*(f){let r;try{TOPF=true;r=yield* f()}finally{TOPF=false}if(!r||SAFEHIT)return r;const z=yield* f();return z?r.concat(z):r};
  const treeSearch=function*(src,size,skip=0){
    restS2(src.st);
    const as=asgOf(src.pl);if(!as)return [];
    const inRoute=new Set(Object.values(as.row).filter(Boolean)),rows=[];
    const free=r=>r.querySelector('.bfd')?.checked||!(bankOf(r)?.fav||NOWILD.has(r.querySelector('.bnm').value.trim().toLowerCase()));
    for(const seed of Object.keys(have)){
      const hv=have[seed],p=P(seed);
      if(p[5]==='1'||BNEW&&LINE.has(p[0]))continue;
      for(const row of hv.rows){
        const r=bankOf(row)?.st||row._st;if(!r||[r.hp,r.mp,r.at,r.df,r.sp].some(v=>v==null||v===''))continue;
        if(!inRoute.has(row)&&!hv.mn&&!hv.mu&&!free(row))continue;
        rows.push({seed,row,st:[+r.hp,+r.mp,+r.at,+r.df,+r.sp],need:!!(hv.mn||hv.mu),main:!!hv.mn,used:inRoute.has(row)});
      }
    }
    if(rows.length<3)return [];
    const ref=fs.st.map(v=>Math.max(1,v)),worth=st=>PIX.length?PIX.reduce((t,i)=>t+st[i]/ref[i],0)/PIX.length:0;
    const gains=new Map();
    // Growth along a line of forms, remembered per line, levels and Quality.
    const grown=(st,line,l0,L,q)=>{
      const id=line.join()+l0+'/'+L+'/'+q+'/'+Math.round(st[4]*4);let g=gains.get(id);
      if(!g){
        const r0=ST[line[0]],dv=[0,0,0,0],clsR=[];clsR[r0]=GR(line[0]);let early=0;
        for(const k of line.slice(1)){const s2=ST[k];dv[s2]=EVL[s2-1];clsR[s2]=GR(k);if(EVL[s2-1]<=l0)early++}
        for(let s2=1;s2<4;s2++)if(!clsR[s2])clsR[s2]=clsR[s2-1]||clsR[r0];
        g=SS.egrow({st:[0,0,0,0,st[4]],l0,l1:Math.max(l0,L),r0,dv,cls:clsR[r0],clsR},q);g[4]-=st[4];g[0]+=30*early;g[1]+=30*early;
        gains.set(id,g);
      }
      return st.map((v,i)=>Math.min(i<2?1200:2000,v+g[i]));
    };
    // Every form a Digimon can be used in, at the level the route may train it to.
    const forms=u=>{
      const list=[],L=trained(u.m,u.l0),walk=(line,sk)=>{
        const k=line[line.length-1];
        if(L>=1+10*ST[k])list.push({...u,k,line,L,sk,st:grown(u.st0,line,u.l0,L,u.q),low:Math.max(u.l0,1+10*ST[k])});
        if(ST[k]>=3||L<EVL[ST[k]])return;
        for(const e of TOPF?openF(k,u.d).slice(0,1):openF(k,u.d))walk(line.concat(e.k),evoSk(e.k,L,sk));
      };walk([u.k],u.sk);
      return list;
    };
    const roots=rows.map(r=>{
      const [k,d,m,mk,sk]=P(r.seed),l0=Math.max(1,+r.row.querySelector('.blv').value||have[r.seed].lv||1),q=rQ(r.row)??OQ;
      return {...r,k,d:+d,m:+m,l0,q,sk:+sk,st0:r.st};
    });
    const power=u=>Math.max(...forms(u).map(f=>worth(f.st)))+u.m/400;
    roots.forEach(u=>u.power=power(u));
    roots.sort((a,b)=>b.need-a.need||b.used-a.used||b.power-a.power||a.row._ri-b.row._ri);
    const must=roots.filter(u=>u.need).length;if(must>size)return [];
    // Keep the route's own Digimon, but leave room for the strongest ones it doesn't use.
    const kept=roots.filter(u=>u.need||u.used).slice(0,Math.max(must,size-2));
    const others=roots.filter(u=>!kept.includes(u)).sort((a,b)=>b.power-a.power||a.row._ri-b.row._ri);
    if(skip&&skip>=others.length)return null;
    const list=kept.concat(others.slice(skip)).slice(0,size);
    const n=list.length,F=Array.from({length:1<<n},()=>[]),done=[],all=(1<<n)-1;
    let needMask=0;list.forEach((u,i)=>{if(u.need)needMask|=1<<i});
    const width=n>6?40:n>5?70:140;let work=0;
    const put=(map,f)=>{
      if(f.k===tk&&f.L>=need0&&(f.mask&needMask)===needMask&&(!MAINON||f.main)&&skOK(f.k,f.d,trained(f.m,f.l0),f.sk,SFULL))done.push(f);
      if(ST[f.k]<1||!ALLK[f.k])return;
      const id=[f.k,f.d,f.L,f.q,f.sk,f.main].join('|'),old=map.get(id);
      if(!old||worth(old.st)<worth(f.st))map.set(id,f);
    };
    const close=(mask,map)=>{
      const sorted=[...map.values()].sort((a,b)=>worth(b.st)-worth(a.st)||b.L-a.L),seen=new Set(),keep=[];
      for(const f of sorted){const id=f.k+f.main;if(!seen.has(id)){seen.add(id);keep.push(f)}}
      F[mask]=[...new Set([...sorted.slice(0,width),...keep.slice(0,width)])];
    };
    list.forEach((u,i)=>{const map=new Map();for(const f of forms(u))put(map,{...f,mask:1<<i,leaf:i});close(1<<i,map)});
    for(let mask=3;mask<=all;mask++){
      if(!(mask&(mask-1)))continue;
      const map=new Map(),low=mask&-mask;
      for(let sub=(mask-1)&mask;sub;sub=(sub-1)&mask){
        if(!(sub&low))continue;
        for(const a of F[sub])for(const b of F[mask^sub]){
          if((++work&255)===0){
            if(performance.now()>SLICE_END)yield 0;
            if(SAFEHIT||performance.now()-IDLE>SAFE){limits.partial=true;return []}
          }
          const raw=RT[a.k]?.[b.k];if(!raw||a.main&&b.main)continue;
          // A parent that still has an Ultimate or Mega move to learn would lose it.
          if(VMASK&&((a.sk>>SKW|b.sk>>SKW)&VMASK))continue;
          let A=a,B=b;
          if(a.main||b.main){
            const [w,o]=a.main?[a,b]:[b,a];
            if(o.L>w.L||o.L===w.L&&o.q>w.q){
              const stop=partnerEL(w.L,o.L,o.low,w.q,o.q);if(!stop)continue;
              const x={...o,L:stop,st:grown(o.st0,o.line,o.l0,stop,o.q)};
              if(o===a)A=x;else B=x;
            }
          }
          const d=Math.min(CAP,Math.max(a.d,b.d)+1);
          for(const k of TOPF?[swK(raw,d)]:new Set([swK(raw,d),raw])){const st=ST[k];if(st==null)continue;
          const m=Math.min(ML,Math.max(A.L,B.L)+Math.floor(Math.min(A.L,B.L)/5));if(m<1+10*st)continue;
          const o=v=>({hp:v[0],mp:v[1],at:v[2],df:v[3],sp:v[4]}),c=dnaStart(o(A.st),o(B.st),st);
          const u={k,d,m,l0:SL[st],q:A.L>B.L?A.q:B.L>A.L?B.q:Math.max(A.q,B.q),st0:[c.hp,c.mp,c.at,c.df,c.sp],
            sk:dnaSk(k,trained(m,1),A.sk,B.sk),main:a.main||b.main,mask,a:A,b:B};
          for(const f of forms(u))put(map,f);}
        }
      }
      close(mask,map);
    }
    limits.trees=(limits.trees||0)+work;
    if(!done.length)return null;
    // Turn the best trees into routes. The normal replay then checks them like any other route.
    done.sort((a,b)=>worth(b.st)-worth(a.st));
    const found=[],base2=have;have={...base2};
    const keys=list.map(u=>{
      const hv=have[u.seed];if(hv.n===1)return u.seed;
      const x=u.seed+'|copy'+u.row._ri,rest=hv.rows.filter(r=>r!==u.row);
      have[u.seed]={...hv,n:rest.length,rows:rest,q:rest.reduce((v,r)=>rQ(r)==null?v:Math.max(v??-1,rQ(r)),null)};
      have[x]={...hv,n:1,rows:[u.row],q:rQ(u.row),lv:+u.row.querySelector('.blv').value||hv.lv};
      return x;
    });
    const st=snapS2(),shapes=new Set();let tries=0;
    for(const f of done){
      if(found.length>=6||tries>=60)break;
      let id=0;const graph={},stops={};
      const node=f=>{
        let x=f.leaf!=null?keys[f.leaf]:null;
        if(x)graph[x]={t:'have'};else{const a=node(f.a),b=node(f.b);x=f.line[0]+'|0|0|0|0|0|#x'+(++id);graph[x]={t:'dna',a,b}}
        for(const k of f.line.slice(1)){const y=k+'|0|0|0|0|0|#x'+(++id);graph[y]={t:'evo',from:x};x=y}
        return x;
      };
      const goal=node(f),shape=JSON.stringify(graph);if(shapes.has(shape))continue;shapes.add(shape);
      tries++;restS2(st);
      const r=resim(graph,goal,new Set(),{});if(!r||NOCAT&&r.pl.acq)continue;
      const sig=routeSig(r.pl);if(seenRoutes.has(sig))continue;
      let sc;try{sc=score(r.pl)}catch(e){continue}
      seenRoutes.add(sig);found.push({pl:r.pl,sc,sig,st:snapS2(),px:null});
    }
    restS2(base);return found;
  };
  if(!SAFEHIT&&PIX.length){
    reportPhase('Trying every combination of your strongest Digimon…');
    try{
      const size=rowsN<=7?7:6;
      // With a longer list, keep the best tree's Digimon and try the next strongest ones around it.
      for(let round=0,skip=0,stale=0;round<(rowsN<=7?1:6)&&stale<2;round++){
        const from=cands.slice().sort(rankStats)[0]||baseline,got=yield* both(()=>treeSearch(from,size,skip));
        if(!got)break;
        cands.push(...got);
        const now=cands.slice().sort(rankStats)[0];
        if(now&&PSC(now.sc)>PSC(from.sc)+1e-6){stale=0;skip=0}else{stale++;skip+=2}
      }
    }finally{restS2(base)}
  }
  const front=[];
  for(const c of cands){c.vector=metrics(c.sc);retain(front,c)}
  cands.splice(0,cands.length,...front.sort(rankEffort));
  let best=null;cands.forEach(c=>{const v=val(c.sc);if(okR({...c,v})&&(!best||v>best.v))best={...c,v}});
  const SIX=PIX.length&&PIX.length<5?PIX:[0,1,2,3,4];
  // Best stats route options: the top route, a near-equal one with less work, and one with a clearly different stat balance (only when they exist)
  SMALT=null;SMCUR=null;
  {const WOR=cands.map(c=>({...c,v:val(c.sc)})).filter(okR).sort((a,b)=>b.v-a.v);
   if(WOR.length>1){const t=WOR[0],wk=c=>c.sc.xs/20000+c.sc.dna,ALT=[{k:'top',n:'Best',c:t}];
    const less=WOR.filter(c=>c!==t&&c.v>=t.v-0.03&&wk(c)<=wk(t)*0.85-1).sort((a,b)=>wk(a)-wk(b)||b.v-a.v)[0];if(less)ALT.push({k:'less',n:'Less work',c:less});
    const up=c=>Math.max(...SIX.map(i=>c.sc.st[i]/Math.max(1,t.sc.st[i])-1));
    const bl=WOR.filter(c=>c!==t&&c!==less&&c.v>=t.v-0.04&&up(c)>=0.05).sort((a,b)=>up(b)-up(a))[0];if(bl)ALT.push({k:'bal',n:'Different balance',c:bl});
    if(ALT.length>1){SMALT=ALT;const pk=SMPICK&&SMPICK.t===T.value&&ALT.find(x=>x.k===SMPICK.k);if(pk)best={...pk.c};SMCUR=(ALT.find(x=>x.c.sig===best.sig)||ALT[0]).k}}}
  // ---- Fodder (BETA): better partners for the last DNA Digivolves on the main line, plus fodder rounds ----
  let FCN=0;
  const evolvesQ=Q=>{const st=ST[Q[0]];if(Q[5]==='1'||st>=3||+Q[2]<EVL[st])return false;return (DEK[Q[0]]||[]).some(e=>+Q[1]>=e.lo&&+Q[1]<=e.hi)};
  // the DNA Digivolves on the main line, last first: the main side passes on its level (the Main, or the higher-level parent) and the other side is the fodder
  const slotsOf=(pl,M)=>{const H=pl.how,o=[];let x=pl.goal,g=0,p='';const tg=y=>MAINON&&(/\|q$/.test(y)||(!!have[y]&&!!have[y].mn)),mk=(y,q)=>M[y+'#'+q]?y+'#'+q:y;
   while(H[x]&&g++<80&&o.length<2){const h=H[x];if(h.t==='evo'){x=h.from;p+='e';continue}if(h.t!=='dna')break;let side;
    if(MAINON)side=tg(h.a)?'a':'b';else{const A=M[mk(h.a,p+'a')],B=M[mk(h.b,p+'b')];side=!A||!B?'a':(A.L>B.L||(A.L===B.L&&A.q>=B.q))?'a':'b'}
    const fs=side==='a'?'b':'a';o.push({x,side,fs,tr:h[side],fp:h[fs],fpk:mk(h[fs],p+fs),trk:mk(h[side],p+side)});x=h[side];p+=side}return o};
  const usedOf=pl=>{const u={};pl.order.forEach(s=>{if(pl.how[s].t==='have')u[s]=pl.need[s]||1});return u};
  // An optional build may only spend an additional favourite or fusion by explicit opt-in.
  const protectedRows=new WeakMap(),ownedCache=new WeakMap();
  const ownedFor=pl=>{
   const as=asgOf(pl);
   if(!as)return null;
   if(ownedCache.has(as))return ownedCache.get(as);
   const locked=new Set();let count=0,unmarked=0;
   for(const row of Object.values(as.row)){
    if(!row)return null;
    count++;
    if(row.querySelector('.bfd')?.checked)continue;
    unmarked++;
    if(!protectedRows.has(row))protectedRows.set(row,!!bankOf(row)?.fav||NOWILD.has(row.querySelector('.bnm').value.trim().toLowerCase()));
    if(protectedRows.get(row))locked.add(row._bid||row);
   }
   const o={locked,count,unmarked};ownedCache.set(as,o);return o;
  };
  const safeFodder=(base,next)=>{
   if((next.sc.vl||0)>(base.sc.vl||0))return false;
   const a=ownedFor(base.pl),b=ownedFor(next.pl);
   return !!a&&!!b&&[...b.locked].every(id=>a.locked.has(id));
  };
  const workOrder=(a,b)=>a.sc.xs-b.sc.xs||a.pl.acq-b.pl.acq||a.sc.dna-b.sc.dna||
   ownedFor(a.pl).unmarked-ownedFor(b.pl).unmarked||a.sc.xp-b.sc.xp||b.v-a.v;
  const chooseBuild=(list,objective)=>{
   const top=list.reduce((a,b)=>b.v>a.v?b:a);
   const margin=objective===valR?0:.01;
   return list.filter(x=>x.v>=top.v-margin).sort(workOrder)[0];
  };
  // Test legal intermediate forms too. A later evolution can change the DNA result.
  const zList=pl=>{
   const u=usedOf(pl),Z=[];
   const add=(root,t,k,d,m,start)=>{
    const limit=trained(m,start),walk=(k,ch)=>{
     if(ST[k]==null)return;
     if(ST[k]>=1&&ALLK[k])Z.push({root,t,ch,k,d,m});
     if(ST[k]>=3||limit<EVL[ST[k]])return;
     for(const e of openF(k,d))walk(e.k,ch.concat(e.k));
    };walk(k,[]);
   };
   for(const [s,h] of Object.entries(have)){
    const p=P(s);if(!h.mn&&h.n>(u[s]||0)&&p[5]!=='1')add(s,'have',p[0],+p[1],+p[2],h.lv||1);
   }
   if(!NOCAT)for(const k of Object.keys(ST)){
    if(!canCatch(k))continue;
    const st=ST[k],m=CMXS[st],lv=cLv(st);
    add(ckey(k,m,lv),'catch',k,0,m,lv||1+10*st);
   }
   return Z;
  };
  // one fodder round: DNA the fodder with a partner, and the result has to digivolve back into the same Digimon.
  // The partner is a fresh one (a catch or a spare Digimon of yours), a twin (a second copy of the fodder built the same way: same DP, same stats),
  // or a copy of an earlier round. Twins and copies have to be built again, so they cost more catches.
  const NM5r=['HP','MP','Attack','Defense','Speed'];
  const fstat=(pl,sc,si)=>{const sl=slotsOf(pl,sc.M)[si];const f=sl&&(sc.M[sl.fpk]||sc.M[sl.fp]);return f?{st:f.st.map(Math.round),L:f.L,dp:+P(sl.fp)[1],fin:sc.st.map(Math.round),xp:sc.xp,q:sc.q,ml:sc.ml,owned:ownedFor(pl)?.count,vl:sc.vl||0,lost:sc.lost||0}:null};
  const cntEvo=pl=>{let n=0;pl.order.forEach(s=>{if(pl.how[s].t==='evo')n+=pl.need[s]||1});return n};
  const roundTry=(S,si,part,val)=>{const pl=S.pl,sl=slotsOf(pl,S.sc.M)[si];if(!sl)return null;const fy=sl.fp,Py=P(fy),ky=Py[0],dy=+Py[1],my=+Py[2];if(Py[5]==='1')return null;
   let kz,dz,mz,zn0;if(part.z){const z=part.z;kz=z.k;dz=z.d;mz=z.m}else{const pid=part.id===-1?fy:S.vers[part.id];if(!pid)return null;const q=P(pid);if(q[5]==='1')return null;kz=q[0];dz=+q[1];mz=+q[2];zn0=pid}
   let best=null;
   for(const ord of [0,1]){const a=ord?kz:ky,b=ord?ky:kz,r0=RT[a]&&RT[a][b];if(!r0)continue;const nd=Math.min(CAP,Math.max(dy,dz)+1),nm=Math.min(ML,Math.max(my,mz)+Math.floor(Math.min(my,mz)/5));for(const r of new Set([swK(r0,nd),r0])){
    // the result can stop at any stage on its way up (Digimon don't digivolve on their own), as long as that one still makes the same result with the main line
    const ends=[];{const walk=(c,path)=>{if(ST[c]>=1&&(S.C?S.C.has(c):c===ky))ends.push({c,path});if(ST[c]==null||ST[c]>=3||nm<EVL[ST[c]])return;for(const e of openF(c,nd))walk(e.k,path.concat(e))};walk(r,[])}
    for(const {c,path} of ends){
    const H={...pl.how},F0=new Set(S.F);let zn;
    if(part.z){const z=part.z;zn=z.root;H[zn]=H[zn]||{t:z.t};if(z.t==='catch')F0.add(zn);z.ch.forEach(k=>{const id=k+'|0|0|0|0|0|#z'+(++FCN);H[id]={t:'evo',from:zn};zn=id;F0.add(id)})}else zn=zn0;
    const dn=r+'|0|0|0|0|0|#d'+(++FCN);H[dn]={t:'dna',a:ord?zn:fy,b:ord?fy:zn};F0.add(dn);let top=dn;path.forEach(e=>{const id=e.k+'|0|0|0|0|0|#e'+(++FCN);H[id]={t:'evo',from:top};top=id;F0.add(id)});
    H[sl.x]={...H[sl.x],[sl.fs]:top};
    const rv=resim(H,pl.goal,F0);if(!rv)continue;let sc;try{sc=score(rv.pl)}catch(e){continue}{const ns=slotsOf(rv.pl,sc.M)[si];if(!ns||ns.side!==sl.side)continue}
   if(!safeFodder(S,{pl:rv.pl,sc}))continue;
   const v=val(sc);if(best&&(v<best.v||v===best.v&&workOrder({pl:rv.pl,sc,v},best)>=0))continue;
    const vers=S.vers.map(x=>rv.MAP[x]||x).concat([rv.MAP[top]||top]),fs2=fstat(rv.pl,sc,si);
    const lab=part.z?(part.z.t==='catch'?`${/^[AEIOU]/i.test(DISP(P(part.z.root)[0]))?'an':'a'} ${DISP(P(part.z.root)[0])} you catch`:`your ${DISP(P(part.z.root)[0])}`):(part.id===-1||part.id===S.vers.length-1?'a twin (same build)':(part.id===0?'a copy of the start':`a copy of round ${part.id}`));
    best={pl:rv.pl,F:rv.F,sc,v,vers,C:S.C,Y:DISP(c),n:S.n+1,kind:part.z?'f':'t',hist:S.hist.concat([{lab,...fs2,acq:rv.pl.acq,evo:cntEvo(rv.pl),dna:rv.pl.dna,kp:ST[c]<3&&+P(rv.MAP[top]||top)[2]>=EVL[ST[c]]&&(DEK[c]||[]).some(e=>nd>=e.lo&&nd<=e.hi)?DISP(c):''}])}}}}
   return best};
  // try whole plans of 1 to FMAX rounds (a small beam search), so a twin build that only pays off after a few rounds is still found
  const roundPlan=function*(S0,si,val,FMAX,cap,keepAll){
   const all=[S0],partners=zList(S0.pl);
   let beam=[S0];
   for(let d=1;d<=FMAX;d++){
    const nx=[];
    for(const S of beam){
     if(SAFEHIT||performance.now()-IDLE>SAFE){limits.partial=true;break}
     const used=usedOf(S.pl);
     const available=z=>z.t==='catch'||have[z.root].n>(used[z.root]||0);
     const first=S.shortlist||[];
     const pool=partners.filter(z=>available(z)&&!first.includes(z));
     // Retain winners and rotate through alternatives as the fodder species and DP change.
     const opts=d===1?pool:first.filter(available).concat(pool.slice((d-2)*8,(d-1)*8));
     const hits=[];
     const attempt=part=>{
      const r=roundTry(S,si,part,val);
      if(!r||r.pl.acq-S0.pl.acq>cap)return;
      hits.push({r,z:part.z});nx.push(r);
     };
     for(const z of opts){if(performance.now()>SLICE_END)yield 0;attempt({z})}
     for(let id=0;id<S.vers.length;id++){if(performance.now()>SLICE_END)yield 0;attempt({id})}
     const short=hits.filter(x=>x.z).sort((a,b)=>b.r.v-a.r.v||workOrder(a.r,b.r)).slice(0,6).map(x=>x.z);
     for(const x of hits)x.r.shortlist=short;
    }
    if(!nx.length)break;
    nx.sort((a,b)=>b.v-a.v||workOrder(a,b));
    const keep=nx.slice(0,4);
    for(const kind of ['t','f']){
     const x=nx.find(x=>x.kind===kind);if(x&&!keep.includes(x))keep.push(x);
    }
    beam=keep;
    all.push(chooseBuild(nx,val),nx[0]);
   }
   if(keepAll)for(const S of new Set(all))if(S!==S0)keepAll(S);return chooseBuild(all,val);
  };
  // building a fodder Digimon Y from the same Digimon gives the same result, and the other starting routes often need the same builds:
  // keep each finished build for this search instead of working it out again (only builds that weren't cut short by the overall budget)
const FRC=new Map(),attempted=new Map();
// Set for the last pass only: give the partner builds that failed a wider search and more work.
let WIDER=false;
// Work units are deterministic. Remember unfinished attempts separately from
// completed searches. Only retry the same ordered inputs with more work.
const donorBudget=Math.min(1400,700+Math.floor(complexity/2));
  const fodRun=function*(Y,sd,gx){const k=GUARD+'/'+(GUARD?gx:'')+Y+'#'+sd.map(x=>x[0]+':'+x[1]).join(',')+'#'+CMXS+'#'+CLX+'#'+nb+'#'+(NOCAT?1:0);if(FRC.has(k)){limits.donorHits++;return FRC.get(k)}
const allowance=WIDER?3*donorBudget:Math.min(donorBudget,Math.floor(HARD-VNOW()));
if((attempted.get(k)||0)>=allowance){limits.donorSkipped++;return {goal:null}}
const d=VNOW()+allowance,oldWeight=WGT;let R2;
limits.donorCalls++;
try{if(NOCAT)WGT=WIDER?1:5;
R2=yield* run(sd.concat(NOCAT?[]:mkCatch(CUk?2:1,CMXS,CLX)),{tgt:Y,par:1,gx,mu:0,sk:0,n0:0,nomain:1,pen:{...PENS[1],g:gcost},dl:d});
}finally{WGT=oldWeight}
if(!R2.goal&&(TO||VNOW()>=d)){
limits.donorCuts++;limits.partial=true;attempted.set(k,allowance);
}
else FRC.set(k,R2);
TO=false;return R2};
  const MIDS=[];// complete routes found on the way, after 1, 2, 3... fodder rounds
  const fodderPlan=function*(B,val,FMAX){restS2(B.st);let cur={pl:B.pl,F:new Set(),sc:B.sc,st:B.st};const info=[],pre=[];
   // A donor search has a separate 700-unit limit. Give each slot a share
   // of the work budget even if the preceding slot exhausted its allowance.
   for(let si=0;si<2;si++){const sl=slotsOf(cur.pl,cur.sc.M)[si];if(!sl)break;const kt=P(sl.tr)[0],kx=P(sl.x)[0],nd0=+P(sl.x)[1],kf0=P(sl.fp)[0];
    // the highest stage of moves the Digimon it makes can learn before it's used in the next DNA
    const gx=si?ST[P(slotsOf(cur.pl,cur.sc.M)[0].tr)[0]]:reachSt(kx,nd0,ML);
    if(SAFEHIT||performance.now()-IDLE>SAFE){limits.partial=true;break}
// Reserve work for each donor slot, including options built from catches.
HARD=Math.max(HARD,VNOW()+Math.min(9000,Math.max(6*donorBudget,1400+10*complexity))*(WIDER?1.5:1));
    const C=[];dnaK.forEach(Y=>{const r=sl.side==='a'?(RT[kt]&&RT[kt][Y]):(RT[Y]&&RT[Y][kt]);if(r&&(r===kx||swK(r,nd0)===kx))C.push(Y)});
    const fdK=new Set();Object.keys(have).forEach(s=>{if(!have[s].fd)return;let k=P(s)[0];const d=+P(s)[1],m=+P(s)[2];let g=0;while(g++<4&&ST[k]<3&&m>=EVL[ST[k]]){const e=(DEK[k]||[]).find(e=>d>=e.lo&&d<=e.hi);if(!e)break;k=e.k;fdK.add(k)}fdK.add(k)});
    // fodder kinds to try: any you marked Fodder, then up to 8 with the best growth for the stats you picked
    // (many kinds share the same grades, and one built from your own spare Digimon can beat one built from catches, so 3 was too few)
    const pick=[...new Set([...C.filter(Y=>fdK.has(Y)),...C.filter(Y=>Y!==kf0).sort((a,b)=>gcost(a)-gcost(b)).slice(0,8)])].slice(0,10);
    let bestS={...cur,v:val(cur.sc),Y:kf0,n:0};const CANDS=[bestS];const h0=S=>({...S,C:new Set(S.Cr||C),vers:[slotsOf(S.pl,S.sc.M)[si].fp],hist:[{lab:'start',...fstat(S.pl,S.sc,si),acq:S.pl.acq,evo:cntEvo(S.pl),dna:S.pl.dna}]});
    for(const Y of pick){if(SAFEHIT||VNOW()>HARD-200){limits.slotCuts++;limits.partial=true;break}const u=usedOf(cur.pl);
     const sd=Object.keys(have).filter(s=>!have[s].mn&&have[s].n>(u[s]||0)).map(s=>[s,have[s].fd?0:200,{t:'have'}]);
     for(const gd of guards){if(gd&&!STRICT){if(!LOSS)break;HARD+=donorBudget}LOSS=null;GUARD=gd;const R2=yield* fodRun(Y,sd,gx);if(!R2.goal)continue;
     const H={...cur.pl.how},F0=new Set(cur.F),ren={};const rn=id=>{const h=R2.how[id];if(h.t==='have'||h.t==='catch'){H[id]=H[id]||{t:h.t};if(!cur.pl.how[id])F0.add(id);return id}if(ren[id])return ren[id];const nid=id+'|#f'+(++FCN);ren[id]=nid;const o={t:h.t,dp:h.dp};if(h.t==='evo')o.from=rn(h.from);else{o.a=rn(h.a);o.b=rn(h.b)}H[nid]=o;F0.add(nid);return nid};
     const yg=rn(R2.goal);H[sl.x]={...H[sl.x],[sl.fs]:yg};const rv=resim(H,cur.pl.goal,F0);if(!rv)continue;let sc;try{sc=score(rv.pl)}catch(e){continue}{const ns=slotsOf(rv.pl,sc.M)[si];if(!ns||ns.side!==sl.side)continue}const v=val(sc);CANDS.push({pl:rv.pl,F:rv.F,sc,v,Y,n:0});if(v>bestS.v)bestS={pl:rv.pl,F:rv.F,sc,v,Y,n:0};break}}
    // the DNA can also make a later stage of the same line (Ultimate + Ultimate gives Greymon instead of Agumon), as long as it still grows into the same Digimon: score those too
    {const up={};Object.keys(cur.pl.how).forEach(x=>{const h=cur.pl.how[x];if(h&&h.t==='evo')up[h.from]=x});const chain=[sl.x];let g=0;while(up[chain[chain.length-1]]&&g++<4)chain.push(up[chain[chain.length-1]]);
     for(let j=1;j<chain.length;j++){if(SAFEHIT||VNOW()>HARD-200){limits.slotCuts++;limits.partial=true;break}const r=P(chain[j])[0],Cr=[];dnaK.forEach(Y=>{const q=sl.side==='a'?(RT[kt]&&RT[kt][Y]):(RT[Y]&&RT[Y][kt]);if(q&&(q===r||swK(q,nd0)===r))Cr.push(Y)});if(!Cr.length)continue;
      const pk=[...new Set([...Cr.filter(Y=>fdK.has(Y)),...Cr.slice().sort((a,b)=>gcost(a)-gcost(b)).slice(0,6)])].slice(0,8);
      for(const Y of pk){if(SAFEHIT||VNOW()>HARD-200){limits.slotCuts++;limits.partial=true;break}const u=usedOf(cur.pl);const sd=Object.keys(have).filter(s=>!have[s].mn&&have[s].n>(u[s]||0)).map(s=>[s,have[s].fd?0:200,{t:'have'}]);
       for(const gd of guards){if(gd&&!STRICT){if(!LOSS)break;HARD+=donorBudget}LOSS=null;GUARD=gd;const R2=yield* fodRun(Y,sd,gx);if(!R2.goal)continue;
       const H={...cur.pl.how},F0=new Set(cur.F),ren={};const rn=id=>{const h=R2.how[id];if(h.t==='have'||h.t==='catch'){H[id]=H[id]||{t:h.t};if(!cur.pl.how[id])F0.add(id);return id}if(ren[id])return ren[id];const nid=id+'|#f'+(++FCN);ren[id]=nid;const o={t:h.t,dp:h.dp};if(h.t==='evo')o.from=rn(h.from);else{o.a=rn(h.a);o.b=rn(h.b)}H[nid]=o;F0.add(nid);return nid};
       const yg=rn(R2.goal);H[chain[j]]=sl.side==='a'?{t:'dna',a:sl.tr,b:yg}:{t:'dna',a:yg,b:sl.tr};const rv=resim(H,cur.pl.goal,F0);if(!rv)continue;let sc;try{sc=score(rv.pl)}catch(e){continue}
       {const ns=slotsOf(rv.pl,sc.M)[si];if(!ns||ns.side!==sl.side)continue}const v=val(sc);CANDS.push({pl:rv.pl,F:rv.F,sc,v,Y,n:0,Cr});if(v>bestS.v)bestS={pl:rv.pl,F:rv.F,sc,v,Y,n:0,Cr};break}}}}
    // keep the moves: when the main side has to stay un-digivolved here and so loses Ultimate/Mega moves, also try it digivolved first,
    // with a partner that still makes the same Digimon (Megidramon + MetalGreymon instead of Megadramon + WarGreymon)
    {const mt=sl.tr,Q=P(mt),k0=Q[0],s0=ST[k0],e=vlOf(mt)&&s0<3&&Q[5]!=='1'&&+Q[2]>=EVL[s0]?(DEK[k0]||[]).find(e=>+Q[1]>=e.lo&&+Q[1]<=e.hi):null;
     if(e){const k2=e.k,Cv=[];dnaK.forEach(Y=>{const q=sl.side==='a'?(RT[k2]&&RT[k2][Y]):(RT[Y]&&RT[Y][k2]);if(q&&(q===kx||swK(q,nd0)===kx))Cv.push(Y)});
      const pk=[...new Set([...Cv.filter(Y=>fdK.has(Y)),...Cv.slice().sort((a,b)=>gcost(a)-gcost(b)).slice(0,6)])].slice(0,8);
      for(const Y of pk){if(SAFEHIT||VNOW()>HARD-200){limits.slotCuts++;limits.partial=true;break}const u=usedOf(cur.pl);const sd=Object.keys(have).filter(s=>!have[s].mn&&have[s].n>(u[s]||0)).map(s=>[s,have[s].fd?0:200,{t:'have'}]);
       for(const gd of guards){if(gd&&!STRICT){if(!LOSS)break;HARD+=donorBudget}LOSS=null;GUARD=gd;const R2=yield* fodRun(Y,sd,gx);if(!R2.goal)continue;
       const H={...cur.pl.how},F0=new Set(cur.F),ren={};const rn=id=>{const h=R2.how[id];if(h.t==='have'||h.t==='catch'){H[id]=H[id]||{t:h.t};if(!cur.pl.how[id])F0.add(id);return id}if(ren[id])return ren[id];const nid=id+'|#f'+(++FCN);ren[id]=nid;const o={t:h.t,dp:h.dp};if(h.t==='evo')o.from=rn(h.from);else{o.a=rn(h.a);o.b=rn(h.b)}H[nid]=o;F0.add(nid);return nid};
       const yg=rn(R2.goal),ev=k2+'|#v'+(++FCN);H[ev]={t:'evo',from:mt};H[sl.x]=sl.side==='a'?{t:'dna',a:ev,b:yg}:{t:'dna',a:yg,b:ev};const rv=resim(H,cur.pl.goal,F0);if(!rv)continue;let sc;try{sc=score(rv.pl)}catch(e){continue}
       {const ns=slotsOf(rv.pl,sc.M)[si];if(!ns||ns.side!==sl.side)continue}const v=val(sc);CANDS.push({pl:rv.pl,F:rv.F,sc,v,Y,n:0,Cr:Cv});if(v>bestS.v)bestS={pl:rv.pl,F:rv.F,sc,v,Y,n:0,Cr:Cv};break}}}}
    // fodder rounds: stop when a round adds little (Auto) or at the number picked. They run on the 4 best fodder builds, not only the best one,
    // because a build that starts a little weaker can take fodder rounds better and end stronger
    const eligible=CANDS.filter(c=>safeFodder(cur,c)).sort((a,b)=>b.v-a.v||workOrder(a,b));
    if(!eligible.length)continue;
    const choices=[...eligible];
    for(const c of eligible.slice(0,4)){
     if(SAFEHIT||LEFT()<5000){limits.partial=true;break}
     if(performance.now()>SLICE_END)yield 0;
     const r=yield* roundPlan(h0(c),si,val,FMAX,CAPN,S=>MIDS.push({pl:S.pl,F:S.F,sc:S.sc,st:B.st,CL:CLM,info:info.concat([{si,Y:S.Y,n:S.n,kt,kx,hist:S.hist||[]}])}));
     if(r.n)choices.push({...r,starter:c});
    }
    bestS=chooseBuild(choices,val);
    const starter=bestS.starter||bestS;
    pre[si]={pl:starter.pl,sc:starter.sc,Y:starter.Y,C:starter.Cr||C};
    if(bestS.pl!==cur.pl&&bestS.v>val(cur.sc)){const ns=slotsOf(bestS.pl,bestS.sc.M)[si];info.push({si,Y:bestS.Y,n:bestS.n,kt,kx:ns?P(ns.x)[0]:kx,hist:bestS.hist||[]});cur={pl:bestS.pl,F:bestS.F,sc:bestS.sc,st:B.st}}}
   GUARD=STRICT;if(!info.length)return null;return {pl:cur.pl,F:cur.F,sc:cur.sc,st:B.st,info,pre}};
  const showMax=(m,w)=>PSC(m)>PSC(w)+1e-9&&(m.vl||0)<=(w.vl||0);
  const FDV=FDS.value||'a',FMAX=FDV==='a'?5:Math.max(0,+FDV||0),CAPN=40;
  // ---- the same plan with catches at other levels: rebuild every catch at that level and work the route out again ----
  const nkOf=CL=>{const cm=cmxOf(CL);return (G,x)=>{const h=G[x];if(!h||h.t!=='catch')return x;const k=P(x)[0],st=ST[k];if(st==null||st>3)return x;return ckey(k,cm[st],st<3?CL[st]:(CL[3]>31?CL[3]:0))}};
  const withCLg=function*(CL,f){const s0=[CLX,CMXS];CLX=CL;CMXS=cmxOf(CL);try{return yield* f()}finally{CLX=s0[0];CMXS=s0[1]}};
  const withCL=(CL,f)=>{const s0=[CLX,CMXS];CLX=CL;CMXS=cmxOf(CL);try{return f()}finally{CLX=s0[0];CMXS=s0[1]}};
  const reband=(S,CL)=>withCL(CL,()=>{const G=S.pl.how,nk=nkOf(CL),H={};Object.keys(G).forEach(x=>{const h=G[x],o={...h};if(h.t==='evo')o.from=nk(G,h.from);if(h.t==='dna'){o.a=nk(G,h.a);o.b=nk(G,h.b)}H[nk(G,x)]=o});
   const rv=resim(H,nk(G,S.pl.goal),new Set([...(S.F||[])].map(x=>nk(G,x))));if(!rv)return null;let sc;try{sc=score(rv.pl)}catch(e){return null}return {pl:rv.pl,F:rv.F,sc,v:val(sc),st:S.st,info:S.info}});
  // copy a fodder build (a part of another route) into this route, with its catches at the level picked
  const graft=(H,G,r,CL,F0)=>{const nk=nkOf(CL),ren={};const cp=id=>{const h=G[id];if(!h)return id;if(h.t==='have'){H[id]=H[id]||{t:'have'};return id}if(h.t==='catch'){const y=nk(G,id);H[y]={t:'catch'};F0.add(y);return y}if(ren[id])return ren[id];const nid=id.split('|#')[0]+'|#g'+(++FCN);ren[id]=nid;const o={t:h.t,dp:h.dp};if(h.t==='evo')o.from=cp(h.from);else{o.a=cp(h.a);o.b=cp(h.b)}H[nid]=o;F0.add(nid);return nid};return cp(r)};
  // the fodder plan again with catches up to another level: the same fodder Digimon, then fodder rounds with catches at that level
  const bandPlan=(B,top,CL,rounds)=>withCLg(CL,function*(){const b0=reband({pl:B.pl,F:new Set(),st:B.st},CL);if(!b0||!safeFodder(B,b0))return null;let cur={pl:b0.pl,F:b0.F,sc:b0.sc,st:B.st};const info=[];
   for(let si=0;si<top.pre.length;si++){const pr=top.pre[si];if(!pr)continue;const sl=slotsOf(cur.pl,cur.sc.M)[si];if(!sl)break;const tsl=slotsOf(pr.pl,pr.sc.M)[si];if(!tsl)continue;
    const H={...cur.pl.how},F0=new Set(cur.F),root=graft(H,pr.pl.how,tsl.fp,CL,F0),rx=P(tsl.x)[0];
    if(P(sl.x)[0]===rx)H[sl.x]={...H[sl.x],[sl.fs]:root};else{// the fodder plan makes a later stage of the line here (e.g. Greymon instead of Agumon)
     const up={};Object.keys(cur.pl.how).forEach(x=>{const h=cur.pl.how[x];if(h&&h.t==='evo')up[h.from]=x});let y=sl.x,g=0;while(y&&P(y)[0]!==rx&&g++<4)y=up[y];if(!y||P(y)[0]!==rx)continue;H[y]=sl.side==='a'?{t:'dna',a:sl.tr,b:root}:{t:'dna',a:root,b:sl.tr}}
    const rv=resim(H,cur.pl.goal,F0);if(!rv)continue;let sc;try{sc=score(rv.pl)}catch(e){continue}
    {const ns=slotsOf(rv.pl,sc.M)[si];if(!ns||ns.side!==sl.side)continue}
    if(!safeFodder(cur,{pl:rv.pl,sc}))continue;
    let S={pl:rv.pl,F:rv.F,sc,v:val(sc),Y:pr.Y,n:0,C:new Set(pr.C)};S={...S,vers:[slotsOf(S.pl,S.sc.M)[si].fp],hist:[{lab:'start',...fstat(S.pl,S.sc,si),acq:S.pl.acq,evo:cntEvo(S.pl),dna:S.pl.dna}]};
    if(rounds&&FMAX>0){const r=yield* roundPlan(S,si,val,FMAX,CAPN);if(r)S=r}
    if(S.v>val(cur.sc)){info.push({si,Y:S.Y,n:S.n,kt:P(sl.tr)[0],kx:P(sl.x)[0],hist:S.hist||[]});cur={pl:S.pl,F:S.F,sc:S.sc,st:B.st}}}
   return info.length?{pl:cur.pl,F:cur.F,sc:cur.sc,v:val(cur.sc),st:B.st,info,CL}:null});
  // the fewest-steps route (or the best one) with its catches at the levels picked: often better at no extra cost
  if(!BNEW||best){const src=best?{pl:best.pl,F:new Set(),st:best.st}:{pl:PLB,F:new Set(),st:base};restS2(src.st);try{const rb=reband(src,CLM);if(rb&&rb.v>(best?best.v:fv)+0.002)best={pl:rb.pl,st:src.st,sc:rb.sc,v:rb.v}}catch(e){}restS2(base)}
  // the lowest catch level at each stage that gives (almost) the same result: a lower level that loses under 1% is fine
  const minsOf=x=>{const mins=[];for(let st=0;st<4;st++){const has=x.pl.order.some(s=>x.pl.how[s].t==='catch'&&ST[P(s)[0]]===st);if(!has){mins.push(null);continue}
        let m=x.CL[st];for(const lv of stepsOf(st,x.CL[st])){if(lv>=x.CL[st])break;const CL=x.CL.slice();CL[st]=lv;const r=reband(x,CL);if(r&&r.v>=x.v-0.01){m=lv;break}}mins.push(m)}return mins};
  const WIDE_LIMIT=12000;let wide=null;
  let FPLAN=null,CH=[],B0=best?{pl:best.pl,st:best.st,sc:best.sc}:{pl:PLB,st:base,sc:fs};
  restS2(B0.st);
  const protectedBase=ownedFor(B0.pl),baseLoss=B0.sc.vl||0;
  const withinBase=x=>{
   const o=ownedFor(x.pl);
   return o&&protectedBase&&(x.sc.vl||0)<=baseLoss&&[...o.locked].every(id=>protectedBase.locked.has(id));
  };restS2(base);
  // other starting routes for the fodder: once its fodder is planned a weaker route can end stronger than the top one
  // (e.g. one that uses one of yours, or doesn't). Tried: the 2 runners-up and the fewest-steps route.
  const bsig=best&&best.sig,ALTS=[];
  if(best&&!SMPICK){cands.map(c=>({...c,v:val(c.sc)})).filter(c=>c.sig!==bsig&&okR(c)&&c.v>=best.v-0.03).sort((a,b)=>b.v-a.v).slice(0,2).forEach(ru=>ALTS.push({pl:ru.pl,st:ru.st,sc:ru.sc,v:ru.v}));
   if(baseSig!==bsig)ALTS.push({pl:PLB,st:base,sc:fs,v:fv,few:1})}
  // only routes within 0.03 of the best are worth a fodder plan (0.08 found nothing better on the test setups and was ~30% slower)
  // when the fewest-steps route is the top pick, the next-best other routes are tried too (a new Digimon line can make that route a short one that's a poor base for fodder)
  if(!best&&!SMPICK)cands.map(c=>({...c,v:val(c.sc)})).filter(c=>c.v>=fv-0.03).sort((a,b)=>b.v-a.v).slice(0,3).forEach(c=>ALTS.push({pl:c.pl,st:c.st,sc:c.sc,v:c.v}));
  if(FDV!=='0'&&!SAFEHIT){HARD=Math.max(HARD,VNOW()+4000);PHASE='extra';reportPhase('Your Fewest steps route is ready below. Looking for stronger ones, usually up to a minute…');
   try{let top=yield* fodderPlan(B0,val,FMAX);restS2(B0.st);
    for(const A of ALTS){if(SAFEHIT||VNOW()>HARD-1000||LEFT()<3000)break;HARD=Math.max(HARD,VNOW()+3000);const A0={pl:A.pl,st:A.st,sc:A.sc};let ta=null;try{ta=yield* fodderPlan(A0,val,FMAX)}catch(e){}
     const vA=ta?val(ta.sc):A.v,vB=top?val(top.sc):val(B0.sc);if(ta&&withinBase(ta)&&withinBase(A0)&&vA>vB+0.002){B0=A0;top=ta;best=A.few?null:{pl:A.pl,st:A.st,sc:A.sc,v:A.v}}restS2(B0.st)}
    const v0=val(B0.sc);let worth=null,pts=[];
    if(top){pts=[{...top,v:val(top.sc),CL:CLM}];
     // plans with Rookie catches at lower levels, and the same plans without fodder rounds (fewer catches)
     const RB=stepsOf(0,CLM[0]);for(const b of RB){const CL=[b,CLM[1],CLM[2],CLM[3]];for(const rd of [true,false]){if(b===CLM[0]&&rd)continue;if(performance.now()>SLICE_END)yield 0;try{const r=yield* bandPlan(B0,top,CL,rd);if(r)pts.push(r)}catch(e){}}}
     const ok=pts.filter(x=>x.v>v0+0.004);
     // Worth it: the best stats for the training they need; near-equal ones (within 1%): less training, then fewer catches, then a lower catch level
     if(ok.length){const vT=Math.max(...ok.map(x=>x.v));worth=ok.filter(x=>x.v>=vT-0.01).sort((a,b)=>workOrder(a,b)||(a.CL[0]-b.CL[0]))[0]}}
   // Training cost alone cannot disqualify a stronger Max stats option.
    let mx=null;if(!SAFEHIT&&performance.now()-IDLE<=SAFE){limits.maxPasses++;HARD=Math.max(HARD,VNOW()+3000);try{const tr=yield* fodderPlan(B0,valR,FMAX);restS2(B0.st);if(tr)mx={...tr,v:val(tr.sc),CL:CLM}}catch(e){}}
    const W=worth||{pl:B0.pl,st:B0.st,F:null,sc:B0.sc,info:null,CL:CLM,v:v0};
   if(mx&&!showMax(mx.sc,W.sc))mx=null;
    if(worth||mx){FPLAN={base:B0.sc,pts};CH.push({x:W,n:'Worth it'});if(mx)CH.push({x:mx,n:'Max stats'});
     // the lowest catch level at each stage that still gives (almost) the same result
     CH.forEach(c=>c.mins=minsOf(c.x))}
    // Some partner builds ran out of work. If this search was cheap so far, look again for those only.
    if(limits.donorCuts&&(MAINON||!progression)&&!SAFEHIT&&VNOW()-T0<WIDE_LIMIT){
      reportPhase('Your Fewest steps route is ready below. Taking a second look at partners for a stronger one…');WIDER=true;
      try{
        const start=mx||W,tr=yield* fodderPlan({pl:B0.pl,st:B0.st,sc:B0.sc},valR,FMAX);restS2(B0.st);
        if(tr&&PSC(tr.sc)>PSC(start.sc)+.002){wide={pl:tr.pl,st:tr.st,F:tr.F,sc:tr.sc,info:tr.info,CL:CLM};FPLAN=FPLAN||{base:B0.sc,pts}}
      }finally{WIDER=false}
    }
   }catch(e){if(window.console)console.warn(e)}restS2(base);TO=false}
  // Keep the progress panel active during the final training checks.
  // Active plan explanations are rendered with the route tabs below.
  const fmt=v=>Math.round(v).toLocaleString('en-US'),xpS=v=>{const a=Math.abs(v);return a>=1e6?(Math.round(a/1e5)/10)+'M':a>=1000?Math.round(a/1000)+'k':String(Math.round(a))},NMS=['HP','MP','Attack','Defense','Speed'],SH=['HP','MP','Atk','Def','Spd'],SI=PIX.length&&PIX.length<5?PIX:[0,1,2,3,4];
  let FS=null;try{FS=SS.sum(fs.c,fs.q)}catch(e){}
  // the choices shown under Best stats: Worth it and Max stats fodder plans, or the one Best stats route
  const PLANS=CH.length?CH.map(c=>({pl:c.x.pl,st:c.x.st,F:c.x.F,sc:c.x.sc,info:c.x.info,CL:c.x.CL,mins:c.mins,n:c.n})):best?[{pl:best.pl,st:best.st,F:null,sc:best.sc,n:'Best',CL:CLM,mins:(()=>{try{restS2(best.st);const m=minsOf({pl:best.pl,sc:best.sc,st:best.st,F:new Set(),v:val(best.sc),CL:CLM});restS2(base);return m}catch(e){restS2(base);return null}})()}]:[];
  completed=PLANS;
  // your own Digimon over a catch that ends the same: swap a catch for a spare Digimon of yours of the same kind (resim picks the best one you have)
  // and keep it only when the final stats aren't lower and it needs no more training; the route itself doesn't change
  PLANS.forEach(p=>{try{restS2(p.st);let cur={pl:p.pl,F:p.F,sc:p.sc};
   for(const c of Object.keys(cur.pl.how)){if(VNOW()>HARD+3000)break;if(!cur.pl.how[c]||cur.pl.how[c].t!=='catch')continue;const k=P(c)[0];if(!Object.keys(have).some(y=>P(y)[0]===k&&!have[y].mn))continue;
    const H={...cur.pl.how};H[c]={t:'have'};const rv=resim(H,cur.pl.goal,cur.F||new Set());if(!rv||overOf(rv.pl).length||rv.pl.acq>=cur.pl.acq)continue;let sc;try{sc=score(rv.pl)}catch(e){continue}
    if(!safeFodder(cur,{pl:rv.pl,sc})||PSC(sc)<PSC(cur.sc)-1e-9||sc.xs>cur.sc.xs+1||sc.ml<cur.sc.ml)continue;cur={pl:rv.pl,F:cur.F?rv.F:cur.F,sc}}
   p.pl=cur.pl;p.F=cur.F;p.sc=cur.sc;p.st=snapS2()}catch(e){}});restS2(base);
  // shown first: Worth it
  // Compare actual parent stops. Replay the entire chain so later evolutions,
  // inherited moves, level requirements and Main rules can veto a cheaper stop.
  function* tuneTraining(seed,refine=false){
    let cur=seed;
    const scanned=new Set();
    const enough=()=>{if(limits.training>0&&!SAFEHIT&&performance.now()-IDLE<=SAFE)return true;limits.trainingCuts++;limits.partial=true;return false};
    const rank=seed.n==='Max stats'?valR:val;
    if(seed.pl.order.some(x=>P(x)[5]==='1'))return seed;
    const slots=[];
    const collect=(s,path)=>{
      const h=seed.pl.how[s];
      if(h.t==='evo')return collect(h.from,path.concat('from'));
      if(h.t!=='dna')return;
      for(const side of ['a','b']){
        const x=h[side];
        if(seed.pl.need[x]!==1)continue;
        slots.push([path,side]);collect(x,path.concat(side));
      }
    };
    collect(seed.pl.goal,[]);
    if(!refine){limits.training+=Math.min(8000,320+slots.length*(45+SEL.length*2)+Math.ceil(complexity/2))}
    for(const [path,side] of slots){
      if(!enough())break;
      const {pl,sc,F}=cur,H=pl.how;
      const parent=path.reduce((x,key)=>H[x]?.[key],pl.goal),h=H[parent];
      if(!h||h.t!=='dna')continue;
      const x=h[side],other=h[side==='a'?'b':'a'];
      if(pl.need[x]!==1)continue;
      const limit=s=>trained(+P(s)[2],startEL(s,H)),level=s=>pl.tcap?.[s]??limit(s);
      const peer=level(other),now=level(x);
      let pick=cur;
      for(let y=x;y;y=H[y].t==='evo'?H[y].from:null){
        if(pl.need[y]!==1)break;
        const k=P(y)[0],floor=Math.max(startEL(y,H),1+10*ST[k]),max=limit(y);
        const points=new Set([max,now,peer,peer-1,peer+1,growthEnd(k),floor,
          11,12,21,22,31,32,41,need0-Math.floor(peer/5),5*(need0-peer)]);
        for(let n=5;n<=max;n+=5)points.add(n);
        if(k==='armageddemon')for(let n=42;n<=51;n++)points.add(n);
 // Fill gaps between growth and inheritance thresholds for short intervals.
 if(refine){
   if(max-floor>16)continue;
   const coarse=new Set(points);points.clear();
   for(let n=floor;n<=max;n++)if(!coarse.has(n))points.add(n);
 }
        const graph=y===x?H:{...H,[parent]:{...h,[side]:y}};
        for(const lv of points){
          if(lv<floor||lv>max||(y===x&&lv===now))continue;
          if(!enough())break;
          limits.training--;
          if(performance.now()>SLICE_END)yield 0;
          const stops={...pl.tcap,[y]:lv};
          const trial=resim(graph,pl.goal,F||new Set(),stops);
          if(!trial||trial.pl.acq!==pl.acq||trial.pl.dna!==pl.dna)continue;
          const s=score(trial.pl);
          if(s.vl>sc.vl||s.e>sc.e||s.ml<need0||s.q<sc.q)continue;
          if(PSC(s)<PSC(sc)-1e-10)continue;
          const delta=rank(s)-rank(pick.sc);
          if(delta>1e-10||(Math.abs(delta)<=1e-10&&(s.xp<pick.sc.xp||s.xp===pick.sc.xp&&s.evo<pick.sc.evo)))
            pick={...cur,pl:trial.pl,sc:s,F:F?trial.F:null,mins:null};
        }
      }
      // Joint stops can preserve the child Max EL or change which parent passes Quality.
      const pairKey=path.join('.');
      if(!scanned.has(pairKey)&&pl.need[other]===1){
        scanned.add(pairKey);
        const choices=(s,all=false)=>{
          const max=limit(s),lo=Math.max(startEL(s,H),1+ST[P(s)[0]]*10);
          return [...new Set([max,lo,growthEnd(P(s)[0]),Math.floor(level(s)/5)*5,
            Math.min(now,peer),Math.min(now,peer)-1,...(all&&max-lo<=6?Array.from({length:max-lo+1},(_,i)=>lo+i):[])])].filter(l=>l>=lo&&l<=max&&l!==level(s));
        };
        const coarseA=choices(x),coarseB=choices(other);
        for(const ax of choices(x,refine))for(const by of choices(other,refine)){
          if(refine&&coarseA.includes(ax)&&coarseB.includes(by))continue;
          if(!enough())break;
          if(performance.now()>SLICE_END)yield 0;
          limits.training--;
          const trial=resim(H,pl.goal,F||new Set(),{...pl.tcap,[x]:ax,[other]:by});
          if(!trial||trial.pl.acq!==pl.acq||trial.pl.dna!==pl.dna)continue;
          const s=score(trial.pl);
          if(s.vl>sc.vl||s.e>sc.e||s.ml<need0||s.q<sc.q||PSC(s)<PSC(sc)-1e-10)continue;
          const delta=rank(s)-rank(pick.sc);
          if(delta>1e-10||Math.abs(delta)<=1e-10&&s.xp<pick.sc.xp)
            pick={...cur,pl:trial.pl,sc:s,F:F?trial.F:null,mins:null};
        }
      }
      cur=pick;
    }
    // Preserve the coarse solution before exploring gaps. A cheap early stop
    // can otherwise preclude a better combination further down the chain.
    if(!refine&&slots.length&&limits.training>0&&!SAFEHIT)return yield* tuneTraining(cur,true);
    return cur;
  }
  const originals=PLANS.length?PLANS.slice():[{pl:PLB,sc:fs,st:base,n:'Best',F:null,CL:CLM}];
  reportPhase('Your Fewest steps route is ready below. Almost done: checking training levels…');
  for(const [i,p] of originals.entries()){
    restS2(p.st);
    try{
      const improved=yield* tuneTraining(p);
      if(improved!==p&&(!p.info||safeFodder(p,improved))){
        PLANS[i]=improved;
        if(SMALT){const alt=SMALT.find(a=>a.k===SMCUR);if(alt&&alt.c.sc===p.sc)alt.c={...alt.c,pl:improved.pl,sc:improved.sc}}
      }
    }finally{restS2(base)}
  }
  // Compare the strongest retained routes separately from the effort-weighted recommendation.
  if(!SMPICK&&!SAFEHIT){
    if(wide){restS2(wide.st);try{const p={...wide,n:'Max stats'},t=yield* tuneTraining(p);PLANS.push(t===p||safeFodder(p,t)?t:p)}finally{restS2(base)}}
    const top=Math.max(PSC(fs),...PLANS.map(p=>PSC(p.sc)));
    for(const c of cands.slice().sort(rankStats).slice(0,2)){
      if(PSC(c.sc)<=top+0.01)break;
      restS2(c.st);
      try{const mx=yield* tuneTraining({...c,n:'Max stats',CL:CLM,F:null});PLANS.push(mx)}finally{restS2(base)}
    }
  }
  // Long chains: the combinations above stop at 7 Digimon. A partner's stats count about 40% in the last DNA, 20% in the one before, then 10%, 5%...
  // So the last partner is built first, from the real stats of your Digimon (Fodder first), and the line to it keeps the other strong ones for its last DNAs.
  // It only adds routes: resim checks each one like any other, and the ranking still picks.
  const lineSearch=function*(src){
    restS2(src.st);
    const as=asgOf(src.pl);if(!as)return [];
    const inRoute=new Set(Object.values(as.row).filter(Boolean)),ref=fs.st.map(v=>Math.max(1,v)),worth=st=>PIX.reduce((t,i)=>t+st[i]/ref[i],0)/PIX.length;
    const free=r=>r.querySelector('.bfd')?.checked||!(bankOf(r)?.fav||NOWILD.has(r.querySelector('.bnm').value.trim().toLowerCase()));
    let work=0,stop=false;
    const tick=()=>{if((++work&127)===0&&(SAFEHIT||performance.now()-IDLE>SAFE)){limits.partial=true;stop=true}return (work&127)===0&&performance.now()>SLICE_END};
    const gains=new Map();
    const grown=(st,line,l0,L,q)=>{
      const id=line.join()+l0+'/'+L+'/'+q+'/'+Math.round(st[4]);let g=gains.get(id);
      if(!g){
        const r0=ST[line[0]],dv=[0,0,0,0],clsR=[];clsR[r0]=GR(line[0]);let early=0;
        for(const k of line.slice(1)){const s2=ST[k];dv[s2]=EVL[s2-1];clsR[s2]=GR(k);if(EVL[s2-1]<=l0)early++}
        for(let s2=1;s2<4;s2++)if(!clsR[s2])clsR[s2]=clsR[s2-1]||clsR[r0];
        g=SS.egrow({st:[0,0,0,0,st[4]],l0,l1:Math.max(l0,L),r0,dv,cls:clsR[r0],clsR},q);g[4]-=st[4];g[0]+=30*early;g[1]+=30*early;gains.set(id,g);
      }
      return st.map((v,i)=>Math.min(i<2?1200:2000,v+g[i]));
    };
    // every form a Digimon can be used in. gs: the highest stage of the moves it carries; they have to be learned again before the next DNA
    const forms=u=>{
      const list=[],L=trained(u.m,u.l0),walk=(line,sk)=>{
        const k=line[line.length-1];
        if(L>=1+10*ST[k])list.push({...u,k,line,L,sk,st:grown(u.st0,line,u.l0,L,u.q),low:Math.max(u.l0,1+10*ST[k]),keeps:u.leaf!=null||!u.gs||ST[k]>=u.gs&&L>=10*u.gs+5});
        if(ST[k]>=3||L<EVL[ST[k]])return;
        for(const e of TOPF?openF(k,u.d).slice(0,1):openF(k,u.d))walk(line.concat(e.k),evoSk(e.k,L,sk));
      };walk([u.k],u.sk);
      return list;
    };
    const parent=f=>ST[f.k]>=1&&ALLK[f.k]&&f.keeps&&!(VMASK&&(f.sk>>SKW&VMASK));
    // ---- your Digimon, at most 60: up to 3 of a kind, the strongest first
    let roots=[];
    for(const seed of Object.keys(have)){
      const hv=have[seed],p=P(seed);if(p[5]==='1'||BNEW&&LINE.has(p[0]))continue;
      for(const row of hv.rows){
        const r=bankOf(row)?.st||row._st;if(!r||[r.hp,r.mp,r.at,r.df,r.sp].some(v=>v==null||v===''))continue;
        if(!inRoute.has(row)&&!hv.mn&&!hv.mu&&!free(row))continue;
        const fod=!!row.querySelector('.bfd')?.checked,l0=Math.max(1,+row.querySelector('.blv').value||hv.lv||1);
        const u={seed,row,k:p[0],d:+p[1],m:+p[2],l0,q:rQ(row)??OQ,sk:+p[4],st0:[+r.hp,+r.mp,+r.at,+r.df,+r.sp],gs:fod?0:window.__mvTop?.(row._mv||[])||0,main:!!hv.mn,need:!!(hv.mn||hv.mu),fod,cat:0,dna:0,xs:0};
        u.fs=forms({...u,leaf:0});u.power=Math.max(0,...u.fs.map(f=>worth(f.st)));roots.push(u);
      }
    }
    roots.sort((a,b)=>b.need-a.need||b.power-a.power||a.row._ri-b.row._ri);
    {const n={};roots=roots.filter(u=>u.need||(n[u.k]=(n[u.k]||0)+1)<=3).slice(0,60)}
    if(roots.length<2)return [];
    const bit=roots.map((u,i)=>[i<30?1<<i:0,i<30?0:1<<(i-30)]),hits=(a,b)=>(a.u0&b.u0)||(a.u1&b.u1);
    let need0a=0,need0b=0;roots.forEach((u,i)=>{if(u.need){need0a|=bit[i][0];need0b|=bit[i][1]}});
    const leaves=[];roots.forEach((u,i)=>forms({...u,leaf:i,u0:bit[i][0],u1:bit[i][1]}).forEach(f=>{if(parent(f))leaves.push(f)}));
    const catchs=[];
    if(!NOCAT)for(const k of Object.keys(ST)){
      if(!canCatch(k))continue;
      const st=ST[k],lv=cLv(st),key=ckey(k,CMXS[st],lv),cr=catchRow(st,CMXS[st],lv);if(!cr)continue;
      const u={leaf:-1,seed:key,k,d:0,m:CMXS[st],l0:lv||cr.r[0],q:CQ,sk:+P(key)[4],st0:cr.r.slice(2),gs:0,u0:0,u1:0,cat:1,dna:0,xs:0};
      forms(u).forEach(f=>{if(parent(f))catchs.push(f)});
    }
    const xpOf=f=>f.L>f.l0?xpAt(f.L)-xpAt(f.l0):0,cost=f=>LAM*f.xs/1e4+CP*f.cat;
    // one DNA. A: the line (or either parent), B: its partner, trained no further than the line's Quality allows
    const join=(A,B)=>{
      if(hits(A,B))return null;
      if(A.main&&(B.L>A.L||B.L===A.L&&B.q>A.q)){const s=partnerEL(A.L,B.L,B.low,A.q,B.q);if(!s||B.gs&&B.leaf==null&&s<10*B.gs+5)return null;B={...B,L:s,st:grown(B.st0,B.line,B.l0,s,B.q)}}
      const raw=RT[A.k]?.[B.k],flip=!raw&&RT[B.k]?.[A.k];if(!raw&&!flip)return null;
      const d=Math.min(CAP,Math.max(A.d,B.d)+1),r0=raw||flip,r1=swK(r0,d),k=r1!==r0&&d>=goalD&&!endsK(r1,d)&&endsK(r0,d)?r0:r1,st=ST[k];if(st==null)return null;
      const m=Math.min(ML,Math.max(A.L,B.L)+Math.floor(Math.min(A.L,B.L)/5));if(m<1+10*st)return null;
      const o=v=>({hp:v[0],mp:v[1],at:v[2],df:v[3],sp:v[4]}),c=dnaStart(o(A.st),o(B.st),st);
      const mx=A.main?Math.min(A.L,growthEnd(A.k)):A.L;
      return {k,d,m,l0:SL[st],q:A.L>B.L?A.q:B.L>A.L?B.q:Math.max(A.q,B.q),st0:[c.hp,c.mp,c.at,c.df,c.sp],sk:dnaSk(k,trained(m,1),A.sk,B.sk),gs:Math.max(A.gs,B.gs),
        main:!!A.main,u0:A.u0|B.u0,u1:A.u1|B.u1,cat:A.cat+B.cat,dna:A.dna+B.dna+1,xs:A.xs+B.xs+(mx>A.l0?xpAt(mx)-xpAt(A.l0):0)+xpOf(B),a:flip?B:A,b:flip?A:B};
    };
    // ---- where the line has to end
    const T=P(src.pl.goal),endsK=(k,d)=>k===tk||openF(k,d).some(e=>endsK(e.k,d)),ends=(raw,d)=>endsK(raw,d)||endsK(swK(raw,d),d);
    const goalD=+T[1],lowD=Math.max(1,Math.min(goalD,...Object.values(DEK).flatMap(E=>E.filter(e=>e.k===tk).map(e=>e.lo)))),topD=Math.min(CAP,goalD+1);
    const lastOK=new Set();for(const x of Object.keys(ALLK))for(const y of Object.keys(RT[x]||{}))if(RT[x][y]&&ends(RT[x][y],goalD)){lastOK.add(x);lastOK.add(y)}
    // ---- partners built from your Digimon: up to 3 DNA, the best few per kind
    const by=(list,n,id,v)=>{const m=new Map();for(const f of list.sort((a,b)=>v(b)-v(a))){const k=id(f),l=m.get(k)||m.set(k,[]).get(k);if(l.length<n)l.push(f)}return [...m.values()].flat()};
    const value=f=>worth(f.st)-cost(f)+(f.leaf!=null&&roots[f.leaf]?.fod?.03:0);
    const mine=leaves.filter(f=>!f.main),pool=mine.concat(by(catchs.slice(),1,f=>f.k,value));
    let layer=by(mine.slice(),2,f=>f.k,value).slice(0,40);const built=[];
    for(let n=1;n<=3&&!stop;n++){
      const next=[];
      for(const a of layer)for(const b of pool){
        if(tick())yield 0;if(stop)break;
        const c=join(a,b);if(!c||c.d>=goalD)continue;
        for(const f of forms(c))if(parent(f)){f.n=n;next.push(f)}
      }
      built.push(...by(next.filter(f=>lastOK.has(f.k)),3,f=>f.k,value));
      layer=by(next,3,f=>f.k+'/'+(f.L>40),value).slice(0,70);
      if(n===1)built.pairs=by(next.slice(),2,f=>f.k,value).slice(0,60);
    }
    // ---- the line: from the Main (or your strongest), one DNA at a time
    const starts=MAINON?leaves.filter(f=>f.main):by(mine.slice(),1,f=>f.leaf,f=>f.power+f.d/200).slice(0,4);
    const catP=Math.max(0,...catchs.map(f=>worth(f.st))),order=roots.map((u,i)=>i).filter(i=>!roots[i].main);
    const done=[];
    const run=function*(last){
      const beams=Array.from({length:topD+1},()=>[]),endD=goalD-(last?1:0);
      // an estimate of the end: the line now, and the strongest Digimon that are still free in the DNAs that are left
      const guess=f=>{let w=.5,t=0,r=Math.max(0,goalD-f.d);if(last&&r){t+=.4*worth(last.st);r--;w=.25;}else w=.5;let base=worth(f.st)*Math.pow(.5,Math.max(0,goalD-f.d)),s=last?.2:.4;
        for(const i of order){if(r<=0||s<.01)break;if(f.u0&bit[i][0]||f.u1&bit[i][1]||last&&(last.u0&bit[i][0]||last.u1&bit[i][1]))continue;const p=roots[i].power;if(p<=catP)break;t+=s*p;s/=2;r--}
        while(r-->0&&s>=.01){t+=s*catP;s/=2}
        let nd=0;for(let i=0;i<roots.length&&roots[i].need;i++)if(f.u0&bit[i][0]||f.u1&bit[i][1])nd++;
        return base+t-cost(f)+nd*.5};
      for(const s of starts)if(!last||!hits(s,last))if(s.d<=topD)beams[s.d].push({...s,g:0});
      for(let d=0;d<topD&&!stop;d++){
        const B=beams[d];if(!B.length)continue;
        const L=by(B,3,f=>f.k,f=>f.g).slice(0,36);
        for(const A of L){
          const tries=last&&d+1>=lowD?[last]:[];
          if(!last||d<endD){tries.push(...pool);if(goalD-d<=3)tries.push(...built.pairs||[])}
          const best=new Map();
          for(const p of tries){
            if(tick())yield 0;if(stop)return;
            if(last&&p!==last&&hits(p,last))continue;
            const c=join(A,p);if(!c||c.d>topD)continue;
            // the best few partners for each result
            const id=c.k+'/'+c.d+'/'+(p.cat?1:0),fsx=forms(c);if(!fsx.length)continue;
            const g=Math.max(...fsx.map(f=>guess(f))),l=best.get(id)||best.set(id,[]).get(id);
            l.push({g,fsx,p});l.sort((x,y)=>y.g-x.g);if(l.length>3)l.pop();
          }
          for(const l of best.values())for(const {g,fsx,p} of l)for(const f of fsx){
            if(f.k===tk&&f.d>=lowD&&f.L>=need0&&(!last||p===last)&&(f.u0&need0a)===need0a&&(f.u1&need0b)===need0b&&(!MAINON||f.main)&&skOK(f.k,f.d,trained(f.m,f.l0),f.sk,SFULL))done.push(f);
            if(p!==last&&parent(f)&&f.d<topD)beams[f.d].push({...f,g});
          }
        }
      }
    };
    yield* run(null);
    const lasts=by(built.concat(mine.filter(f=>lastOK.has(f.k))),2,f=>f.k+'/'+(f.n||0),value).sort((a,b)=>value(b)-value(a)).slice(0,14);
    for(const l of lasts){if(stop)break;yield* run(l)}
    limits.lines=(limits.lines||0)+work;
    if(!done.length){restS2(base);return []}
    // ---- the strongest and the ones worth their work become routes
    const pick=[],took=new Set(),put=(L,n)=>{let k=0;for(const f of L){if(k>=n)break;if(took.has(f))continue;took.add(f);pick.push(f);k++}};
    const A1=done.slice().sort((a,b)=>worth(b.st)-worth(a.st)),A2=done.slice().sort((a,b)=>worth(b.st)-cost(b)-worth(a.st)+cost(a));
    for(let i=0;i<30;i++){put(A2,1);put(A1,1)}
    const found=[],shapes=new Set();let good=0;
    for(const lean of [true,false]){good=0;for(const f of pick){
      if(good>=6||SAFEHIT)break;
      if(performance.now()>SLICE_END)yield 0;
      restS2(src.st);have={...have};
      let id=0;const graph={},split=new Map();
      const leafKey=u=>{
        if(u.leaf<0){graph[u.seed]={t:'catch'};return u.seed}
        const r=roots[u.leaf],hv=have[r.seed];let x=split.get(u.leaf);
        if(!x){x=r.seed;if(hv.n>1){
          x=r.seed+'|copy'+r.row._ri;const rest=hv.rows.filter(z=>z!==r.row);
          have[r.seed]={...hv,n:rest.length,rows:rest,q:rest.reduce((v,z)=>rQ(z)==null?v:Math.max(v??-1,rQ(z)),null)};
          have[x]={...hv,n:1,rows:[r.row],q:rQ(r.row),lv:r.l0}}
          split.set(u.leaf,x)}
        graph[x]={t:'have'};return x;
      };
      // lean: nothing is trained past its growth levels, except where its partner is higher
      const stops={},node=f=>{
        let x,m=f.m;if(f.leaf!=null)x=leafKey(f);
        else{
          const a=node(f.a),b=node(f.b),A=f.a.main||!f.b.main&&f.a.L>=f.b.L?[a,f.a,b,f.b]:[b,f.b,a,f.a],lim=(n,u)=>trained(n[1],u.low);
          let la=lim(A[0],A[1]),lb=Math.min(lim(A[2],A[3]),la);
          if(lean){lb=Math.min(lb,Math.max(growthEnd(A[3].k),A[3].low));la=Math.min(la,Math.max(growthEnd(A[1].k),A[1].low,lb))}
          if(la<lim(A[0],A[1]))stops[A[0][0]]=la;if(lean&&lb<lim(A[2],A[3]))stops[A[2][0]]=lb;
          m=Math.min(ML,Math.max(la,lb)+Math.floor(Math.min(la,lb)/5));
          x=f.line[0]+'|0|0|0|0|0|#x'+(++id);graph[x]={t:'dna',a:a[0],b:b[0]}}
        for(const k of f.line.slice(1)){const y=k+'|0|0|0|0|0|#x'+(++id);graph[y]={t:'evo',from:x};x=y}
        return [x,m];
      };
      const goal=node(f)[0],shape=JSON.stringify([graph,stops]);if(shapes.has(shape))continue;shapes.add(shape);
      const r=resim(graph,goal,new Set(),stops);if(!r||NOCAT&&r.pl.acq)continue;
      const sig=routeSig(r.pl);if(seenRoutes.has(sig))continue;
      let sc;try{sc=score(r.pl)}catch(e){continue}
      {const z=sc.st.map(Math.round).join()+'/'+sc.dna+'/'+sc.cat+'/'+sc.ml;if(shapes.has(z))continue;shapes.add(z)}
      seenRoutes.add(sig);good++;found.push({pl:r.pl,sc,sig,st:snapS2(),px:null});
    }}
    limits.lineRoutes=found.length;
    restS2(base);return found;
  };
  if(!SAFEHIT&&!SMPICK&&PIX.length&&!BNEW){
    reportPhase('Building stronger partners from your own Digimon…');
    try{
      const few0={sc:fs},old=PLANS.concat(few0).sort((a,b)=>val(b.sc)-val(a.sc))[0].sc;REFX=old.xp-old.xs;
      // the old "Worth it" can only be replaced by a plan that is at least as strong
      const vT=Math.max(...PLANS.concat(few0).map(p=>val(p.sc))),floor=Math.max(...PLANS.concat(few0).filter(p=>val(p.sc)>=vT-.01).map(p=>PSC(p.sc)));
      const src=cands.slice().sort(rankStats)[0]||baseline,got=yield* both(()=>lineSearch(src));
      // the one worth its work and the strongest one, each with better partners and only the training it needs
      const jobs=got.length?[[got.slice().sort((a,b)=>val(b.sc)-val(a.sc))[0],val,'Worth it'],[got.slice().sort(rankStats)[0],valR,'Max stats']]:[],add=[];
      for(const [c,goal,n] of jobs){
        if(SAFEHIT||performance.now()-IDLE>SAFE)break;
        HARD=Math.max(HARD,VNOW()+4000);TO=false;let x={...c,F:null,info:null};
        if(FDV!=='0'){let tr=null;try{tr=yield* fodderPlan({pl:c.pl,st:c.st,sc:c.sc},goal,FMAX)}catch(e){}restS2(c.st);if(tr&&goal(tr.sc)>goal(c.sc))x={...tr}}
        restS2(x.st);const t=yield* tuneTraining({...x,n,CL:CLM});restS2(x.st);
        const p=t===x||!x.info||safeFodder(x,t)?t:{...x,n,CL:CLM};add.push({...p,linex:PSC(p.sc)<floor-1e-9?9:past(p.sc)});if(p.info)FPLAN=FPLAN||{base:c.sc,pts:[]};restS2(base);
      }
      PLANS.push(...add);
    }catch(e){if(window.console)console.warn(e)}finally{REFX=Infinity;restS2(base);TO=false}
  }
  // Choose what to show from the finished plans, after their training was adjusted.
  // Requested stats count as displayed (whole numbers). EXP here is the full EXP the player needs,
  // not the discounted EXP used for ranking.
  {
    const wanted=s=>PRIO==='ml'?[s.ml]:PIX.map(i=>Math.round(s.st[i]));
    const facts=p=>{
      if(p.facts)return p.facts;
      restS2(p.st);const o=ownedFor(p.pl),s=p.sc;
      p.facts=[...wanted(s),Math.round(bal(s)*200),s.ml,s.q,-s.e,-(s.lost||0),-Math.round(s.xp/100),-s.dna,-s.cat,-s.evo,-(o?.locked.size||0)];
      restS2(base);return p.facts;
    };
    // a is at least as good on every point and better on one
    const beats=(a,b)=>{const x=facts(a),y=facts(b);return x.every((v,i)=>v>=y[i])&&x.some((v,i)=>v>y[i])};
    const gains=(a,b)=>wanted(a.sc).some((v,i)=>v>wanted(b.sc)[i]);
    const few={...baseline,n:'Fewest steps'},pool=PLANS.filter(p=>BNEW||PRIO==='ml'||gains(p,few)||p.sc.xp<fs.xp&&!beats(few,p));
    if(pool.length){
      let W=pool[0];
      if(!SMPICK){
        // The training pass can change the order. Near-equal plans go to the one with less work.
        const list=pool.map(p=>({...p,v:val(p.sc)-(p.linex||0),of:p})),top=Math.max(...list.map(p=>p.v));
        const near=list.filter(p=>p.v>=top-.01).sort((a,b)=>{restS2(a.st);const x=ownedFor(a.pl)?.unmarked||0;restS2(b.st);const y=ownedFor(b.pl)?.unmarked||0;restS2(base);
          return a.sc.xs-b.sc.xs||a.pl.acq-b.pl.acq||a.sc.dna-b.sc.dna||x-y||b.v-a.v});
        W=near[0].of;
        const better=pool.find(p=>beats(p,W));if(better)W=better;
      }
      let M=pool.filter(p=>p!==W&&gains(p,W)&&PSC(p.sc)>PSC(W.sc)+1e-9).sort((a,b)=>PSC(b.sc)-PSC(a.sc)||a.sc.xp-b.sc.xp)[0]||null;
      if(M&&beats(M,W)){W=M;M=null}
      if(M){const cheaper=pool.filter(p=>p!==M&&beats(p,M))[0];if(cheaper)M=cheaper}
      if(M===W)M=null;
      const upOf=p=>PRIO==='ml'?p.sc.ml/W.sc.ml-1:PIX.reduce((t,i)=>t+p.sc.st[i]/W.sc.st[i],0)/PIX.length-1,small=p=>upOf(p)<.02&&(p.sc.dna>W.sc.dna||p.sc.cat>W.sc.cat||p.sc.xp>W.sc.xp),heavy=p=>{const a=p.sc.dna+p.sc.cat,b=W.sc.dna+W.sc.cat;return upOf(p)<.05&&a>=2.5*b&&a>=b+6};
      if(M&&small(M))M=null;
      if(!SMPICK&&!BNEW&&!M&&!gains(W,few)&&PRIO!=='ml'&&beats(few,W))PLANS.length=0;
      else{
        let mid=null;
        if(M&&!SMPICK&&!BNEW&&PRIO!=='ml'){
          const part=(a,b,c)=>c>b?(a-b)/(c-b):a>b?9:0,w=W.sc;
          // checks a route found on the way like every other one, then adjusts its training
          const finish=function*(c,n){
            restS2(c.st);
            try{
              if(overOf(c.pl).length||!keepsMain(splitStops(c.pl))||!safeFodder(W,c))return null;
              const t=yield* tuneTraining({...c,n});return t.info||!c.info?t:{...t,info:c.info};
            }catch(e){return null}finally{restS2(base)}
          };
          // Max stats: the last few percent of the gain can cost half the catches again. Then the smaller one is shown.
          {const m=M.sc,gap=PSC(m)-PSC(w),C=[...MIDS].filter(c=>c.pl!==M.pl&&c.sc.q>=m.q&&(c.sc.vl||0)<=(m.vl||0)&&PSC(c.sc)>=PSC(w)+.96*gap&&c.sc.cat<=.75*m.cat&&c.sc.xp<=m.xp).sort((a,b)=>a.sc.cat-b.sc.cat||a.sc.xp-b.sc.xp);
           for(const c of C.slice(0,3)){const p=yield* finish(c,'Max stats');if(p&&PSC(p.sc)>=PSC(w)+.96*gap&&p.sc.cat<m.cat&&p.sc.xp<=m.xp){M=p;break}}}
          const m=M.sc,gap=PSC(m)-PSC(w),work=s=>Math.max(part(s.cat,w.cat,m.cat),part(s.xp,w.xp,m.xp));
          // Middle: the best of the routes found on the way that need up to about half of the extra work
          const all=[...MIDS,...((FPLAN&&FPLAN.pts)||[]),...pool].filter(c=>c!==W&&c!==M&&c.pl!==W.pl&&c.pl!==M.pl&&PSC(c.sc)>=PSC(w)+.15*gap&&PSC(c.sc)<PSC(m)-.05*gap&&(c.sc.vl||0)<=(w.vl||0)&&work(c.sc)<=.6);
          const worthOf=c=>PSC(c.sc)-.6*gap*work(c.sc),same=all.filter(c=>c.sc.q>=w.q),C=(same.length?same:all.filter(c=>c.sc.q>=Math.min(w.q,m.q))).sort((a,b)=>worthOf(b)-worthOf(a));
          /*MIDSEL*/
          for(const c of C.slice(0,4)){
            const p=yield* finish(c,'Middle');
            if(p&&gains(p,W)&&PSC(p.sc)<PSC(m)&&p.sc.cat<=m.cat&&!beats(M,p)&&!beats(W,p)){mid=p;break}
          }
        }
        if(M&&heavy(M)){M=mid&&!small(mid)&&!heavy(mid)?mid:null;mid=null}
        const show=!M&&!SMPICK&&!BNEW&&PRIO!=='ml'&&!gains(W,few)&&beats(few,W)?[]:[W,...(mid?[mid]:[]),...(M?[M]:[])];
        show.forEach((p,i)=>{p.n=show.length>1?p===mid?'Middle':i?'Max stats':'Worth it':SMPICK?p.n:'Best'});
        for(const p of show)if(!p.mins){restS2(p.st);try{p.mins=minsOf({pl:p.pl,sc:p.sc,st:p.st,F:p.F||new Set(),v:val(p.sc),CL:p.CL||CLM})}catch(e){}restS2(base)}
        PLANS.splice(0,PLANS.length,...show);
      }
    }else PLANS.length=0;
  }
  SPART=false;
  const DEF=0;
  // the line under each Best stats route option: the top one against the fewest-steps route, the others against the top one
  const altTxt=a=>{const t=SMALT[0].c.sc,c=a.c.sc,pc=(x,y)=>Math.round((x/Math.max(1,y)-1)*100),sg=v=>(v>=0?'+':'&minus;')+Math.abs(v);
   if(a.k==='top')return `${c.dna} DNA &middot; ${xpS(c.xp)} EXP &middot; ${c.cat} to get`;
   const st=SI.map(i=>[i,pc(c.st[i],t.st[i])]).filter(x=>x[1]).map(([i,v])=>`${sg(v)}% ${SH[i]}`),dd=c.dna-t.dna,dc=c.cat-t.cat;
   const dx=c.xp-t.xp;return [...st,dd?`${sg(dd)} DNA`:'',Math.abs(dx)>=1000?`${dx>=0?'+':'&minus;'}${xpS(dx)} EXP`:'',dc?`${sg(dc)} to get`:''].filter(Boolean).join(' &middot; ')||'about the same'};
  // Describe the plan actually on screen. Input uncertainty and search coverage
  // are independent, and neither is a probability of finding the optimum.
  const explainStats=w=>{
    const few=w==='f',p=few?null:PLANS[+w.slice(1)],s=few?fs:p.sc;
    const reasons=[];
    if(SAFEHIT)reasons.push('The overall time limit was reached.');
    if(routeCuts)reasons.push('Some alternative routes could not be fully compared.');
    if(limits.parentCuts)reasons.push('The search stopped comparing replacement parents early.');
    if(limits.donorCuts)reasons.push(`${limits.donorCuts} of ${limits.donorCalls} partner searches reached their individual limits. These counts refer to attempts, including retries.`);
    if(limits.slotCuts)reasons.push('Some groups of possible partners were skipped.');
    if(limits.trainingCuts)reasons.push('Some parent training levels were left unchecked.');
    if(limits.partial&&!reasons.length)reasons.push('The calculator stopped before checking all planned alternatives.');
    const assumed=s.e>0||s.cat||s.missingQ||s.tableStats||!s.qk;
    const facts=[];
    if(s.cat)facts.push(`Catches use Quality ${CQ}. Actual Quality varies. Recheck after adding them to your DigiBank.`);
    if(s.missingQ)facts.push(`Missing DigiBank Quality uses ${OQ}. Enter the actual value to refine the result.`);
    if(s.tableStats)facts.push('Missing starting stats use the catch table where Level and Max level match.');
    if(s.ex.length)facts.push('Estimated inputs include '+s.ex.map(E_).join(', ')+'.');
    if(s.fromBase)facts.push(`Missing starting stats without a table match use growth from a fresh Rookie at Quality ${QD}.`);
    if(!facts.length)facts.push('Starting stats and Quality come from your DigiBank entries.');
    const why=few?'Fewest steps favors lower overall effort, including DNA steps, training and catches. A longer route can produce stronger stats.':
      p.n==='Middle'?`Middle gives stronger ${PNM} than Worth it, for up to about half of the extra work Max stats asks for.`:p.n==='Max stats'?`Max stats prioritizes ${PNM} even when the extra training costs more EXP.`:
      `This plan weighs ${PNM} against training EXP and extra catches. Ultimate or Mega moves that are lost for good also reduce the score.`;
    const comparison=!few&&PLANS.length>1?PLANS[p===PLANS[0]?1:0]:null;
    const difference=(n,unit)=>n?fmt(Math.abs(n))+(n>0?' more ':' fewer ')+(Math.abs(n)===1?(unit==='catches'?'catch':'DNA step'):unit):'';
    const changes=comparison?[difference(s.dna-comparison.sc.dna,'DNA steps'),difference(s.cat-comparison.sc.cat,'catches'),
      s.xp!==comparison.sc.xp?fmt(Math.abs(s.xp-comparison.sc.xp))+(s.xp>comparison.sc.xp?' more':' less')+' training EXP':''].filter(Boolean):[];
    const label=reasons.length?'Search limited':'Selected routes compared';
    if(comparison){
      const delta=(x,y,name)=>{const d=Math.round(x)-Math.round(y);return d?(d>0?'+':'&minus;')+Math.abs(d)+' '+name:''};
      const metrics=PRIO==='ml'?[delta(s.ml,comparison.sc.ml,'Max level')]:
        PIX.map(i=>delta(s.st[i],comparison.sc.st[i],NMS[i]));
      changes.unshift(...metrics.filter(Boolean));
      const moves=(s.lost||0)-(comparison.sc.lost||0),el=s.ml-comparison.sc.ml,q=s.q-comparison.sc.q;
      if(moves)changes.push(`${Math.abs(moves)} ${moves>0?'more':'fewer'} missed Ultimate or Mega move group${Math.abs(moves)===1?'':'s'}`);
      if(el&&PRIO!=='ml')changes.push(`${el>0?'+':'&minus;'}${Math.abs(el)} Max level`);
      if(q)changes.push(`${q>0?'+':'&minus;'}${Math.abs(q)} Quality`);
    }
    return `<details class="bsmd bcwhy"><summary>Why this route? <span class="bsconf ${assumed?'bsc1':'bsc0'}">${assumed?'Estimated inputs':'Bank inputs'}</span> <span class="bsmp">${label}</span></summary>
      <p>${why}</p>${changes.length?'<p><b>Compared with '+comparison.n+'</b> &middot; '+changes.join(', ')+'.</p>':''}
      <p><b>Training</b> &middot; ${fmt(s.xp)} EXP before training the final Digimon.${s.xp-s.xs>=1000?` ${fmt(s.xp-s.xs)} of it trains your Main past its main growth levels, which mostly raises Max level. Plans are ranked without counting that part.`:''} ${s.cat?fmt(s.cat)+' to catch.':'No catches needed.'}</p>
      <p><b>Stat estimates</b> &middot; ${facts.join(' ')} Level-up gains can vary in game.</p>
      <p><b>Best Stats search</b> &middot; ${reasons.length?reasons.join(' '):'The calculator compared a selection of routes.'} A stronger route may exist.</p></details>`;
  };
  const bar=(w,txt)=>`<div class="bsm"><div class="bsmt" role="tablist" aria-label="Route"><button type="button" role="tab" class="qbtn${w==='f'?' on':''}" data-sm="f" aria-selected="${w==='f'}">Fewest steps</button>${PLANS.length?`<button type="button" role="tab" class="qbtn${w!=='f'?' on':''}" data-sm="b${w==='f'?DEF:w.slice(1)}" aria-selected="${w!=='f'}">Best stats</button>`:''}</div>${w!=='f'&&SMALT?`<div class="bsmch bsmrt" role="group" aria-label="Route"><span class="bcl" style="align-self:center">Routes:</span>${SMALT.map(a=>`<button type="button" class="qbtn${a.k===SMCUR?' on':''}" data-smr="${a.k}" aria-pressed="${a.k===SMCUR}"><b>${a.n}</b> <span class="bcl">${altTxt(a)}</span></button>`).join('')}</div>`:''}${w!=='f'&&PLANS.length>1?`<div class="bsmch" role="group" aria-label="Plan"><span class="bcl" style="align-self:center">Plans:</span>${PLANS.map((p,i)=>`<button type="button" class="qbtn${'b'+i===w?' on':''}" data-sm="b${i}" aria-pressed="${'b'+i===w}"><b>${p.n}</b> <span class="bcl">${(()=>{const d=PRIO==='ml'?p.sc.ml-fs.ml:Math.round(p.sc.st[SI.length===5?2:SI[0]]-fs.st[SI.length===5?2:SI[0]]);const dx=p.sc.xp-fs.xp;return `${d>=0?'+':'&minus;'}${Math.abs(d)} ${PRIO==='ml'?'Max level':SH[SI.length===5?2:SI[0]]} &middot; ${dx>=0?'+':'&minus;'}${xpS(dx)} EXP &middot; ${p.pl.acq} to get${p.mins&&p.mins[0]>1?` &middot; Rookies Lv ${p.mins[0]}+`:''}`})()}</span></button>`).join('')}</div>`:''}${txt}${explainStats(w)}</div>`;
  // the Main you have now, when it's already the target species and its stats are known: warn if a route ends weaker than it
  const MCUR=(()=>{const x=Object.keys(have).find(y=>have[y].mn&&P(y)[0]===tk);if(!x)return null;const r=have[x].rows&&have[x].rows[0],bk=bankOf(r),S=(bk&&bk.st)||(r&&r._st)||null;
   if(!S||!['hp','mp','at','df','sp'].every(z=>S[z]!=null&&S[z]!==''))return null;return {st:[+S.hp,+S.mp,+S.at,+S.df,+S.sp],ml:(bk&&bk.ml)||have[x].ml||0}})();
  const weakW=(st,ml)=>{if(!MCUR||!st)return '';const IX=PIX.length?PIX:[0,1,2,3,4],r=IX.reduce((t,i)=>t+st[i]/Math.max(1,MCUR.st[i]),0)/IX.length;if(r>=0.995)return '';
   const lo=[0,1,2,3,4].filter(i=>Math.round(st[i])<MCUR.st[i]).map(i=>`${NMS[i]} ${fmt(st[i])} (now ${fmt(MCUR.st[i])})`);
   return `<div class="bwarn"><b>This ends weaker than the ${DISP(tk)} you have now:</b> ${lo.join(', ')}.${ml>MCUR.ml?` It does raise Max level (${MCUR.ml} &rarr; ${ml}), so only do it if you want the higher Max level.`:''}</div>`};
   const fewSummary=`<div class="bsmc">Estimated stats at Lv ${fs.c.l1} &middot; ${NMS.map((n,i)=>fmt((FS||fs.st)[i])+' '+n).join(', ')}.${weakW(FS||fs.st,fs.ml)}</div>`;
  if(!PLANS.length){
   const TXT=fewSummary+`<div class="bcl">${BNEW?'No new build was found. ':''}For ${PNM}, the search found no alternative worth recommending.</div>`;
   show(PL0);markCLv(CLFM);out.insertAdjacentHTML('afterbegin',bar('f',TXT));return}
  const STGN=['Rookies','Champions','Ultimates','Megas'];
  const lvTxt=p=>p.mins?p.mins.map((m,st)=>m==null||m===[1,11,21,31][st]?'':`${STGN[st]} Level ${m}+ (Max level ${mlT(st,m)})`).filter(Boolean).join(', '):'';
  // the fodder plan card: what each fodder is, what it's built from, what it adds, and what holds it back
  const fcard=p=>{if(!p.info||!p.info.length)return '';const pl=p.pl,M=p.sc.M,sl=slotsOf(pl,M),NM5=NMS;
   const items=p.info.map(it=>{const s0=sl[it.si];if(!s0)return '';const f=s0.fp,fm=M[s0.fpk]||M[f]||{},g=growOf(CNAME[P(f)[0]]||P(f)[0])||'BBBBB',gl='Growth '+SI.map(i=>`${SH[i]} ${g[i]}`).join(' &middot; ');
    const cat={},own=[];const w=(x,n)=>{const h=pl.how[x];if(!h)return;if(h.t==='catch'){const k=P(x)[0];cat[k]=(cat[k]||0)+n;return}if(h.t==='have'){own.push(DISP(P(x)[0]));return}if(h.t==='evo')w(h.from,n);else{w(h.a,n);w(h.b,n)}};w(f,1);
    const fl=[...[...new Set(own)].map(n=>`your ${E_(n)}`),...Object.keys(cat).map(k=>`${cat[k]>1?cat[k]+' ':/^[AEIOU]/i.test(DISP(k))?'an ':'a '}${DISP(k)} you catch`)],from=fl.length>1?fl.slice(0,-1).join(', ')+' and '+fl[fl.length-1]:fl.join('');
    return `<li>For the <b>${DISP(it.kx)}</b> DNA with ${MAINON?'your Main line':'the main line'} (<b>${DISP(P(s0.tr)[0])}</b>): use <span class="dg" data-dg="${DISP(P(f)[0])}"><b>${DISP(P(f)[0])}</b></span> <span class="bsmp">${gl}</span>${from?`, built from ${from}`:''}${it.n?`, with <b>${it.n} fodder round${it.n>1?'s':''}</b>`:''}. ${(()=>{const l=it.hist&&it.hist[it.hist.length-1];return l&&l.kp?`<b>Keep it as ${l.kp}</b>: train it ${fm.L&&+P(f)[2]>fm.L?`to Lv ${fm.L}`:'to its Max level'} without digivolving it. `:''})()}${fm.st?`About ${SI.map(i=>`${Math.round(fm.st[i])} ${NM5[i]}`).join(', ')}, Lv ${fm.L} when used.`:''}${it.hist&&it.hist.length>1?`<details class="bfrd"><summary>Round by round</summary><div class="bfrw"><table class="bsmtb bfrt"><thead><tr><th>Round</th><th>Partner</th>${SI.map(i=>`<th>${SH[i]}</th>`).join('')}<th>Training</th><th>Catches</th><th>Owned</th><th>DNA</th><th>Quality</th><th>Max level</th><th>Move losses*</th></tr></thead><tbody>${it.hist.map((h,k)=>`<tr><td>${k||'Start'}</td><td>${k?h.lab:'the fodder before any rounds'}</td>${SI.map(i=>`<td>${h.fin?h.fin[i]:''}</td>`).join('')}<td>${h.xp!=null?xpS(h.xp)+' EXP':''}</td><td>${h.acq}</td><td>${h.owned}</td><td>${h.dna}</td><td>${h.q}</td><td>${h.ml}</td><td>${h.lost??h.vl}</td></tr>`).join('')}</tbody></table></div><p class="bcl">Planning estimates before later adjustments. Stats are the <b>final ${DISP(P(pl.goal)[0])}</b>&rsquo;s at its Max level after each round, so you can see what a round really adds. Training is the EXP the whole route needs (except the final Digimon); *Move losses count Ultimate/Mega move groups missed through early DNA.</p></details>`:''}</li>`}).join('');
   const bv=FPLAN?.base||fs,dl=NMS.map((n,i)=>[n,Math.round(p.sc.st[i]-bv.st[i])]).filter(x=>x[1]&&(PIX.includes(NMS.indexOf(x[0]))||PRIO==='bal'||PRIO==='ml'));
   // what holds the result back
   const hold=[];{const s0=sl[0];if(s0){const ft=M[s0.fpk]||M[s0.fp],tr=M[s0.trk]||M[s0.tr];if(MAINON&&ft&&tr&&ft.L>=tr.L-1)hold.push(`Your Main line is at Lv ${tr.L} for this DNA. Fodder must stay at or below that level.`)}
   if(p.sc.q<60)hold.push(`Final Quality is ${p.sc.q}. Quality affects stat growth at each level.`)}
   // what you get if you can only find lower-level Rookies than this plan asks for
   const RB=stepsOf(0,CLM[0]),need=p.mins&&p.mins[0],WI=need?RB.filter(b=>b<need).map(b=>{const bs=(FPLAN?.pts||[]).filter(x=>x.CL[0]===b).sort((a,b2)=>(b2.v-a.v)||(a.pl.acq-b2.pl.acq))[0];return bs?{b,x:bs}:null}).filter(x=>x&&!(val(x.x.sc)>=val(p.sc)-0.005&&x.x.pl.acq<=p.pl.acq)):[];
   const wi=WI.length?`<div class="bcl"><b>Can&rsquo;t find Rookies at Level ${need}+?</b> ${WI.map(({b,x})=>{const d=Math.round(x.sc.st[SI.length===5?2:SI[0]]-fs.st[SI.length===5?2:SI[0]]);return `Level ${b}${(()=>{const n=stepsOf(0,CLM[0]).find(z=>z>b);return n&&n-1>b?'&ndash;'+(n-1):''})()}: ${d>=0?'+':'&minus;'}${Math.abs(d)} ${NMS[SI.length===5?2:SI[0]]} with ${x.pl.acq} to get`}).join(' &middot; ')}.</div>`:'';
   const totals=s=>`${fmt(s.xp)} EXP, ${s.dna} DNA, ${s.cat} caught, ${s.dna+1-s.cat} owned, Quality ${s.q}, Max level ${s.ml}, ${s.lost||0} missed move groups`;
   return `<div class="bfplan"><b>Fodder plan</b>${lvTxt(p)?` <span class="bsmp">Catch ${lvTxt(p)}</span>`:''}<ul>${items}</ul>
   <div class="bcl"><b>Starting route</b> · ${totals(bv)}<br><b>Final route</b> · ${totals(p.sc)}<br>
   ${dl.length?`Estimated change for ${DISP(P(pl.goal)[0])} · ${dl.map(([n,v])=>`${v>0?'+':'&minus;'}${Math.abs(v)} ${n}`).join(', ')}. `:''}
   Training EXP excludes the final Digimon. Missed groups cover Ultimate and Mega moves skipped by early DNA.</div>
   ${wi}${hold.length?`<div class="bcl bhold">${hold.join(' ')}</div>`:''}
   <div class="bcl">Fodder steps are marked <span class="brole brlf">Fodder</span> below. A <b>twin</b> requires a second copy of the same build. Its partners and training are included in the totals.</div></div>`};
  const mkTXT=p=>{const b=p.sc;let BS=null;try{BS=SS.sum(b.c,b.q)}catch(e){}const F2=FS||fs.st,B2=BS||b.st;
   const dd=(x,y,u)=>{const d=Math.round(y-x);return d?`${d>0?'+':'&minus;'}${Math.abs(d)} ${u}`:''};
   const gain=[SLV?'':dd(fs.ml,b.ml,'Max level'),...NMS.map((n,i)=>dd(F2[i],B2[i],n)),dd(fs.q,b.q,'Quality')].filter(Boolean);
   const more=[b.dna-fs.dna?`${Math.abs(b.dna-fs.dna)} ${b.dna>fs.dna?'more':'fewer'} DNA`:'',b.evo-fs.evo?`${Math.abs(b.evo-fs.evo)} ${b.evo>fs.evo?'more':'fewer'} level-up${Math.abs(b.evo-fs.evo)==1?'':'s'}`:'',b.cat-fs.cat?`${Math.abs(b.cat-fs.cat)} ${b.cat>fs.cat?'more':'fewer'} to get`:'',Math.abs(b.xp-fs.xp)>=1000?`about ${fmt(Math.round(Math.abs(b.xp-fs.xp)/1000)*1000)} ${b.xp>fs.xp?'more':'less'} training EXP`:''].filter(Boolean);
   const row=(n,a,c,hi)=>{const d=Math.round(c-a);return `<tr${hi?' class="bsmhi"':''}><td>${n}</td><td>${typeof a==='number'?fmt(a):a}</td><td>${typeof c==='number'?fmt(c):c}</td><td class="${d>0?'qxup':d<0?'qxdn':''}">${typeof a==='number'&&d?(d>0?'+':'&minus;')+Math.abs(d):''}</td></tr>`};
   const tbl=`<table class="bsmtb"><thead><tr><th></th><th>Fewest steps</th><th>Best stats</th><th></th></tr></thead><tbody>${row('Max level',fs.ml,b.ml,PRIO==='ml')}${SLV?`<tr><td colspan="4" class="bcl"><b>Stats at Lv ${SLV}</b>${Math.min(fs.ml,b.ml)<SLV?' (or at Max level, if that&rsquo;s lower)':''}</td></tr>`:''}${NMS.map((n,i)=>row(n,F2[i],B2[i],PIX.includes(i)&&PRIO!=='bal')).join('')}${row('Quality',fs.q,b.q)}${row('DNA Digivolves',fs.dna,b.dna)}${row('Level-ups',fs.evo,b.evo)}${row('Training EXP',fmt(fs.xp),fmt(b.xp))}${row('Digimon to get',fs.cat,b.cat)}</tbody></table>`;
   const bn=BNEW?`<div class="bcl bsmn"><b>Build a new one:</b> Digimon you already have on ${DISP(tk)}&rsquo;s line aren&rsquo;t used${val(b)<fv-0.002?`, and <b>the one you can level up now ends stronger</b> than this new build`:''}.</div>`:'';

   return `<div class="bsmc"><span class="bsmp">${PNM}${SLV?` at Lv ${SLV}`:''}</span>${bn}${weakW(B2,b.ml)}<br>Compared with Fewest steps &middot; ${gain.length?gain.join(', '):'No change at the displayed precision'}${more.length?` &middot; ${more.join(', ')}`:''}.`+fcard(p)+
    `<details class="bsmd"><summary>Compare the two routes</summary>${tbl}<p class="bcl">Stats use average growth and the training stops shown for each route. Training EXP excludes the final Digimon. When ranking plans, the calculator discounts training beyond your Main&rsquo;s growth window.</p>${b.cat?`<p class="bcl">After catching the listed Digimon, add them to your DigiBank and <button type="button" class="qbtn" data-k="smre">Recheck with my DigiBank</button></p>`:''}</details></div>`};
  const TXTS=PLANS.map(mkTXT);
  // put the catch level right where players look: the "get" cards and the shopping list
  const markCL=p=>{if(p&&p.mins)markCLv(p.mins)};
  const SV={f:FAST0};PLANS.forEach((p,i)=>SV['b'+i]=p);
  const tagOf=p=>`<div class="bcl bsmn"><b>Best stats route</b> (${PNM}${PLANS.length>1?', '+p.n:''}).${lvTxt(p)?` Catch ${lvTxt(p)}.`:''}</div>`;
  SMSW=w=>{const o=SV[w]||SV.f;restS2(o.st);show(o.pl);if(w==='f')markCLv(CLFM);if(w!=='f'){markF(o.F);markCL(o);if(LAST){LAST.qn=QNB+tagOf(o);LAST.sm={p:PRIO,f:o.F?[...o.F]:[]}}}out.insertAdjacentHTML('afterbegin',bar(w,w==='f'?fewSummary:TXTS[+w.slice(1)]));if(QNOTE){const sm=out.querySelector('.bcsum');if(sm)sm.insertAdjacentHTML('afterend',QNOTE)}};
  {const p=PLANS[DEF];restS2(p.st);show(p.pl);markF(p.F);markCL(p);if(LAST){LAST.qn=QNB+tagOf(p);LAST.sm={p:PRIO,f:p.F?[...p.F]:[]}}out.insertAdjacentHTML('afterbegin',bar('b'+DEF,TXTS[DEF]))}
 }
 let LAST=null,CSADD={},CSGOT={},CSOK={},PENDFILL=null;// CSGOT: every copy you added for a step. CSOK: the ones that count together
 // CSADD: "I got it" presses per catch step of the route you're on (steps that need several copies)
 // Diagram: click and hold to drag it around (mouse only; touch screens already swipe). Sideways moves the diagram, up and down moves the page.
 {let D=null;
  out.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;const t=e.target.closest('.bxtree');if(!t||e.target.closest('button,a,input,select,label,summary,.dg'))return;
   D={t,x:e.clientX,y:e.clientY,sl:t.scrollLeft,moved:false,id:e.pointerId}});
  window.addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;
   if(!D.moved){if(Math.abs(dx)+Math.abs(dy)<5)return;D.moved=true;D.t.classList.add('bxdrag');try{D.t.setPointerCapture(D.id)}catch(_){}}
   D.t.scrollLeft=D.sl-dx;if(dy){window.scrollBy(0,-dy);D.y=e.clientY}e.preventDefault()});
  const end=e=>{if(!D||(e&&e.pointerId!==D.id))return;const m=D.moved;D.t.classList.remove('bxdrag');D=null;
   // a drag isn't a click: don't open what was under the mouse when it's let go
   if(m){const k=ev=>{ev.stopPropagation();ev.preventDefault()};window.addEventListener('click',k,{capture:true,once:true});setTimeout(()=>window.removeEventListener('click',k,{capture:true}),0)}};
  window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)}
 out.addEventListener('click',e=>{const nb=e.target.closest('.bnoc');if(nb){NOCK.add(nb.dataset.k);nockRen();store();ACTIVE_SAVE=null;solve();return}const ft=e.target.closest('.bxft');if(ft){const n=ft.closest('.bxn');const o=n.classList.toggle('bxfold');ft.setAttribute('aria-expanded',String(!o));ft.textContent=ft.textContent.replace(/^(Show|Hide)/,o?'Show':'Hide');return}const b=e.target.closest('button[data-sm]');if(b&&SMSW&&!solve._pend&&!CUR){SMSW(b.dataset.sm);return}const r=e.target.closest('button[data-k="smre"]');if(r){ACTIVE_SAVE=null;solve()}});
 // Diagram: a "Done" button on every step you can do right now, one per path, so you can work on several paths at once.
 // A step is ready when every step it's made from is done (Digimon you have or catch don't count as steps).
 const stepLi=s=>{const c=out.querySelector('.bcs li:not(.isdone) .bdck[data-s="'+s+'"]');return c?c.closest('li'):null};
 const leftOf=li=>{if(!li)return 1;if(li._left!=null)return li._left;const m=li.querySelector('.k')&&li.querySelector('.k').textContent.match(/×(\d+)/);return m?+m[1]:1};
 const doneTxt=li=>{const l=leftOf(li),n=(()=>{const m=li&&li.querySelector('.k')&&li.querySelector('.k').textContent.match(/×(\d+)/);return m?+m[1]:1})();return l<n?`Done, update my Digimon (${l} more to do)`:'Done, update my Digimon'};
 function readySteps(){if(!LAST||!LAST.how)return [];const how=LAST.how,isStep=x=>how[x]&&(how[x].t=='evo'||how[x].t=='dna');
  return [...out.querySelectorAll('.bcs li:not(.isdone) .bdck[data-s]')].map(c=>c.dataset.s).filter((s,i,a)=>a.indexOf(s)===i&&isStep(s)).filter(s=>{const h=how[s],ins=h.t=='dna'?[h.a,h.b]:[h.from];return ins.every(x=>!isStep(x)||DONE.has(x))})}
 // the Steps list keeps one Done button, on its first step that isn't done yet
 function fixListDone(G){out.querySelectorAll('.bgonew').forEach(x=>x.remove());const lis=[...out.querySelectorAll('.bcs li:not(.isdone)')].filter(li=>!li.classList.contains('bfgrp')&&li.querySelector('.bdck'));lis.forEach((li,i)=>{const bs=li.querySelectorAll('.bdone');if(i>0){bs.forEach(x=>x.remove());return}
  // a Digimon it needs was deleted from your list: a note instead of the button
  const gi=G?goneIns(li.querySelector('.bdck').dataset.s,G):[];if(gi.length){bs.forEach(x=>x.remove());const st=li.querySelector('.bstep');if(st)st.insertAdjacentHTML('beforeend',`<div class="bwarn bgonew">${goneTxt(gi)}</div>`);return}
  if(!bs.length){const st=li.querySelector('.bstep');if(st)st.insertAdjacentHTML('beforeend',`<button class="qbtn bdone" type="button" data-s="${li.querySelector('.bdck').dataset.s}">${doneTxt(li)}</button>`)}})}
 // grey out what's already made: a step ticked done (every copy), or one copy you pressed Done on; its parents are marked used
 function paintDone(){const tr=out.querySelector('.bxtree');if(!tr||!LAST)return;const od=LAST.odone||new Set(),dn=c=>!!c&&(DONE.has(c.dataset.s)||od.has(c.dataset.p));
  tr.querySelectorAll('.bxcard').forEach(c=>{const k=c.parentElement&&c.parentElement.parentElement,pc=k&&k.classList.contains('bxkids')?k.parentElement.querySelector(':scope>.bxcard'):null;c.classList.toggle('bxdone',dn(c));c.classList.toggle('bxused',dn(pc))})}
 function markNext(){const G=goneOf();fixListDone(G);paintDone();goneMark(G);const tr=out.querySelector('.bxtree');if(!tr)return;tr.querySelectorAll('.bxdn,.bxdnw').forEach(x=>x.remove());tr.querySelectorAll('.bxnext').forEach(x=>x.classList.remove('bxnext'));
  const how=LAST.how,hv=LAST.have||{},isStep=x=>how[x]&&(how[x].t=='evo'||how[x].t=='dna'),cnt=x=>((hv[x]&&hv[x].rows)||[]).filter(r=>r.isConnected).length;
  readySteps().forEach(ns=>{const c=[...tr.querySelectorAll('.bxcard')].find(c=>c.dataset.s===ns&&!c.classList.contains('bxdone'));if(!c)return;
   const gi=goneIns(ns,G);if(gi.length){c.insertAdjacentHTML('afterend',`<div class="bxdnw">${goneTxt(gi)}</div>`);return}
   // a step that still needs a Digimon you haven't added (a catch) gets a note instead of a button
   const h=how[ns],ins=h.t=='dna'?[h.a,h.b]:[h.from],miss=[...new Set(ins.filter(x=>!isStep(x)&&cnt(x)<ins.filter(y=>y===x).length))];
   if(miss.length){c.insertAdjacentHTML('afterend',`<div class="bxdnw">First get ${miss.map(x=>DISP(LAST.P(x)[0])).join(' and ')} and add ${miss.length>1?'them':'it'} with &ldquo;I got it&rdquo;.</div>`);return}
   c.classList.add('bxnext');c.insertAdjacentHTML('afterend',`<button class="qbtn bxdn" type="button" data-s="${ns}" data-p="${c.dataset.p||''}">${doneTxt(stepLi(ns))}</button>`)})}
 // ---- Digimon of the route on screen that were deleted from your list: the route stays, they show as missing ----
 // Deleted: gone from the list and not used up by a step you did. You can't remove a live DigiBank row (_bk) from the list yourself: only switching off
 // Use my DigiBank or Use in DNA Chain takes it out, and then it's still in your DigiBank, so it isn't deleted. Any other row you remove is.
 function isDel(r){return !!r&&!r.isConnected&&!r._done&&(!r._bk||!!r._gone||!r._bid||!(window.DWB&&DWB.get().some(x=>x.id===r._bid)))}
 // key -> m: how many are missing, n: how many the steps still to do need, ck: got for a "Get" step, u: how many a done step already used
 function goneOf(){const G={};if(!LAST||!LAST.how||!LAST.have||!LAST.occ)return G;const how=LAST.how,occ=LAST.occ,od=LAST.odone||new Set(),at={};
  Object.keys(occ).forEach(x=>(occ[x]||[]).forEach(p=>{at[p]=x}));const used=q=>{const p=q.slice(0,-1);return od.has(p)||DONE.has(at[p])};
  Object.keys(LAST.have).forEach(k=>{const o=LAST.have[k],h=how[k];if(!o||!h||h.t==='catch'||!occ[k])return;const rs=o.rows||[],del=(o.gn||0)+rs.filter(isDel).length;if(!del)return;
   // a Digimon a done step made only counts where it was made; the goal isn't needed by any step
   const Q=occ[k].filter(q=>q!==''),mk=h.t!=='have',L=Q.filter(q=>(!mk||DONE.has(k)||od.has(q))&&!used(q)),m=Math.min(del,L.length-rs.filter(r=>r.isConnected).length);
   // g: how many of the missing ones are copies got for the "Get" step (ckr lists them; without ckr every copy is one when ck is set)
   const dg=o.ckr?(o.gk||0)+rs.filter(r=>isDel(r)&&o.ckr.includes(r)).length:null,g=dg==null?(o.ck?m:0):Math.min(dg,m);
   if(m>0)G[k]={m,n:L.length,ck:o.ck&&g>0?o.ck:null,g,u:Q.filter(used).length}});
  return G}
 function goneIns(s,G){const h=LAST&&LAST.how&&LAST.how[s];if(!h)return [];return [...new Set((h.t=='dna'?[h.a,h.b]:h.t=='evo'?[h.from]:[]).filter(x=>G[x]))]}
 function goneTxt(L){return `${L.map(x=>`<b>${DISP(LAST.P(x)[0])}</b>`).join(' and ')} ${L.length>1?'are':'is'} missing from your list. Add ${L.length>1?'them':'it'} back, or press <button type="button" class="qbtn" data-k="refind">Find Route</button> for a new route.`}
 // the "missing" badges and the note at the top (worked out again after every change, so an Undo brings "yours" back)
 function goneMark(G){out.querySelectorAll('.bgone').forEach(b=>{if(b.dataset.y)b.insertAdjacentHTML('beforebegin',yb);b.remove()});
  if(!Object.keys(G).some(k=>LAST.have[k]&&LAST.have[k].mn))out.querySelectorAll('.bgonec').forEach(x=>x.remove());
  const ks=Object.keys(G);let nt=out.querySelector('.bcgone');if(!ks.length){if(nt)nt.remove();return}
  const put=(c,lab)=>{const y=[...c.querySelectorAll('.bcy')].find(z=>z.textContent==='yours'),h=`<span class="bdpb bgone"${y?' data-y="1"':''}>${lab}</span>`;if(y){y.insertAdjacentHTML('beforebegin',h);y.remove()}else{const d=c.querySelector('.dg');if(d)d.insertAdjacentHTML('afterend',h)}};
  const tr=out.querySelector('.bxtree');
  ks.forEach(k=>{const g=G[k];
   // Steps: the cards of steps still to do, and the card of the step that made it
   out.querySelectorAll('.bmon[data-gs]').forEach(c=>{if(c.dataset.gs!==k)return;const li=c.closest('li');if(li&&li.classList.contains('isdone')&&!c.classList.contains('bres'))return;put(c,g.n>1?`${g.m} of ${g.n} missing`:'missing')});
   // Diagram: one card per copy, the ones whose own Digimon is gone first
   if(tr){const has=c=>{const r=(LAST.made||{})[c.dataset.p]||(LAST.row||{})[c.dataset.p];return r&&r.isConnected?1:0};[...tr.querySelectorAll('.bxcard')].filter(c=>c.dataset.s===k&&!c.classList.contains('bxused')).sort((a,b)=>has(a)-has(b)).slice(0,g.m).forEach(c=>put(c,'missing'))}});
  const many=ks.length>1||G[ks[0]].m>1,t=`<b>Missing from your list:</b> ${ks.map(k=>E_(DISP(LAST.P(k)[0]))+(G[k].n>1?` (${G[k].m} of ${G[k].n})`:'')).join(', ')}. The route stays the same. Add ${many?'them':'it'} back to do the steps that need ${many?'them':'it'}, or press <button type="button" class="qbtn" data-k="refind">Find Route</button> for a new route.`;
  if(!nt){out.insertAdjacentHTML('afterbegin','<div class="bwarn bcgone"></div>');nt=out.querySelector('.bcgone')}if(nt.dataset.t!==t){nt.innerHTML=t;nt.dataset.t=t}}
 // After your list changed: a Digimon that came back takes its place in the route again, and a copy got for a "Get" step opens that step again.
 // A search running for the route on screen is left alone; a background check is waited for.
 // OWNR: copies you owned from the start that count for a "Get" step opened again (they were grouped with a got copy); they never count as got
 let REOPEN=null;const GTRIED=new WeakSet(),OWNR=new WeakSet();
 function goneCheck(){if(!LAST||!LAST.goal||!LAST.how||!LAST.have||solve._pend||CUR&&!PROBE)return false;const how=LAST.how;
  // back again (Undo in your DigiBank, or Use my DigiBank switched on again): a new row with the same DigiBank ID
  const rk=Object.keys(LAST.have).filter(k=>how[k]),inR=new Set();rk.forEach(k=>(LAST.have[k].rows||[]).forEach(r=>inR.add(r)));
  const byB=new Map([...own.querySelectorAll('.bcrow')].filter(r=>r._bid&&!inR.has(r)).map(r=>[r._bid,r])),sw=new Map();
  if(byB.size)rk.forEach(k=>{const o=LAST.have[k];if(!o.rows)return;o.rows=o.rows.map(d=>{if(d.isConnected||d._done)return d;const n=byB.get(d._gone||d._bid);if(!n)return d;byB.delete(n._bid);sw.set(d,n);if(OWNR.has(d))OWNR.add(n);inR.add(n);if(d.classList.contains('bused'))n.classList.add('bused');return n})});
  if(sw.size){const f=r=>sw.get(r)||r;rk.forEach(k=>{const o=LAST.have[k];if(o.ckr)o.ckr=o.ckr.map(f)});[LAST.row,LAST.made].forEach(M=>{if(M)Object.keys(M).forEach(p=>{if(M[p])M[p]=f(M[p])})});[CSOK,CSGOT].forEach(M=>Object.keys(M).forEach(x=>{if(Array.isArray(M[x]))M[x]=M[x].map(f)}))}
  // only with the settings the route was shown with (otherwise nothing is worked out again: it shows as missing)
  // and never while the route's Main is out of your list: that would end in the "Your saved Main is missing" message and clear the route
  const G=goneOf();let same=false;try{same=LAST.ss!=null&&sigSet()===LAST.ss}catch(e){}const noMain=rk.some(k=>LAST.have[k].mn&&!(LAST.have[k].rows||[]).some(r=>r.isConnected)),can=same&&!LAST.mk&&!noMain;
  // a copy got for a "Get" step was deleted: show the route again with that step open, as after a refresh
  const D=[];if(can)Object.keys(G).forEach(k=>{const g=G[k];if(!g.ck||g.u||how[k].t!=='have')return;const ckr=LAST.have[k].ckr;(LAST.have[k].rows||[]).forEach(r=>{if(isDel(r)&&!GTRIED.has(r)&&(!ckr||ckr.includes(r)))D.push(r)})});
  // that copy is back (Undo): the step is complete again
  const B=can&&REOPEN?REOPEN.filter(r=>r.isConnected&&!inR.has(r)||[...own.querySelectorAll('.bcrow')].some(z=>z._bid&&z._bid===(r._gone||r._bid)&&!inR.has(z))):[];
  if(D.length||B.length){if(CUR){clearTimeout(goneCheck._t);goneCheck._t=setTimeout(staleCheck,800)}
   else{const rd=routeData();if(rd){D.forEach(r=>GTRIED.add(r));B.forEach(r=>GTRIED.delete(r));REOPEN=[...(REOPEN||[]).filter(r=>!B.includes(r)),...D];solve(undefined,{...rd,src:LAST.src||null,rp:1},LAST.mk?{make:true}:undefined);return true}}}
  if(sw.size||Object.keys(G).length||out.querySelector('.bgone,.bcgone,.bgonew'))markNext();return false}
 out.addEventListener('click',e=>{const b=e.target.closest('.bxdn');if(!b)return;const s=b.dataset.s,li=stepLi(s);if(!li)return;
  let d=li.querySelector('.bdone');if(!d){li.querySelector('.bstep').insertAdjacentHTML('beforeend',`<button class="qbtn bdone" type="button" data-s="${s}">${doneTxt(li)}</button>`);d=li.querySelector('.bdone')}
  const tr=out.querySelector('.bxtree'),sx=tr?tr.scrollLeft:0,sy=window.scrollY,w0=out.querySelector('.bcw');
  if(b.dataset.p!=null)d.dataset.p=b.dataset.p;d.click();markNext();
  // stay where you are in the diagram
  if(out.dataset.v==='d'){window.scrollTo({top:sy,behavior:'instant'});const t2=out.querySelector('.bxtree');if(t2)t2.scrollLeft=sx;
   const w1=out.querySelector('.bcw');if(w1&&w1!==w0){const nb=t2&&t2.querySelector('.bxdn[data-s="'+s+'"]');if(nb)nb.insertAdjacentHTML('afterend',`<div class="bxdnw">${w1.innerHTML}</div>`)}}});
 // Find always plans a new chain, so every followed saved chain keeps its Digimon. Its steps start not done: steps ticked in an older
 // chain must not mark a new chain's step that happens to be the same Digimon (a saved chain keeps its own done steps)
 document.getElementById('bcgo').onclick=()=>{ACTIVE_SAVE=null;VAR=null;TABS=null;SMPICK=null;DONE=new Set();ODN=new Set();solve()};
 document.getElementById('bcmk').onclick=()=>{solve('make');out.scrollIntoView({block:'nearest'})};
 out.addEventListener('click',e=>{const b=e.target.closest('.bmkc');if(!b)return;T.value=b.dataset.k;ANY.checked=false;DONE=new Set();ODN=new Set();store();LAST=null;VW.hidden=true;
  // "Or a step at a time" (under a stopped search): only set the target, as before
  if(b.classList.contains('btgt')){out.innerHTML=`<div class="bcl" style="padding:8px 0">Target set to <b>${b.dataset.k}</b>. Press <b>Find Route</b> to search.</div>`;T.scrollIntoView({block:'center'});return}
  // from "What can I make right now?": show the route the list promised, with the list's rules, just this once (your settings stay as they are)
  ACTIVE_SAVE=null;solve(undefined,undefined,{make:true,main:MKMAIN,mu:true});out.scrollIntoView({block:'nearest'})});
 out.addEventListener('click',e=>{const b=e.target.closest('[data-mkm]');if(!b)return;MKMAIN=b.dataset.mkm==='1';try{localStorage.setItem('dw2-mkmain',MKMAIN?'1':'0')}catch(x){}solve('make');out.scrollIntoView({block:'nearest'})});
 VW.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;VIEW=b.dataset.v;try{localStorage.setItem('dw2-bcview',VIEW)}catch(x){}VW.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));out.dataset.v=VIEW});
 VW.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.v===VIEW));
 out.addEventListener('change',e=>{const c=e.target.closest('.bdck');if(!c)return;const x=c.dataset.s,li=c.closest('li');if(c.checked)DONE.add(x);else{DONE.delete(x);[...ODN].forEach(y=>{if(y.startsWith(x+'@'))ODN.delete(y)});if(LAST&&LAST.occ&&LAST.occ[x])LAST.occ[x].forEach(q=>LAST.odone.delete(q));delete li._left}li.classList.toggle('isdone',c.checked);store();if(typeof pjKeep=='function')pjKeep(true);if(LAST)markNext()});
 // saved chains
 const E_=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let ACTIVE_SAVE=null;const RESOK=document.getElementById('bcresok');
 // each row's id for saving a route: its DigiBank id, or its place among the rows that aren't in the DigiBank
 function rowIds(){const m=new Map();let t=0;own.querySelectorAll('.bcrow').forEach(r=>m.set(r._bid?'b'+r._bid:'t'+(t++),r));return m}
 function routeData(){if(!LAST||!LAST.goal||solve._pend||(CUR&&!PROBE))return null;const ids=new Map();rowIds().forEach((r,k)=>ids.set(r,k));const hv={},G=goneOf();
  // ck and gn (added later, older saves have neither): got for a "Get" step, and how many copies are missing from your list
  // ckr and gk (added later still, only on a group that mixes got copies with one you owned): the got copies, and how many of them are missing
  Object.keys(LAST.have).forEach(k=>{const o=LAST.have[k];hv[k]={n:o.n,lv:o.lv,ml:o.ml,mu:o.mu,mn:o.mn,fz:o.fz,q:o.q,s:o.s,ck:o.ck,gn:G[k]?G[k].m:undefined,r:(o.rows||[]).filter(r=>r.isConnected&&ids.has(r)).map(r=>ids.get(r)),...(o.ckr?{ckr:o.ckr.filter(r=>r.isConnected&&ids.has(r)).map(r=>ids.get(r)),gk:G[k]?G[k].g:undefined}:{})}});
  // co (added later): copies you owned that count for a "Get" step opened again
  const o={g:LAST.goal,how:LAST.how,hv,qn:LAST.qn||''};{const cg={},co={};Object.keys(CSOK).forEach(x=>{if(LAST.how[x]?.t!=='catch')return;const L=CSOK[x].filter(r=>r.isConnected&&ids.has(r)),l=L.map(r=>ids.get(r)),w=L.filter(r=>OWNR.has(r)).map(r=>ids.get(r));if(l.length)cg[x]=l;if(w.length)co[x]=w});if(Object.keys(cg).length)o.cg=cg;if(Object.keys(co).length)o.co=co}if(LAST.mk)o.mk=1;if(LAST.sm)o.sm=LAST.sm;if(LAST.tc)o.tc=LAST.tc;if(LAST.tl)o.tl=LAST.tl;if(LAST.sel)o.sel=LAST.sel;return o}
 function usedIds(){return [...own.querySelectorAll('.bcrow.bused')].map(r=>r._bid).filter(Boolean)}
 function pjKeep(merge){if(!ACTIVE_SAVE)return;const P=pjGet();if(!P[ACTIVE_SAVE])return;P[ACTIVE_SAVE].d=snap();{const rd=routeData();if(rd&&LAST&&LAST.src===ACTIVE_SAVE)P[ACTIVE_SAVE].r=rd}const k=new Set(merge?P[ACTIVE_SAVE].res||[]:[]);usedIds().forEach(i=>k.add(i));P[ACTIVE_SAVE].res=[...k];pjSet(P)}
 const pjRaw=()=>{try{return JSON.parse(localStorage.getItem('dw2-bc-proj')||'{}')||{}}catch(e){return {}}},pjPut=o=>{try{localStorage.setItem('dw2-bc-proj',JSON.stringify(o))}catch(e){}};
 
 // Older versions switched Follow on by themselves at every save (fo without foU): those only count once steps are ticked.
  const pjFo=(p=>!!p&&!!p.fo&&(!!p.foU||((p.d&&p.d.done)||[]).length>0)),pjFoOf=o=>pjFo(o)?{fo:true,foU:1}:{fo:false};
 window.__bcRes=()=>resExcl();function resExcl(){const S=new Set();if(!window.DWB||(RESOK&&RESOK.checked))return S;const P=pjRaw();Object.keys(P).forEach(n=>{if(n!==ACTIVE_SAVE&&pjFo(P[n]))(P[n].res||[]).forEach(i=>S.add(i))});own.querySelectorAll('.bcrow').forEach(r=>{if(r._bid&&(r.querySelector('.bmn').checked||r.querySelector('.bmu').checked))S.delete(r._bid)});return S}
 function leftNote(){const ex=resExcl();if(!ex.size)return '';const P=pjRaw(),hit=[];own.querySelectorAll('.bcrow').forEach(r=>{if(r._bid&&ex.has(r._bid)&&!r.querySelector('.bnu').checked){const plan=Object.keys(P).find(n=>pjFo(P[n])&&n!==ACTIVE_SAVE&&(P[n].res||[]).includes(r._bid));hit.push(`${E_(r.querySelector('.bnm').value||'Digimon')} (${E_(plan||'another plan')})`)}});if(!hit.length)return '';return `<div class="bcw"><b>${hit.length} Digimon left out</b> because the plans you follow use them: ${hit.join(', ')}. Tick <b>Use reserved Digimon</b> under <b>Use my DigiBank</b> to let the search use them.</div>`}
 if(RESOK){try{RESOK.checked=localStorage.getItem('dw2-bcresok')==='1'}catch(e){}RESOK.addEventListener('change',()=>{try{localStorage.setItem('dw2-bcresok',RESOK.checked?'1':'0')}catch(e){}})}
 let PJM={};const PJK='dw2-bc-proj',pjGet=()=>{try{return JSON.parse(localStorage.getItem(PJK)||'{}')||{}}catch(e){return PJM}},pjSet=o=>{PJM=o;try{localStorage.setItem(PJK,JSON.stringify(o))}catch(e){}};
 const PM=document.getElementById('bcpm'),PLs=document.getElementById('bcpl'),pmsg=m=>{PM.textContent=m;clearTimeout(PM._t);PM._t=setTimeout(()=>{PM.textContent=""},6000)};
 const enc64=o=>'c1-'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))),dec64=c=>{try{c=c.trim();if(!c.startsWith('c1-'))return null;return JSON.parse(decodeURIComponent(escape(atob(c.slice(3)))))}catch(e){return null}};
 const applySnap=o=>{own.innerHTML='';(o.rows&&o.rows.length?o.rows:[['','','','']]).forEach(addRow);restoreSettings(o);window.__bcDl?.();if(typeof o.dw==='boolean')window.__bcDw?.(o.dw);if(window.__bcLoad)__bcLoad(o);store();LAST=null;VW.hidden=true;if(window.__bcUsed)__bcUsed(null);out.innerHTML=T.value||routeRules().any?'<div class="bcl" style="padding:8px 0">Press <b>Find Route</b> to plan this chain.</div>':''};
 // A bank-code import creates local IDs. A legacy chain only tells us
 // the species behind each old ID, never which physical copy to use.
 function chainBankRows(list,manual){
   const room=Math.max(0,BCMAX-manual);
   if(list.length<=room)return list;
   const keep=new Set(list.slice().sort((a,b)=>((b.dp||0)-(a.dp||0))||((b.ml||b.lv||0)-(a.ml||a.lv||0))).slice(0,room));
   return list.filter(x=>keep.has(x));
 }
 // Marks that couldn't be loaded stay on screen until the next search.
 const noteLeft=text=>{if(!text)return;const d=document.createElement('div');d.className='bcw bcleft';d.textContent=text;out.prepend(d)};
 function confirmBankRoles(o,load,hasRoute=false){
   if(!o.ub)return load(o,false);
   const labels={mains:'Main',pins:'Must use',fods:'Fodder',skips:'Don’t use'};
   const roles=new Map();
   for(const [key,label] of Object.entries(labels)){
     if(!Array.isArray(o[key]??[]))return pmsg('Invalid chain roles. Check the code and try again.');
     for(const id of o[key]||[]){
       if(typeof id!=='string'||!id)return pmsg('A DigiBank role has no ID. Check the chain code.');
       if(!roles.has(id))roles.set(id,[]);
       roles.get(id).push(label);
     }
   }
   if(!roles.size)return load(o,false);
   const bank=window.DWB?.get()||[];
   const list=chainBankRows(bank.filter(x=>x.use!==false),o.rows.filter(r=>r?.[0]).length);
   const names=new Map(String(o.bs||'').split('|').map(s=>s.split('=')));
   const linked=new Set(list.filter(x=>roles.has(x.id)).map(x=>x.id));
   const missing=[...roles.keys()].filter(id=>!linked.has(id));
   if(!missing.length)return load(o,false);
   const snapshot=JSON.stringify(bank),SKIP='skip',nameOf=id=>names.get(id)||bank.find(x=>x.id===id)?.n;
   // A "Don't use" mark can go by itself only when nothing it could apply to is available here.
   const harmless=missing.filter(id=>roles.get(id).every(r=>r===labels.skips)&&nameOf(id)&&!list.some(x=>x.n===nameOf(id)));
   for(const id of harmless)missing.splice(missing.indexOf(id),1);
   // "Don't use" marks only matter for a new search. When nothing else is missing, a saved route and its ticks still fit, so they stay.
   const marksOnly=hasRoute&&[...missing,...harmless].every(id=>roles.get(id).every(r=>r===labels.skips));
   const without=(chosen=new Map())=>{
     const next={...o,...(marksOnly?{}:{done:[],od:[]}),bs:bank.map(x=>x.id+'='+x.n).sort().join('|')},gone=new Set(harmless);
     for(const [id,to] of chosen)if(to===SKIP)gone.add(id);
     for(const key of Object.keys(labels))next[key]=(o[key]||[]).filter(id=>!gone.has(id)).map(id=>chosen.get(id)||id);
     return next;
   };
   const cleared=!marksOnly&&(o.done?.length||o.od?.length)?' Previous step checkmarks were cleared.':'';
   const plural=(list)=>[...new Set(list.map(nameOf))].join(', ');
   if(!missing.length)return load(without(),true,`Left out “Don’t use” for ${plural(harmless)}: you have none available.`+cleared,marksOnly);
   const effect={Main:'The setup loads without a Main. Pick your own before you search, or the route won’t keep a Main’s Quality and moves.',
     'Must use':'The route won’t have to include it.',Fodder:'It isn’t marked as Fodder.','Don’t use':'A search may use any Digimon like it.'};
   const dialog=document.createElement('dialog');
   dialog.id='bcMatches';dialog.setAttribute('aria-labelledby','bcMatchTitle');
   dialog.innerHTML=`<h3 id="bcMatchTitle">Confirm DigiBank matches</h3>
     <p>This setup marks Digimon that aren’t in your DigiBank. For each one, choose your own copy or skip the mark. Numbers follow DigiBank order.</p>
     ${harmless.length?'<p class="bcl bcmfree"></p>':''}<div class="bcmlist"></div><p class="bcmstatus" role="status"></p>
     <div class="bcmactions"><button class="qbtn" type="button" data-match="cancel">Cancel</button>
     <button class="qbtn" type="button" data-match="skip">Skip everything not chosen</button>
     <button class="qbtn" type="button" data-match="confirm">Confirm and load</button></div>`;
   if(harmless.length)dialog.querySelector('.bcmfree').textContent=`“Don’t use” is left out for ${plural(harmless)}, because you have none available.`;
   const box=dialog.querySelector('.bcmlist'),status=dialog.querySelector('.bcmstatus');
   const confirm=dialog.querySelector('[data-match=confirm]'),cancel=dialog.querySelector('[data-match=cancel]'),skipAll=dialog.querySelector('[data-match=skip]');
   const fields=[],byId=new Map(list.map(x=>[x.id,x])),positions=new Map(bank.map((x,i)=>[x.id,i+1]));
   for(const id of missing){
     const name=nameOf(id),off=bank.find(x=>x.id===id&&x.use===false);
     const matches=name?list.filter(x=>!linked.has(x.id)&&x.n===name):[];
     const row=document.createElement('div'),label=document.createElement('label'),select=document.createElement('select'),info=document.createElement('p');
     label.textContent=roles.get(id).join(' + ')+' · '+(name||'Unknown Digimon');
     select.id='bcMatch'+fields.length;label.htmlFor=select.id;
     info.id=select.id+'Info';select.setAttribute('aria-describedby',info.id);
     if(matches.length!==1)select.add(new Option(matches.length?'Choose a copy or skip…':off?'Yours has “Use in DNA Chain” off. Choose…':'You have none available. Choose…',''));
     for(const x of matches)select.add(new Option('#'+positions.get(x.id)+' · '+x.n+' · Lv '+(x.lv??'?')+'/'+(x.ml??'?')+' · Q '+(x.q??'?')+' · DP '+(x.dp??0),x.id));
     select.add(new Option('Skip: load without this mark',SKIP));
     row.append(label,select,info);box.append(row);fields.push({id,select,info});
   }
   function refresh(){
     const taken=new Set(linked);let incomplete=false,repeat=false;
     for(const {id,select,info} of fields){
       if(select.value===SKIP){info.textContent=roles.get(id).map(r=>effect[r]).join(' ');continue}
       const x=byId.get(select.value);
       if(!x){incomplete=true;info.textContent='';continue}
       if(taken.has(x.id))repeat=true;
       taken.add(x.id);
       const stats=['hp','mp','at','df','sp'].map(k=>k.toUpperCase()+' '+(x.st?.[k]??'?'));
       info.textContent=stats.join(' · ')+(x.fav?' · Favourite':'')+' — '+(x.mv?.join(', ')||'No learned moves recorded');
     }
     confirm.disabled=repeat||incomplete;
     skipAll.disabled=!incomplete;
     status.textContent=repeat?'Choose a different copy for each saved Digimon.':
       incomplete?'Choose a copy or skip each one to continue.':
       'Check the matches before loading. Use Find Route to recalculate with these copies.'+(cleared?' Previous step checkmarks will be cleared.':'');
   }
   box.onchange=refresh;
   cancel.onclick=()=>dialog.close();
   dialog.onclose=()=>dialog.remove();
   skipAll.onclick=()=>{for(const {select} of fields)if(!select.value)select.value=SKIP;refresh()};
   confirm.onclick=()=>{
     refresh();if(confirm.disabled)return;
     if(JSON.stringify(window.DWB?.get()||[])!==snapshot){
       dialog.close();pmsg('Your DigiBank changed. Load again to review the new matches.');return;
     }
     const selected=new Map(fields.map(f=>[f.id,f.select.value]));
     const next=without(selected),skipped=fields.filter(f=>f.select.value===SKIP).map(f=>roles.get(f.id).join(' + ')+' · '+(nameOf(f.id)||'Unknown Digimon'));
     const lostMain=!next.mains?.length&&o.mains?.length;
     const left=(skipped.length?'Loaded without: '+skipped.join(', ')+'.':'')+(lostMain?' No Main is set. Mark your own under Your Digimon if you want the route built from it.':'')+cleared;
     dialog.close();load(next,true,left.trim(),marksOnly);
   };
   document.body.append(dialog);refresh();dialog.showModal();
 }
 const pjRen=()=>{const P0=pjGet(),ks=Object.keys(P0).sort((a,b)=>(P0[b].at||0)-(P0[a].at||0));PLs.innerHTML='';
  const IC={c:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',d:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'};
  const ago=t=>{if(!t)return '';const d=new Date(t),now=new Date();return d.toDateString()===now.toDateString()?'today':d.toLocaleDateString(undefined,{month:'short',day:'numeric'})};
  document.getElementById('bcsvn').textContent=ks.length||'';
  ks.forEach(n=>{const o=P0[n],r=document.createElement('div');r.className='bcpr';const tk=o.kind==='build'?(o.b&&o.b.mainK?(CNAME[o.b.mainK]||o.b.mainK):''):o.d.t&&PROP[String(o.d.t).trim().toLowerCase()],pic=tk&&PIC[KEY(tk)],cnt=(o.d.rows||[]).filter(x=>x[0]).length;
   r.innerHTML=`<span class="bcpi">${pic?`<img src="${pic}" alt="">`:'<span>⛓</span>'}</span><span class="bcpx" data-nolink><b></b><small></small></span><button class="qbtn bcfo" data-a="f" type="button" aria-pressed="${pjFo(o)}" title="Keep this plan's DigiBank Digimon out of other searches">${pjFo(o)?'Following ✓':'Follow'}</button><button class="qbtn" data-a="l" type="button">Load</button><button class="qbtn bcpb" data-a="c" type="button" title="Copy chain code" aria-label="Copy chain code">${IC.c}</button><button class="qbtn bcpb" data-a="d" type="button" title="Delete" aria-label="Delete">${IC.d}</button>`;
   r.querySelector('b').textContent=n;r.querySelector('small').textContent=o.kind==='build'?['Build up my Main',o.b&&o.b.label,o.b&&o.b.gens?o.b.gens.length+' generation'+(o.b.gens.length===1?'':'s'):'',ago(o.at)].filter(Boolean).join(' · '):[!o.d.sm&&o.d.any?'Any Digimon with '+(o.d.mv||[]).join(', '):(tk||o.d.t||'No target'),(cnt?cnt+' Digimon':'')+(o.d.ub?(cnt?' + ':'')+'DigiBank':''),o.r&&o.r.mk?'only your Digimon':'',ago(o.at)].filter(Boolean).join(' · ');
   r.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a=='f'){const P=pjGet();if(P[n]){const on=!pjFo(P[n]);P[n].fo=on;P[n].foU=on?1:0;pjSet(P);pjRen();pmsg(P[n].fo?`Following “${n}”. Its DigiBank Digimon are kept out of other searches.`:`Stopped following “${n}”.`)}return}
    if(a=='l'){const cur=pjGet()[n]||o;if(cur.kind==='build'){applySnap(cur.d);ACTIVE_SAVE=n;if(window.__bmLoad)window.__bmLoad(n,cur);pmsg(`Loaded “${n}”. Press Update plan after you import, to work it out from your Main’s stats now.`);return}confirmBankRoles(cur.d,(setup,changedIDs,left,keep)=>{applySnap(setup);noteLeft(left);if(changedIDs&&!keep){ACTIVE_SAVE=null;pmsg('Matches loaded. Find Route recalculates the steps. Save to update the named chain.');return}ACTIVE_SAVE=n;if(cur.r)solve(undefined,{...cur.r,src:n},cur.r.mk?{make:true}:undefined);const now=window.DWB?DWB.get().map(x=>x.id+'='+x.n).sort().join('|'):'';const changed=cur.d.bs!=null&&cur.d.bs!==now&&(cur.d.done||[]).length>0;pmsg(changed?`Loaded “${n}”, but your DigiBank has changed since you saved it, so the steps may not match. Check your Digimon before you start.`:`Loaded “${n}”.`);if(left)document.getElementById('bcpm').textContent+=' '+left},!!cur.r);return}
    if(a=='c'){const c=enc64(o.kind==='build'?Object.assign({},o.d,{bm:o.b}):o.d);const done=()=>pmsg('Chain code copied. Paste it into “Paste a chain code” to load it.');if(navigator.clipboard)navigator.clipboard.writeText(c).then(done).catch(()=>{document.getElementById('bcpc').value=c;document.getElementById('bcpc').select();pmsg('Press Ctrl+C to copy the selected code.')});else{document.getElementById('bcpc').value=c;document.getElementById('bcpc').select();pmsg('Press Ctrl+C to copy the selected code.')}}
    if(a=='d'){if(b.dataset.sure){const P1=pjGet(),old=P1[n];delete P1[n];pjSet(P1);pjRen();pmsg(`Deleted “${n}”.`);if(window.toast)toast(`Deleted “${n}”.`,()=>{const P2=pjGet();P2[n]=old;pjSet(P2);pjRen();pmsg(`Put back “${n}”.`)})}else{b.dataset.sure=1;b.classList.add('sure');b.textContent='Delete?';setTimeout(()=>{if(b.isConnected&&b.dataset.sure){delete b.dataset.sure;b.classList.remove('sure');b.innerHTML=IC.d}},3000)}}};PLs.appendChild(r)});
  if(!ks.length)PLs.innerHTML='<div class="bcpe">No saved chains yet. Name your setup above and press Save.</div>'};
 document.getElementById('bcps').onclick=()=>{if(window.__bcMode==='build'){const b=window.__bmCur&&window.__bmCur();if(!b){pmsg('Make a plan first (step 3), then save it.');return}const ni=document.getElementById('bcpn'),n=ni.value.trim()||b.label||'My Main plan';const P0=pjGet();P0[n]={at:Date.now(),kind:'build',d:snap(),b:JSON.parse(JSON.stringify(b)),...pjFoOf(P0[n]),res:b.res||[]};pjSet(P0);ACTIVE_SAVE=n;ni.value='';pjRen();if(window.__bmSaved)window.__bmSaved(n);pmsg(`Saved “${n}”.`);return}if(solve._pend||(CUR&&!PROBE)){pmsg('Wait for the search to finish, then save.');return}const ni=document.getElementById('bcpn'),n=ni.value.trim()||T.value.trim()||'My chain';const P0=pjGet();P0[n]={at:Date.now(),d:snap(),r:routeData(),...pjFoOf(P0[n]),res:usedIds()};pjSet(P0);ACTIVE_SAVE=n;if(LAST)LAST.src=n;ni.value='';pjRen();pmsg(`Saved “${n}”.`)};
 document.getElementById('bcpi').onclick=()=>{
   const input=document.getElementById('bcpc'),o=dec64(input.value);
   if(!o||!Array.isArray(o.rows)){pmsg('That code didn’t work. Chain codes start with c1-.');return}
   confirmBankRoles(o,(setup,relinked,left)=>{
     ACTIVE_SAVE=null;applySnap(setup);noteLeft(left);
     if(o.bm&&window.__bmLoad)window.__bmLoad(null,{kind:'build',d:setup,b:o.bm});
     input.value='';pmsg(o.bm?'Plan loaded. Save it to keep it in your list.':relinked?'Matches confirmed. Press Find Route to recalculate.':'Chain loaded. Save it to keep it in your list.');
   });
 };
 pjRen();
   // ===== REPORT A PROBLEM =====
  // Keeps what the last search STARTED with (every setting, also hidden ones, the bank and the reservations) and how it ended.
  // It only reads. Nothing is sent anywhere: the player copies the code or saves the file themselves.
  {const RP={cur:null,errs:[],last:null},RKEYS=['dw2-bank','dw2-bc2','dw2-bcresok','dw2-bc-mode','dw2-dl','dw2-bc-dw','dw2-bc-sm','dw2-bc-list','dw2-mkmain','dw2-bm'];
   const plain=v=>JSON.parse(JSON.stringify(v===undefined?null:v,(k,x)=>x instanceof Set?{$set:[...x]}:x instanceof Map?{$map:[...x]}:x));
   const safe=(f,d=null)=>{try{return f()}catch(e){return d}};
   // of the saved plans only the name, the reservations and the dates are needed, not their whole routes
   const plans=()=>safe(()=>{const P=pjRaw(),o={};Object.keys(P).forEach(n=>{o[n]={at:P[n].at,kind:P[n].kind,fo:P[n].fo,res:P[n].res||[]}});return o},{});
   const state=()=>({keys:Object.fromEntries(RKEYS.filter(k=>k!=='dw2-bank').map(k=>[k,safe(()=>localStorage.getItem(k))]).filter(x=>x[1]!=null)),bank:safe(()=>plain(DWB.get())),plans:plans(),snap:safe(()=>plain(snap())),
    order:[...own.querySelectorAll('.bcrow')].map(r=>r._bid||r.querySelector('.bnm').value),save:ACTIVE_SAVE,mode:window.__bcMode||null,sm:window.__bcSM||'',variant:safe(()=>plain(VAR)),reserved:safe(()=>[...resExcl()],[]),resok:!!(RESOK&&RESOK.checked)});
   window.__rpStart=(mode,fix,mkr)=>{RP.errs=[];const o=RP.cur,fresh=o&&LAST&&LAST!==o.last;// the search that made the route now on screen
    const by=fresh?o:o&&o.last===LAST?o.by:null;RP.cur={last:LAST,by:by&&{at:by.at,start:by.start},at:new Date().toISOString(),t0:performance.now(),args:safe(()=>plain([mode,fix,mkr])),start:safe(state),ends:[]}};
   window.__rpEnd=(err,why)=>{if(RP.cur)RP.cur.ends.push({s:+((performance.now()-RP.cur.t0)/1000).toFixed(1),why:why||null,err:err?String(err.stack||err).slice(0,1200):null})};
   window.addEventListener('error',e=>{if(RP.errs.length<10)RP.errs.push(String(e.error&&e.error.stack||e.message).slice(0,800))});
   window.addEventListener('unhandledrejection',e=>{if(RP.errs.length<10)RP.errs.push('promise: '+String(e.reason&&e.reason.stack||e.reason).slice(0,800))});
   // the route on screen as a tree, with the bank Digimon each part uses
   const route=()=>{if(!LAST||!LAST.goal)return null;const walk=(x,p,d)=>{const h=LAST.how[x],n={x,t:h?h.t:'?',q:safe(()=>LAST.qO(x,p)),L:safe(()=>LAST.lvl(x))};
     if(h&&h.t==='have'){const r=LAST.row&&LAST.row[p];if(r)n.id=r._bid||r.querySelector('.bnm').value}
     if(h&&d<150){if(h.t==='evo')n.from=walk(h.from,p+'e',d+1);if(h.t==='dna'){n.a=walk(h.a,p+'a',d+1);n.b=walk(h.b,p+'b',d+1)}}return n};
    return {goal:LAST.goal,q:safe(()=>LAST.qOf(LAST.goal)),tab:safe(()=>LAST.sm)||null,tree:safe(()=>walk(LAST.goal,'',0))}};
   window.__rpRoute=route;
   // the version code: a hash of the code of all scripts in page order; linked files are read again from the very address in their tag.
   // A double-clicked page can't read its files, so it says so. Loading starts when the dialog opens and a click waits 1 second at most,
   // because the clipboard only takes the report shortly after the click.
   let pidP=null;
   const pidLoad=async()=>{if(location.protocol==='file:')return 'opened from a folder';const ac=typeof AbortController==='function'?new AbortController():null,tm=ac&&setTimeout(()=>ac.abort(),15000);
    try{const t=(await Promise.all([...document.scripts].map(s=>s.hasAttribute('src')?fetch(s.getAttribute('src'),{cache:'force-cache',signal:ac&&ac.signal}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.text()}):s.textContent))).join('\n'),h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(h)].slice(0,6).map(b=>b.toString(16).padStart(2,'0')).join('')}catch(e){return null}finally{clearTimeout(tm)}};
   const pidStart=()=>pidP||(pidP=pidLoad().then(v=>{if(v==null)pidP=null;return v}));
   const pageId=()=>Promise.race([pidStart(),new Promise(r=>setTimeout(()=>r(null),1000))]);
   // everything is read in one go before the first wait, so a running search can't change half of it
   const collect=async note=>{const c=RP.cur,run=!!(solve._pend||(CUR&&!PROBE)),now=safe(state),old=!!(c&&LAST&&LAST===c.last);
    const o={v:1,note:note.slice(0,2000),made:new Date().toISOString(),device:{ua:navigator.userAgent,cores:navigator.hardwareConcurrency||null,w:innerWidth},
     search:c?{at:c.at,args:c.args,ends:c.ends,running:run,secs:+((performance.now()-c.t0)/1000).toFixed(1)}:null,start:c?c.start:null,now:c&&JSON.stringify(c.start)===JSON.stringify(now)?'same':now,
     route:old||run&&!SPART?null:route(),
     // the page keeps an earlier route in memory when a search finds nothing. It is useful, but it is NOT this search's result.
     prev:old?{route:safe(route),at:c.by?c.by.at:null,snap:c.by&&c.by.start?c.by.start.snap:null}:null,text:out.innerText.replace(/\n{2,}/g,'\n').slice(0,3000),errors:RP.errs};
    o.page=await pageId();return o};
   const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
   // r1 = packed small, r0 = the same without packing (old browsers). ".end" shows that nothing was cut off.
   const pack=async o=>{const raw=new TextEncoder().encode(JSON.stringify(o));if(typeof CompressionStream==='function')try{const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());return 'r1.'+b64(z)+'.end'}catch(e){}return 'r0.'+b64(raw)+'.end'};
   // what a person reads first: the player's own words and the search in plain text. The code below it holds everything.
   const LBL={t:'Wanted',sm:'Best stats',smp:'Stats',sl:'Count stats up to Lv',smx:'No catches',cc2:'Catch Champions',cu2:'Catch Ultimates',cm2:'Catch Megas',hq:'Highest Quality',any:'Any Digimon',cq:'Catch Quality',cl:'Rookie catch level',ccl:'Champion catch level',cul:'Ultimate catch level',cml:'Mega catch level',mv:'Moves',mains:'Main',pins:'Must use',fods:'Fodder',skips:'Left out'};
   const prevText=(o,nm)=>{const p=o.prev,r=p&&p.route;if(!r)return [];const g=r.goal.split('|');let dna=0,cat=0;(function w(n){if(!n)return;if(n.t==='dna')dna++;if(n.t==='catch')cat++;w(n.from);w(n.a);w(n.b)})(r.tree);
    const a=p.snap||{},b=(o.start||{}).snap||{},yn=v=>v===true?'on':v===false?'off':Array.isArray(v)?v.map(nm).join(', ')||'none':v===''||v==null?'empty':String(v),d=p.snap?Object.keys(LBL).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(k=>LBL[k]+': '+yn(a[k])+' then, '+yn(b[k])+' now'):[];
    return ['','PREVIOUS SEARCH (an older route the page still held, NOT the result of this search):',DISP(g[0])+', DP '+g[1]+', Max level '+g[2]+', Quality '+(r.q==null?'unknown':r.q)+', '+dna+' DNA, '+cat+(cat===1?' catch':' catches'),p.snap?'Different settings: '+(d.join('; ')||'none (your Digimon may have changed)'):'Its settings are not known.']};
   const readable=(o,code)=>{const s=(o.start||o.now||{}).snap||{},B=(o.start||o.now||{}).bank||[],nm=i=>{const b=B.find(x=>x.id===i);return b?b.n+(b.q!=null?' Q'+b.q:''):i},M=(s.mains||[]).map(nm).concat((s.rows||[]).filter(r=>r[11]).map(r=>r[0])),g=o.route&&o.route.goal.split('|'),z=o.search,mode={build:'Build up my Main',now:'What can I make now?'}[(o.start||o.now||{}).mode];
    return ['DW2O PROBLEM REPORT','','WHAT WENT WRONG:',o.note||'(the player wrote nothing)','','THE SEARCH:','Wanted: '+(mode||s.t||'nothing picked'),'Main: '+(M.join(', ')||'none'),'Moves asked for: '+((s.mv||[]).join(', ')||'none'),'Route for: '+(s.sm?'Best stats':'Fewest steps'),
     'Result: '+(!z?'no search was run':g?DISP(g[0])+', DP '+g[1]+', Max level '+g[2]+', Quality '+(o.route.q==null?'unknown':o.route.q):o.text.split('\n').slice(0,2).join(' ').slice(0,200)),'Time: '+(!z?'-':z.running?'still searching after '+z.secs+' seconds':z.ends.length?z.ends[z.ends.length-1].s+' seconds':'-'),'Made: '+new Date(o.made).toLocaleString(),
     ...prevText(o,nm),'','CODE (needed to repeat the problem, please leave it whole):',code,''].join('\r\n')};
   const dlg=document.createElement('dialog');dlg.id='rpDlg';dlg.setAttribute('aria-labelledby','rpH');
   dlg.innerHTML='<h3 id="rpH">Report a problem</h3><p>This makes a report of your last search, so the problem can be repeated and fixed. It works for wrong routes, no route found and searches that take too long.</p><label for="rpNote">What went wrong? (optional)</label><textarea id="rpNote" rows="3" maxlength="2000" placeholder="e.g. My Main isn&rsquo;t in the route"></textarea><p class="bcl">The report holds your DigiBank, your chain settings, the names of your saved chains, the result, and your browser type. Nothing is sent by itself: give it to me (Adept Zeno).</p><p id="rpMsg" role="status"></p><textarea id="rpCode" rows="4" readonly hidden aria-label="Report code"></textarea><div class="rpact"><button type="button" class="qbtn" data-rp="close">Close</button><button type="button" class="qbtn" data-rp="copy">Copy report</button><button type="button" class="qbtn" data-rp="file">Save as file</button></div>';
   document.body.append(dlg);const q=s=>dlg.querySelector(s),say=t=>{q('#rpMsg').textContent=t};
   document.getElementById('bcrep').onclick=()=>{pidStart();say('');q('#rpCode').hidden=true;dlg.showModal()};
   dlg.addEventListener('click',async e=>{const b=e.target.closest('button[data-rp]');if(!b)return;const a=b.dataset.rp;if(a==='close'){dlg.close();return}
    let code;try{const o=await collect(q('#rpNote').value.trim());code=readable(o,await pack(o))}catch(x){say('The report could not be made: '+(x&&x.message||x));return}
    if(a==='file'){const u=URL.createObjectURL(new Blob([code],{type:'text/plain'})),l=document.createElement('a');l.href=u;l.download='dw2o-report-'+new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,19).replace(/[:T]/g,'-')+'.txt';l.click();setTimeout(()=>URL.revokeObjectURL(u),5000);say('File saved. Your text is at the top of it. Send that file.');return}
    const long=code.length>1900?' It is '+code.length.toLocaleString('en-US')+' characters, too long for one Discord message. For Discord, use Save as file.':'';
    try{await navigator.clipboard.writeText(code);say('Report copied.'+long)}catch(x){const t=q('#rpCode');t.hidden=false;t.value=code;t.focus();t.select();say('Press Ctrl+C to copy the selected code.'+long)}});
  }
{const sv=document.getElementById('bcsv');try{if(localStorage.getItem('dw2-bcsv')==='1')sv.open=true}catch(e){}sv.addEventListener('toggle',()=>{try{localStorage.setItem('dw2-bcsv',sv.open?'1':'0')}catch(e){}});
  document.getElementById('bcpn').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('bcps').click()});document.getElementById('bcpc').addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('bcpi').click()})}
 
 // Add from bank: only bank Digimon that aren't already in your list
 const ABP=document.getElementById('bcabp'),ABB=document.getElementById('bcab');let ABQ='';
 const abNum=v=>{v=String(v==null?'':v).trim();return v===''?null:parseInt(v)};
 function abFree(){if(!window.DWB)return [];const rows=[...own.querySelectorAll('.bcrow')],ids=new Set(rows.map(r=>r._bid).filter(Boolean));
  const loose=rows.filter(r=>!r._bid||!ids.has(r._bid)).map(r=>{const q=c=>r.querySelector(c).value;return {n:(PROP[q('.bnm').trim().toLowerCase()]||''),lv:abNum(q('.blv')),ml:abNum(q('.bml')),q:abNum(q('.bqy')),dp:abNum(q('.bdp'))||0}});
  return DWB.get().filter(x=>{if(ids.has(x.id))return false;const i=loose.findIndex(l=>l.n===x.n&&l.lv===x.lv&&l.ml===x.ml&&l.q===x.q&&l.dp===(x.dp||0));if(i>=0){loose.splice(i,1);return false}return true})}
 function abRen(){const F=abFree(),n=own.querySelectorAll('.bcrow').length,blank=[...own.querySelectorAll('.bcrow')].filter(r=>!r.querySelector('.bnm').value.trim()).length,room=BCMAX-n+blank;
  if(!window.DWB||!DWB.get().length){ABP.innerHTML='<div class="bcl">Your DigiBank is empty. Add Digimon on the DigiBank tab first.</div>';return}
  if(!F.length){ABP.innerHTML='<div class="bcl">Every Digimon in your bank is already in your list.</div>';return}
  const q=ABQ.trim().toLowerCase(),L=F.filter(x=>!q||x.n.toLowerCase().includes(q)).sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||(b.dp||0)-(a.dp||0)||((b.ml||0)-(a.ml||0))||a.n.localeCompare(b.n));
  const foc=document.activeElement&&document.activeElement.id==='bcabq';
  ABP.innerHTML=`<div class="abh"><span>${F.length} not in your list yet. Tap one to add it.${room<=0?' <b>Your list is full (${BCMAX}).</b>':''}</span>${F.length>8?'<input id="bcabq" type="search" placeholder="Search" autocomplete="off" aria-label="Search your bank">':''}</div><div class="bml2">`+
   (L.length?L.map(x=>{const p=PIC[KEY(x.n)];return `<button type="button" class="bmkc${x.fav?' fv':''}" data-id="${x.id}"${room<=0?' disabled':''}>${p?`<img src="${p}" alt="">`:''}${x.fav?'<span class="st">★</span>':''}${x.n} <small>Lv ${x.lv??'?'} · Max ${x.ml??'?'} · DP ${x.dp||0}${x.q!=null?' · Q '+x.q:''}</small></button>`}).join(''):'<span class="bcl">No match.</span>')+'</div>';
  const qi=document.getElementById('bcabq');if(qi){qi.value=ABQ;qi.oninput=()=>{ABQ=qi.value;abRen()};if(foc){qi.focus();qi.setSelectionRange(ABQ.length,ABQ.length)}}}
 ABB.onclick=()=>{ABP.hidden=!ABP.hidden;ABB.classList.toggle('on',!ABP.hidden);ABB.setAttribute('aria-expanded',!ABP.hidden);if(!ABP.hidden)abRen()};
 ABP.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b||b.disabled)return;const x=DWB.get().find(z=>z.id===b.dataset.id);if(!x)return;
  const blank=[...own.querySelectorAll('.bcrow')].find(r=>!r.querySelector('.bnm').value.trim());if(blank)blank.remove();
  if(own.querySelectorAll('.bcrow').length>=BCMAX)return;addRow([x.n,String(x.dp||0),x.lv!=null?String(x.lv):'',x.ml!=null?String(x.ml):'',false,x.mv||[],x.q!=null?String(x.q):'',x.id,false,x.hm||[],x.bl||1]);store();abRen()});
 if(window.DWB)DWB.on(()=>{if(!ABP.hidden)abRen()});
 document.getElementById('bcfill').onclick=()=>{const fm=document.getElementById('bcfm');if(!window.DWB)return;const L=DWB.get().filter(x=>x.use!==false);
  if(!L.length){fm.textContent='Your DigiBank has no Digimon ticked “Use in DNA Chain”.';return}
  const pick=L.slice().sort((a,b)=>(b.dp-a.dp)||((b.ml||b.lv||0)-(a.ml||a.lv||0))).slice(0,BCMAX);[...own.querySelectorAll('.bcrow')].forEach(r=>{if(!r._bk)r.remove()});
  pick.forEach(x=>addRow([x.n,String(x.dp||0),x.lv!=null?String(x.lv):'',x.ml!=null?String(x.ml):'',false,x.mv||[],x.q!=null?String(x.q):'',x.id,false,x.hm||[],x.bl||1]));store();
  fm.textContent=`Filled with ${pick.length} Digimon from your DigiBank`+(L.length>BCMAX?` (the ${BCMAX} with the highest DP and Max level; untick some in the bank to choose).`:'.')};
 if(window.DWB)DWB.on(()=>{own.querySelectorAll('.bcrow').forEach(r=>{if(!r._bid)return;const o=DWB.get().find(x=>x.id===r._bid);if(!o){r._gone=r._bid;r._bid=null;return}if(r.contains(document.activeElement))return;
  const s=(c,v)=>{const el=r.querySelector(c);if(el.value!==v)el.value=v};s('.bnm',o.n);s('.bdp',String(o.dp||0));s('.blv',o.lv!=null?String(o.lv):'');s('.bml',o.ml!=null?String(o.ml):'');s('.bqy',o.q!=null?String(o.q):'')})});
 const followNow=()=>{if(CUR&&!PROBE&&SPART)cancelRun()};out.addEventListener('change',e=>{if(e.target.closest('.bdck'))followNow()},true);
 out.addEventListener('click',e=>{const b=e.target.closest('.bdone');if(!b||!LAST)return;followNow();const {how,have,mvl,mlr,unk,P,qOf}=LAST,s=b.dataset.s,h=how[s],[k,d,m,,sk]=P(s);
  // a Digimon this step needs was deleted from your list: wait until it's back (or plan again)
  {const gi=goneIns(s,goneOf());if(gi.length){delete b.dataset.p;out.insertAdjacentHTML('afterbegin',`<div class="bcw">${goneTxt(gi)}</div>`);return}}
  // which use of this step it is (the diagram card you pressed, or the next one not done): each use has its own copies
  const OCs=(LAST.occ&&LAST.occ[s])||[],bp=b.dataset.p;delete b.dataset.p;const p=bp!=null&&OCs.includes(bp)&&!LAST.odone.has(bp)?bp:OCs.find(x=>!LAST.odone.has(x));
  const qy=r=>{const v=r.querySelector('.bqy').value.trim();return v===''?null:parseInt(v)},plan=cp=>cp==null?null:(LAST.made[cp]||LAST.row[cp]||null);
  const take=(x,cp)=>{const hv=have[x];if(!hv){const c=how[x]&&how[x].t=='catch';out.insertAdjacentHTML('afterbegin',`<div class="bcw">First add the ${DISP(P(x)[0])}${c?' you got':''} to your Digimon${c?' with &ldquo;I got it&rdquo;':''}.</div>`);return null}const inB=r=>!!(window.DWB&&r._bid&&DWB.get().some(x=>x.id===r._bid)),rs=hv.rows.filter(r=>r.isConnected&&!r.dataset.used),pf=plan(cp),eq=cp!=null&&LAST.qO?LAST.qO(x,cp):null,r=(pf&&rs.includes(pf)?pf:null)||(eq!=null&&(rs.find(r=>qy(r)===eq&&inB(r))||rs.find(r=>qy(r)===eq)))||rs.find(inB)||rs[0];if(!r){out.insertAdjacentHTML('afterbegin',`<div class="bcw">You need another ${DISP(P(x)[0])} for this step. Recruit one and add it to your Digimon first.</div>`);return null}return r};
  const mvOf=r=>r._mv||[];
  // The moves this Digimon can know by now: the ones on its own lists that the plan's training teaches, plus its own move.
  // A move you left out in an earlier step doesn't come back.
  const nowKnows=(r,cp,x)=>{const u=LAST.moves?.byPath.get(cp),mine=new Set([...mvOf(r),...(r._hm||[]),...MVNAT(r.querySelector('.bnm').value.trim())]),listed=mvOf(r).length||(r._hm||[]).length;
   return [...new Set([...mvOf(r),...(u?[...u.known.keys()].filter(n=>!listed||mine.has(n)):x?mvSplit(P(x)[0],LAST.tc?.[x]??+P(x)[2],r._hm||[],r._bl,+P(x)[2]).mv:[])])]};
  // Moves it may or may not have learned by this step: the plan stops while part of its list is still waiting.
  const mayKnow=(r,cp,L)=>{const u=LAST.moves?.byPath.get(cp);if(!u||!(r._hm||[]).length)return [];const st=ST[KEY(PROP[r.querySelector('.bnm').value.trim().toLowerCase()]||'')],some=new Set(u.maybe);
   if(u.part)for(const n of r._hm)if(MLV[MVI[n]?.[1]]<=1+10*st+1)some.add(n);return [...new Set(r._hm)].filter(n=>some.has(n)&&!L.includes(n))};
  const needed=new Set(MSEL);
  const ask=(cls,html,wire)=>{const li=b.closest('li'),old=li.querySelector('.bmpk');if(old)old.remove();const box=document.createElement('div');box.className='bmpk bwarn '+cls;box.setAttribute('role','group');box.innerHTML=html;wire(box);
   li.querySelector('.bstep').appendChild(box);if(out.dataset.v==='d'){const c=[...out.querySelectorAll('.bxnext')].find(c=>c.dataset.s===s&&(bp==null||c.dataset.p===bp))||out.querySelector(`.bxcard[data-s="${s}"]`);if(c)(c.parentElement.querySelector(':scope>.bxdn')||c).insertAdjacentElement('afterend',box)}box.scrollIntoView({block:'nearest'})};
  const answer=(side,v)=>{b._keep={...(b._keep||{}),[side]:v};if(bp!=null)b.dataset.p=bp;if(b.isConnected)b.click()},q_=n=>n.replace(/"/g,'&quot;');
  // More than 12, or some it may not have yet: only the player knows what the game shows. Ask, and change nothing until they answer.
  const fit=(r,side,L,M=[],as='')=>{M=[...new Set(M)].filter(n=>!L.includes(n));if(L.length<=MOVE_PLACES&&!M.length)return L;const all=[...L,...M],k0=b._keep?.[side];if(k0&&k0.length<=MOVE_PLACES&&k0.every(n=>all.includes(n)))return k0;
   const nm=as||r.querySelector('.bnm').value.trim(),over=Math.max(0,all.length-MOVE_PLACES),off=new Set(M);
   ask('',`<b>Which moves does your ${nm} know now?</b><div class="bcl">Match the list in your game. Tap to cross out or restore a move.${M.length?' Check crossed-out moves before confirming.':''} Keep up to 12.</div><div class="bmpl">${all.map(n=>`<button type="button" class="qbtn" aria-pressed="false" data-n="${q_(n)}">${n}${needed.has(n)?' <small>(you asked for this)</small>':M.includes(n)?' <small>(check)</small>':''}</button>`).join('')}</div><div class="bcl bmpw" aria-live="polite"></div><div class="bct"><button type="button" class="qbtn bmpo">Confirm</button> <button type="button" class="qbtn bmpx">Cancel</button> <span class="bcl bmpn" aria-live="polite"></span></div>`,box=>{
    box.setAttribute('aria-label','Choose the moves it knows');
    const paint=()=>{const n=over-off.size,gone=[...off].filter(x=>needed.has(x));box.querySelector('.bmpo').disabled=n>0||off.size>=all.length;box.querySelector('.bmpn').textContent=n>0?`${n} more to leave out`:'';box.querySelector('.bmpw').innerHTML=gone.length?`This plan needs ${gone.join(' and ')}. If another Digimon can&rsquo;t bring ${gone.length>1?'them':'it'} back, you&rsquo;ll get a note after this step.`:'';box.querySelectorAll('[data-n]').forEach(z=>{const o=off.has(z.dataset.n);z.setAttribute('aria-pressed',String(o));z.classList.toggle('bmpf',o)})};
    box.onclick=e=>{const z=e.target.closest('button');if(!z)return;e.stopPropagation();
     if(z.dataset.n){off.has(z.dataset.n)?off.delete(z.dataset.n):off.add(z.dataset.n);paint();return}
     const go=z.classList.contains('bmpo');box.remove();if(!go){delete b._keep;return}answer(side,all.filter(n=>!off.has(n)))};paint()});
   return null};
  // Two equally strong parent moves: the game takes the first one in the parents' order, which the page can't see.
  const start=(T,own)=>{const k0=b._keep?.first;if(k0!=null&&T.includes(k0))return k0;
   ask('bmpt',`<b>Which parent move did your new ${DISP(k)} start with?</b><div class="bcl">${T.join(' and ')} are equally strong. The game takes the one that comes first: first parent&rsquo;s move 1, second parent&rsquo;s move 1, first parent&rsquo;s move 2, and so on. Tap what you see in the game. The others go on its to learn list.</div><div class="bmpl">${T.map(n=>`<button type="button" class="qbtn" data-n="${q_(n)}">${own.includes(n)?'Only its own move':n}</button>`).join('')}</div><div class="bct"><button type="button" class="qbtn bmpx">Cancel</button></div>`,box=>{box.setAttribute('aria-label','Choose its starting move');
    box.onclick=e=>{const z=e.target.closest('button');if(!z)return;e.stopPropagation();box.remove();if(z.dataset.n)answer('first',z.dataset.n);else delete b._keep}});
   return null};
  let jogAsk=0;
  // Jogress: both parents as they are now, trained as the plan says. Same rules as the DigiBank's own DNA (jogRes).
  const jogStep=(n,ra,rb,h,all)=>{const num=(r,c)=>{const v=parseInt(r.querySelector(c).value);return isNaN(v)?null:v},one=(r,x)=>{const e=window.DWB&&r._bid?DWB.get().find(z=>z.id===r._bid):null,lv=Math.max(num(r,'.blv')||0,unk(x)?0:Math.min(mlr(x),LAST.tc?.[x]??99)),fresh=!(e&&e.sx)&&(num(r,'.blv')||0)>=lv;
    return {lv:lv||null,ml:num(r,'.bml'),q:num(r,'.bqy'),dp:num(r,'.bdp')||0,st:fresh?(e?e.st:r._st)||null:null,mv:[],hm:(r._hm||[]).slice()}},R=window.jogRes(n,one(ra,h.a),one(rb,h.b));
   // without both stats the main parent isn't known: take the plan's Level and Max level, the player can correct them
   if(!R.st)jogAsk=1;if(R.lv==null)R.lv=Math.max(one(ra,h.a).lv||31,one(rb,h.b).lv||31);if(R.ml==null&&!unk(s))R.ml=mlr(s);
   const kn=fit(ra,'j',all,[],n);if(!kn)return null;R.mv=kn.slice();R.hm=[...new Set([...all.filter(m=>!kn.includes(m)),...R.hm])].filter(m=>!kn.includes(m));return R};
  if(h.t=='evo'){const r=take(h.from,p!=null?p+'e':null);if(!r)return;const k1=nowKnows(r,p==null?null:p+'e'),bonus=(AT_ONCE[k]||[]).filter(n=>!k1.includes(n));
   // A new Mega may or may not have its extra moves already: only the player can see that.
   const kn=fit(r,'e',k1,[...mayKnow(r,p==null?null:p+'e',k1),...bonus],bonus.length?DISP(k):'');if(!kn)return;delete b._keep;r.querySelector('.bnm').value=DISP(k);r.querySelector('.bnm').dispatchEvent(new Event('input',{bubbles:true}));const lv=r.querySelector('.blv'),el=EVL[ST[P(h.from)[0]]];if((parseInt(lv.value)||0)<el){lv.value=el;lv.dispatchEvent(new Event('input',{bubbles:true}))}{const L=+lv.value||el,mv=kn.slice(),listed=mvOf(r).length||(r._hm||[]).length;
   const was=MVOWN(DISP(P(h.from)[0])),again=r._bl===L,own=MVOWN(DISP(k)),sec=MVNAT(DISP(k)).filter(n=>n!==own&&!(AT_ONCE[k]||[]).includes(n));
   let hm=listed?(r._hm||[]).slice():[...(LAST.moves?.byPath.get(p==null?null:p+'e')?.pending.keys()||[])];
   // one place for the next own move: digivolving twice at the same level replaces it
   if(again&&was&&hm[0]===was&&was!==own)hm.shift();
   // it was offered these and the player left them out: they are only in its memory now, not on the list
   const left=k1.filter(n=>!kn.includes(n));hm=hm.filter(n=>!left.includes(n));
   // what it knew by now comes off the list; a second copy stays until the game crosses it off
   for(const n of mv)if(!mvOf(r).includes(n)&&hm.includes(n))hm.splice(hm.indexOf(n),1);
   const add=[...(own&&!mv.includes(own)?[own]:[]),...sec.filter(n=>!mv.includes(n)&&!hm.includes(n))];
   r._bl=Math.max(r._bl||1,L);r._mv=mv;r._hm=[...add,...hm.filter(n=>n!==own||mv.includes(own))].filter(n=>!mv.includes(n)||hm.includes(n));if(r._kren)r._kren()}if(window.DWB&&r._bid&&DWB.get().some(x=>x.id===r._bid)){DWB.hush(1500);const bo=DWB.get().find(x=>x.id===r._bid);DWB.upd(r._bid,{n:DISP(k),lv:+lv.value||null,mv:r._mv.slice(),hm:r._hm.slice(),bl:r._bl,hist:[...(bo.hist||[]),bo.n]})}const hf=have[h.from];if(hf)hf.rows=hf.rows.filter(x=>x!==r);if(p!=null)LAST.made[p]=r;if(have[s])have[s].rows.push(r);else have[s]={n:1,lv:+lv.value||0,ml:hf?hf.ml:null,rows:[r],q:hf?hf.q:null}}
  if(h.t=='dna'){const ra=take(h.a,p!=null?p+'a':null);if(!ra)return;ra.dataset.used=1;const rb=take(h.b,p!=null?p+'b':null);delete ra.dataset.used;if(!rb)return;
   if(ra===rb||(ra._bid&&ra._bid===rb._bid)){
     out.insertAdjacentHTML('afterbegin','<div class="bcw">This step requires two separate Digimon. Check your list and search again.</div>');return
   }
   const know=(r,z,x)=>{const L=nowKnows(r,p==null?null:p+z,x);return fit(r,z,L,mayKnow(r,p==null?null:p+z,L))},ka=know(ra,'a',h.a);if(!ka)return;const kb=know(rb,'b',h.b);if(!kb)return;
   const JN=jogOf(P(h.a)[0],P(h.b)[0]),J=JN?jogStep(JN,ra,rb,h,[...new Set([...ka,...kb])]):null;if(JN&&!J)return;
   const lv0=J?J.lv:[1,11,21,31][ST[k]]||1,ml0=J?J.ml:unk(s)?null:mlr(s),[k1,k2]=LAST.mainB(h)?[kb,ka]:[ka,kb],sp0=J?{mv:J.mv,hm:J.hm}:dnaMoves(DISP(k),lv0,k1,k2),f0=sp0.tie?start(sp0.tie,MVNAT(DISP(k))):undefined;if(f0===null)return;const sp=sp0.tie?dnaMoves(DISP(k),lv0,k1,k2,f0):sp0;delete b._keep;
   // the child's starting stats, when both parents' stats are known and current (imported at the level they're DNA'd at)
   const pSt=(r,x)=>{const e=window.DWB&&r._bid?DWB.get().find(z=>z.id===r._bid):null,st=e?e.st:r._st;if(!st||['hp','mp','at','df','sp'].some(q=>st[q]==null))return null;if(e&&e.sx)return null;
     const lv=parseInt(r.querySelector('.blv').value)||0,pl=Math.min(99,LAST.tc&&LAST.tc[x]!=null?+LAST.tc[x]:+P(x)[2]||0);return lv>=pl?st:null};
   const cSt=(()=>{const A=pSt(ra,h.a),B=pSt(rb,h.b);return A&&B?(J?J.st:dnaStart(A,B,ST[k])):null})();
   // used up by this step, not deleted: never shown as missing
   ra._done=rb._done=1;
   const mu=ra.querySelector('.bmu').checked||rb.querySelector('.bmu').checked,mv=sp.mv,hm=sp.hm;if(window.DWB){const nA=ra.querySelector('.bnm').value.trim(),nB=rb.querySelector('.bnm').value.trim();DWB.log('dna',`${nA} + ${nB} → ${DISP(k)}`);DWB.hush(2500);[ra,rb].forEach(x=>{if(x._bid)DWB.del(x._bid)})}const fromB=[ra,rb].some(x=>x._bid&&window.DWB&&DWB.get().some(z=>z.id===x._bid))||!!(document.getElementById('bcub')||{}).checked;ra.remove();rb.remove();
   // its Quality: the planned one when you used the planned copies, otherwise worked out from the two you used
   const nq=J?J.q:(()=>{if(p!=null&&LAST.qO&&ra===plan(p+'a')&&rb===plan(p+'b'))return LAST.qO(s,p);const qa=qy(ra),qb=qy(rb);if(qa==null||qb==null||unk(h.a)||unk(h.b))return p!=null&&LAST.qO?LAST.qO(s,p):qOf(s);
    const ca=isChaos(P(h.a)[0],qa),cb=isChaos(P(h.b)[0],qb),sa=Math.max(0,qa-(ca?10:0)),sb=Math.max(0,qb-(cb?10:0)),at=x=>Math.min(mlr(x),LAST.tc?.[x]??99),va=at(h.a),vb=at(h.b);return (va>vb?sa:vb>va?sb:Math.max(sa,sb))+(ca||cb?10:0)})();let nr=addRow([DISP(k),String(d),String(lv0),ml0==null?'':String(ml0),mu,mv,nq!=null?String(nq):'',null,false,hm,lv0]);if(cSt)nr._st=cSt;if(window.DWB&&fromB){const o=DWB.add({n:DISP(k),dp:d,lv:lv0,ml:ml0,q:nq,mv:mv.slice(),hm:hm.slice(),bl:lv0,...(cSt?{st:cSt,sc:1}:{})});if(o){const br=[...own.querySelectorAll('.bcrow')].find(x=>x!==nr&&x._bid===o.id);if(br){nr.remove();nr=br;if(mu&&!br.querySelector('.bmu').checked){br.querySelector('.bmu').checked=true;br.querySelector('.bmu').dispatchEvent(new Event('change',{bubbles:true}))}br._mv=mv.slice();br._hm=hm.slice();br._bl=lv0}else nr._bid=o.id}}if(p!=null)LAST.made[p]=nr;if(have[s])have[s].rows.push(nr);else have[s]={n:1,lv:lv0,ml:ml0,rows:[nr],q:nq}}
  // Does the rest of the plan still deliver every move it promised, with what the player really has now?
  if(p!=null&&LAST.lvl&&needed.size){const t=traceLateMoves(LAST.goal,how,(q,x)=>LAST.row[q]||have[x]?.rows?.[0],LAST.lvl,null,null,(x,q)=>LAST.made[q]||null,false),old=out.querySelector('.bcmiss');if(old)old.remove();
   const gone=[...needed].filter(n=>(LAST.moves.end.known.has(n)||LAST.moves.waits(n))&&!t.end.known.has(n)&&!t.waits(n));
   if(gone.length)out.insertAdjacentHTML('afterbegin',`<div class="bcw bcmiss"><b>The rest of this plan can no longer bring ${gone.join(' and ')}.</b> Press <b>Find Route</b> to plan again from your updated list, or keep going without ${gone.length>1?'them':'it'}. If your Digimon still has it in its memory, Wizardmon can teach it again for 1 Microprocessor, before the next DNA.</div>`)}
  if(jogAsk)out.insertAdjacentHTML('afterbegin',`<div class="bcw"><b>Check ${DISP(k)}&rsquo;s Level and Max level in the game.</b> They come from the parent with the higher stat total, and current stats weren&rsquo;t listed for both. Correct them in your Digimon if they differ.</div>`);
  // keep following the same plan: tick this step off and move the button to the next one
  if(p!=null){LAST.odone.add(p);ODN.add(s+'@'+p);const tr=out.querySelector('.bxtree');if(tr){const c=tr.querySelector(`.bxcard[data-p="${p}"]`);if(c&&c.dataset.s===s){c.classList.add('bxdone');c.classList.remove('bxnext')}tr.querySelectorAll('.bxcard').forEach(x=>{if(x.dataset.p&&x.dataset.p.slice(0,-1)===p)x.classList.add('bxused')})}}
  // Done changed the list itself: the route still fits it
  try{BASE_LSIG=sigList();setTimeout(()=>{if(LAST&&!CUR)BASE_LSIG=sigList();staleCheck()},150)}catch(x){}
  const li=b.closest('li');{const m=li&&li.querySelector('.k')&&li.querySelector('.k').textContent.match(/×(\d+)/);const left=(li._left??(m?+m[1]:1))-1;if(li)li._left=left;
   if(left>0){store();pjKeep(true);b.textContent=`Done, update my Digimon (${left} more to do)`;if(have[s]&&have[s].rows.length)have[s].rows[have[s].rows.length-1].classList.add('bused');if(window.__bcUsed)__bcUsed([...own.querySelectorAll('.bcrow.bused')]);paintDone();return}}
  DONE.add(s);store();pjKeep(true);{const tr=out.querySelector('.bxtree');if(tr){tr.querySelectorAll('.bxcard').forEach(c=>c.classList.remove('bxnext'));const used=h.t=='dna'?[h.a,h.b]:h.t=='evo'?[h.from]:[];tr.querySelectorAll('.bxcard').forEach(c=>{if(c.dataset.s===s)c.classList.add('bxdone');if(used.includes(c.dataset.s)&&(!c.dataset.p||!LAST.odone||!LAST.odone.size||LAST.odone.has(c.dataset.p.slice(0,-1))))c.classList.add('bxused')});}}if(li){li.classList.add('isdone');const ck=li.querySelector('.bdck');if(ck)ck.checked=true}b.remove();
  let nx=li&&li.nextElementSibling;while(nx&&(nx.classList.contains('isdone')||!nx.querySelector('.bdck')))nx=nx.nextElementSibling;
  if(nx){const st=nx.querySelector('.bstep');st.insertAdjacentHTML('beforeend',`<button class="qbtn bdone" type="button" data-s="${nx.querySelector('.bdck').dataset.s}">Done, update my Digimon</button>`)}
  let fm=out.querySelector('.bfollow');if(!fm){out.querySelector('.bcsum').insertAdjacentHTML('afterend','<div class="bcl bfollow"></div>');fm=out.querySelector('.bfollow')}
  const nd=out.querySelectorAll('li.isdone').length;fm.innerHTML=`<b>Following this plan:</b> ${nd} step${nd>1?'s':''} done, and your Digimon list is updated.${nx?' Keep going with the next step.':' That was the last step.'} Press <b>Find Route</b> any time to plan again from your updated list.`;
  if(have[s])have[s].rows.forEach(x=>x.classList.add('bused'));if(window.__bcUsed)__bcUsed([...own.querySelectorAll('.bcrow.bused')]);
  pjKeep(true);markNext();
  (nx||fm).scrollIntoView({block:'center',behavior:'smooth'})});
 out.addEventListener('click',e=>{const b=e.target.closest('.bcca');if(!b)return;
  // the route's Main was deleted from your list: the route can't be checked with a new Digimon, so nothing is added and the route stays
  {const G=goneOf(),mg=Object.keys(G).filter(k=>LAST&&LAST.have[k]&&LAST.have[k].mn),c=b.closest('.bcatch');if(mg.length&&c){const o=c.querySelector('.bgonec');if(o)o.remove();
   c.insertAdjacentHTML('beforeend',`<div class="bwarn bgonec">${mg.map(x=>`<b>${DISP(LAST.P(x)[0])}</b>`).join(' and ')}, your Main${mg.length>1?'s, are':', is'} missing from your list. Add ${mg.length>1?'them':'it'} back first, or press <button type="button" class="qbtn" data-k="refind">Find Route</button> for a new route.</div>`);return}}
  const w=b.closest('.bcatch'),lv=w.querySelector('.bccl').value,ml=w.querySelector('.bccm').value;if(!ml){w.querySelector('.bccm').focus();w.querySelector('.bccm').placeholder='Enter it';return}
  const dpv=(w.querySelector('.bccd')||{}).value||'0',qv=w.querySelector('.bccq').value,st={};w.querySelectorAll('[data-st]').forEach(i=>{if(i.value!=='')st[i.dataset.st]=+i.value});const hasSt=['hp','mp','at','df','sp'].every(k=>st[k]!=null);
  // with "Use my DigiBank" on, the catch goes into your DigiBank (where its stats are kept); otherwise it's added to this list
  let nr=null;const UBx=document.getElementById('bcub');
  if(UBx&&UBx.checked&&window.DWB){const o=DWB.add({n:w.dataset.n,lv,ml,dp:dpv,q:qv,...(hasSt?{st}:{})});if(o){if(typeof syncBank==='function')syncBank();nr=[...own.querySelectorAll('.bcrow')].find(r=>r._bid===o.id)||null}}
  if(!nr){nr=addRow([w.dataset.n,dpv,lv,ml,false,[],qv]);if(hasSt)nr._st=st}
  store();solve(undefined,{keep:1,row:nr,cs:w.dataset.s,nm:w.dataset.n});nr.scrollIntoView({block:'nearest'})});

 /* ---- tidy list: compact rows or cards, search, sort, stage groups, bulk actions, DigiBank link, route highlight ---- */
 (()=>{try{const $=id=>document.getElementById(id),Q=$('bcq'),SOr=$('bcso'),UB=$('bcub'),UO=$('bcuo'),SA=$('bcsa'),CNT=$('bccnt'),NONE=$('bcnone'),FILL=$('bcfill');
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let U={};try{U=JSON.parse(localStorage.getItem('dw2-bcui')||'{}')||{}}catch(e){}
  // v275: the Stacked view is the default; an old "Order added" sort becomes "Stage, then name"
  if(!U.v2){U.cv='s';if(!U.so||U.so==='add')U.so='stage'}
  let CV=U.cv==='c'?'c':U.cv==='l'?'l':'s';SOr.value=U.so||'stage';if(!SOr.value)SOr.value='stage';const COL=new Set(U.col||[]),OPEN=new Set(U.op||[]),SHUTF=new Set();let STGF=-1,ROLEF='',FKEY='';
  const saveUI=()=>{try{localStorage.setItem('dw2-bcui',JSON.stringify({v2:1,cv:CV,so:SOr.value,col:[...COL],op:[...OPEN]}))}catch(e){}};
  const rows=()=>[...own.querySelectorAll('.bcrow')];
  const val=(r,c)=>r.querySelector(c).value.trim(),num=(r,c)=>{const v=parseInt(val(r,c));return isNaN(v)?null:v};
  const nmOf=r=>{const v=val(r,'.bnm');return v?PROP[v.toLowerCase()]||null:null};
  const stOf=r=>{const n=nmOf(r);if(!n)return 4;const s=ST[KEY(n)];return s==null?4:s};
  const MAXMU=6,MAXMN=3;
  // Main, Fodder, Must use, Don't use: the role button on each row shows which one (if any) is set
  const RL={bmn:['Main','brlm','Starts the route; stays the higher-level parent'],bfd:['Fodder','brlf','A partner for your Main, never the main line. Its moves may be lost'],bmu:['Must use','brlu','The route has to include it'],bnu:['Don\u2019t use','brln','Left out of the search for now']};
  const roleOf=r=>['bmn','bfd','bmu','bnu'].find(c=>r.querySelector('.'+c).checked)||'';
  // what each row shows: its sprite, its Quality bars, and a summary for the card view
  const sum=r=>{const n=nmOf(r),p=n&&PIC[KEY(n)],pi=r.querySelector('.bpic'),ph=p?`<img src="${p}" alt="">`:'';if(pi._p!==ph){pi.innerHTML=ph;pi._p=ph}
   const q=num(r,'.bqy'),ok=q!=null&&q>=0&&q<=110;r.querySelector('.bqb').innerHTML=ok?qBars(q):'';
   const lv=num(r,'.blv'),ml=num(r,'.bml'),dp=num(r,'.bdp')||0,mv=(r._mv||[]).length,st=stOf(r);
   r.querySelector('.bcsm').innerHTML=`<b data-nolink>${esc(val(r,'.bnm')||'New Digimon')}</b><span>${st<4?STN[st]+' &middot; ':''}DP ${dp} &middot; Lv ${lv??'?'} / ${ml??'?'}</span><span>${ok?qBars(q)+'Quality '+q:'Quality ?'}</span>`+
    `${r.querySelector('.bmn').checked?'<i class="bpn bimn">Main</i>':''}${r.querySelector('.bfd').checked?'<i class="bpn bifd">Fodder</i>':''}${r.querySelector('.bmu').checked?'<i class="bpn">Must use</i>':''}${r.querySelector('.bnu').checked?'<i class="bsk">Not used</i>':''}${mv?`<i>${mv} move${mv>1?'s':''}</i>`:''}${r._bk?'<i class="bbk">DigiBank</i>':''}${r.classList.contains('bused')?'<i class="bus">Used</i>':''}`;
   r.querySelector('.bmvt').textContent=mv?`Moves (${mv})`:'Moves';r.classList.toggle('bskip',r.querySelector('.bnu').checked);
   const rb=r.querySelector('.brb');if(rb){const c=roleOf(r),t=c?RL[c][0]:'Role';rb.innerHTML=`${t} <span aria-hidden="true">&#9662;</span>`;rb.className='qbtn brb'+(c?' '+RL[c][1]+' on':'')}};
  let AT=null;const later=()=>{clearTimeout(AT);AT=setTimeout(arrange,60)};
  const openEd=r=>{if(CV!=='c')return;closeEd();r.classList.add('bced');r.querySelector('.bkm').hidden=false;let bd=$('bcbd');if(!bd){bd=document.createElement('div');bd.id='bcbd';bd.onclick=closeEd;document.body.appendChild(bd)}bd.hidden=false;const f=r.querySelector('.bcok');if(f)f.focus({preventScroll:true})};
  const closeEd=()=>{const e=own.querySelector('.bced');if(e){e.classList.remove('bced');e.querySelector('.bkm').hidden=true;const mb=e.querySelector('.bmvt');mb.classList.remove('on');mb.setAttribute('aria-expanded','false');sum(e)}const bd=$('bcbd');if(bd)bd.hidden=true;later()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&own.querySelector('.bced')){closeEd();e.stopPropagation()}},true);
  const bankLook=r=>{r.classList.add('bcbank');['.bnm','.bdp','.blv','.bml','.bqy'].forEach(c=>{r.querySelector(c).readOnly=true});r.title='From your DigiBank. Change it on the DigiBank tab.';
   r.querySelector('.bkq').hidden=true;r.querySelector('.bsend').hidden=true;r.querySelector('.bkc').classList.add('ro');const b=r.querySelector('.brm');b.hidden=true;
   if(!r.querySelector('.bbkc'))b.insertAdjacentHTML('afterend','<span class="bbkc" title="From your DigiBank. Change it on the DigiBank tab.">Bank</span>')};
  const plainLook=r=>{r.classList.remove('bcbank');r.title='';['.bnm','.bdp','.blv','.bml','.bqy'].forEach(c=>{r.querySelector(c).readOnly=false});r.querySelector('.bkq').hidden=false;r.querySelector('.bsend').hidden=false;r.querySelector('.bkc').classList.remove('ro');r.querySelector('.brm').hidden=false;const k=r.querySelector('.bbkc');if(k)k.remove()};
  const prep=r=>{if(r._prep)return;r._prep=1;
   r.addEventListener('input',e=>{if(e.target.classList.contains('bsel'))return;sum(r);later()});r.addEventListener('change',e=>{if(e.target.classList.contains('bsel')){bulkState();return}
    // Main, Fodder, Must use and Don't use: one at a time
    if(e.target.matches('.bmn,.bfd,.bmu,.bnu')&&e.target.checked){if(e.target.classList.contains('bmn')&&rows().filter(x=>x.querySelector('.bmn').checked).length>MAXMN){e.target.checked=false;if(window.toast)toast(`Up to ${MAXMN} Digimon can be marked Main, so the search stays fast.`);return}['bmn','bfd','bmu','bnu'].forEach(c=>{if(!e.target.classList.contains(c))r.querySelector('.'+c).checked=false})}
    if(e.target.matches('.bmn,.bfd')){sum(r);store();later();return}if(e.target.classList.contains('bmu')){if(e.target.checked&&rows().filter(x=>x.querySelector('.bmu').checked).length>MAXMU){e.target.checked=false;if(window.toast)toast(`Up to ${MAXMU} Digimon can be marked Must use, so the search stays fast.`)}if(e.target.checked)r.querySelector('.bnu').checked=false;sum(r);store();later()}if(e.target.classList.contains('bnu')){if(e.target.checked)r.querySelector('.bmu').checked=false;sum(r);store();later()}});
   const mv=r.querySelector('.bmvt'),km=r.querySelector('.bkm');mv.onclick=e=>{e.stopPropagation();km.hidden=!km.hidden;mv.setAttribute('aria-expanded',!km.hidden);mv.classList.toggle('on',!km.hidden)};
   r.querySelector('.bkc').addEventListener('click',()=>setTimeout(()=>sum(r),0));r.querySelector('.bkq').addEventListener('keydown',()=>setTimeout(()=>sum(r),0));r.querySelector('.bkq').addEventListener('acpick',()=>setTimeout(()=>sum(r),0));
   r.querySelector('.bcok').onclick=e=>{e.stopPropagation();closeEd()};
   r.addEventListener('click',e=>{if(CV!=='c'||r.classList.contains('bced'))return;if(e.target.closest('.bsl,button,input,a,.dg'))return;openEd(r)});
   const rm=r.querySelector('.brm');rm.addEventListener('click',()=>{if(r.classList.contains('bced')){const bd=$('bcbd');if(bd)bd.hidden=true;r.classList.remove('bced')}later()});
   if(!r.querySelector('.brb')){const b=document.createElement('button');b.type='button';b.className='qbtn brb';b.setAttribute('aria-haspopup','menu');r.querySelector('.bmuw').after(b);b.onclick=e=>{e.stopPropagation();roleMenu(r,b)}}
   if(r._bk)bankLook(r);sum(r)};
  // the role menu: one floating menu for every row (on phones it also holds Moves, Send to bank and Remove)
  let RM=null;const shutRM=()=>{if(RM){RM.remove();RM=null}};
  const phone=()=>matchMedia('(max-width:640px)').matches;
  function roleMenu(r,b){if(RM&&RM._r===r){shutRM();return}shutRM();const cur=roleOf(r),m=document.createElement('div');m.className='bcrm';m.setAttribute('role','menu');m._r=r;
   const it=(k,lab,sub,cls,on)=>`<button type="button" role="menuitem" data-a="${k}"${on?' class="on"':''}><span class="brd ${cls||''}"></span><span>${lab}${sub?`<small>${sub}</small>`:''}</span></button>`;
   let h=it('','Normal','The search may use it','',!cur)+Object.keys(RL).map(c=>it(c,RL[c][0],RL[c][2],RL[c][1],cur===c)).join('');
   if(phone()){const mv=(r._mv||[]).length;h+='<hr>'+it('mv',mv?`Moves (${mv})`:'Moves','Moves it already knows','bmvd')+(r._bk?'':it('send','Send to bank','Save it to your DigiBank','bmvd')+it('rm','Remove','Take it off this list','bmvd'))}
   m.innerHTML=h;document.body.appendChild(m);RM=m;
   const q=b.getBoundingClientRect(),w=m.offsetWidth,x=Math.max(8,Math.min(innerWidth-w-8,q.right-w)),dn=q.bottom+6+m.offsetHeight<innerHeight;m.style.left=x+'px';m.style.top=(dn?q.bottom+6:Math.max(8,q.top-6-m.offsetHeight))+'px';
   m.onclick=e=>{const t=e.target.closest('button[data-a]');if(!t)return;const a=t.dataset.a;shutRM();
    if(a==='mv'){r.querySelector('.bmvt').click();return}if(a==='send'){r.querySelector('.bsend').click();return}if(a==='rm'){r.querySelector('.brm').click();return}
    if(!a){['bmn','bfd','bmu','bnu'].forEach(c=>r.querySelector('.'+c).checked=false);sum(r);store();later();return}
    const el=r.querySelector('.'+a);if(el.checked)return;el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}));sum(r);later()};
   const f=m.querySelector('button.on')||m.querySelector('button');if(f)f.focus({preventScroll:true})}
  document.addEventListener('click',e=>{if(RM&&!RM.contains(e.target)&&!e.target.closest('.brb'))shutRM()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&RM){shutRM();e.stopPropagation()}},true);
  ['wheel','touchmove','resize'].forEach(ev=>window.addEventListener(ev,e=>{if(RM&&!(e.target&&e.target.closest&&e.target.closest('.bcrm')))shutRM()},{passive:true}));
  // Digimon added after the page loaded (typed, caught, made by a DNA) keep their stack open so they don't vanish into it
  let READY=0;const _add=addRow;addRow=function(v){const r=_add(v);if(READY)r._fresh=1;prep(r);later();return r};
  // headers for the stage groups live in the list too; CSS order puts everything in place without moving rows around
  const GN=['Rookie','Champion','Ultimate','Mega','Not picked yet'];
  const hdr=g=>{let h=own.querySelector(`.bcgh[data-g="${g}"]`);if(!h){h=document.createElement('button');h.type='button';h.className='bcgh';h.dataset.g=g;own.appendChild(h)}return h};
  own.addEventListener('click',e=>{const sh=e.target.closest('.bcsh');if(sh){const k=sh.dataset.k;if(sh._forced){if(SHUTF.has(k))SHUTF.delete(k);else SHUTF.add(k)}else{if(OPEN.has(k))OPEN.delete(k);else OPEN.add(k);saveUI()}arrange();return}
   const h=e.target.closest('.bcgh');if(!h)return;const g=+h.dataset.g;if(COL.has(g))COL.delete(g);else COL.add(g);saveUI();arrange()});
  $('bcchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.sg!=null)STGF=+b.dataset.sg;if(b.dataset.rl!=null)ROLEF=ROLEF===b.dataset.rl?'':b.dataset.rl;arrange()});
  const CMP={name:(a,b)=>val(a,'.bnm').localeCompare(val(b,'.bnm')),stage:(a,b)=>stOf(a)-stOf(b)||val(a,'.bnm').localeCompare(val(b,'.bnm')),dp:(a,b)=>(num(b,'.bdp')||0)-(num(a,'.bdp')||0),ml:(a,b)=>(num(b,'.bml')??-1)-(num(a,'.bml')??-1),q:(a,b)=>(num(b,'.bqy')??-1)-(num(a,'.bqy')??-1)};
  const best=r=>(num(r,'.bml')??0)*200+(num(r,'.bqy')??0);
  CMP.best=(a,b)=>best(b)-best(a);CMP.cnt=CMP.stage;
  // copies inside a stack: highest DP, then Quality, then Max level
  const inStk=(a,b)=>(num(b,'.bdp')||0)-(num(a,'.bdp')||0)||(num(b,'.bqy')??-1)-(num(a,'.bqy')??-1)||(num(b,'.bml')??-1)-(num(a,'.bml')??-1)||a._i-b._i;
  const rng=(L,c)=>{const v=L.map(r=>c==='.bdp'?(num(r,c)||0):num(r,c)).filter(x=>x!=null);if(!v.length)return '?';const lo=Math.min(...v),hi=Math.max(...v);return lo===hi?''+lo:lo+'&ndash;'+hi};
  const SH={};const shdr=k=>{let h=SH[k];if(!h||!h.isConnected){h=document.createElement('button');h.type='button';h.className='bcsh';h.dataset.k=k;own.appendChild(h);SH[k]=h}return h};
  function arrange(){const R=rows(),q=Q.value.trim().toLowerCase(),uo=UO.checked&&!$('bcuol').hidden,grp=SOr.value==='stage',stk=CV==='s';
   own.classList.toggle('bstk',stk);$('bcbox').classList.toggle('bstk',stk);
   const fk=[q,uo,ROLEF].join('|');if(fk!==FKEY){FKEY=fk;SHUTF.clear()}
   R.forEach((r,i)=>r._i=i);const blank=r=>!val(r,'.bnm'),named=R.filter(r=>!blank(r));
   const hitQ=r=>!q||val(r,'.bnm').toLowerCase().includes(q)||(r._mv||[]).some(m=>m.toLowerCase().includes(q));
   const pass=r=>hitQ(r)&&(!uo||r.classList.contains('bused'))&&(STGF<0||stOf(r)===STGF)&&(!ROLEF||roleOf(r)===ROLEF);
   const filt=!!(q||uo||ROLEF||STGF>=0),fopen=!!(q||uo||ROLEF);
   const cnt=[0,0,0,0,0],vis=[0,0,0,0,0],kinds=[0,0,0,0,0];let shown=0;const used=new Set();
   if(!stk){let L=named.slice();const c=CMP[SOr.value];if(c)L.sort((a,b)=>c(a,b)||a._i-b._i);
    L.forEach((r,i)=>{const g=grp?stOf(r):0,hit=pass(r);cnt[g]++;if(hit)vis[g]++;const hide=!hit||(grp&&COL.has(g));r.classList.toggle('bcx',hide);r.classList.remove('bcin');if(!hide)shown++;r.style.order=(grp?g*1e6+1:0)+i})}
   else{const M=new Map();named.forEach(r=>{const n=nmOf(r),k=n?KEY(n):'?'+val(r,'.bnm').toLowerCase();r._sk=k;if(!M.has(k))M.set(k,[]);M.get(k).push(r)});
    const top=(L,f)=>Math.max(...L.map(f));
    let S=[...M.entries()].map(([k,L])=>({k,L:L.slice().sort(inStk),g:stOf(L[0]),n:nmOf(L[0])||val(L[0],'.bnm'),i0:Math.min(...L.map(r=>r._i))}));
    const byN=(a,b)=>a.n.localeCompare(b.n),so=SOr.value;
    S.sort(so==='best'?(a,b)=>top(b.L,best)-top(a.L,best)||byN(a,b):so==='dp'?(a,b)=>top(b.L,r=>num(r,'.bdp')||0)-top(a.L,r=>num(r,'.bdp')||0)||byN(a,b):so==='ml'?(a,b)=>top(b.L,r=>num(r,'.bml')??-1)-top(a.L,r=>num(r,'.bml')??-1)||byN(a,b):so==='q'?(a,b)=>top(b.L,r=>num(r,'.bqy')??-1)-top(a.L,r=>num(r,'.bqy')??-1)||byN(a,b):so==='cnt'?(a,b)=>b.L.length-a.L.length||byN(a,b):so==='add'?(a,b)=>a.i0-b.i0:so==='stage'?(a,b)=>a.g-b.g||byN(a,b):byN);
    const foc=document.activeElement&&own.contains(document.activeElement)?document.activeElement.closest('.bcrow'):null;
    S.forEach((st,si)=>{const g=grp?st.g:0,V=st.L.filter(pass);cnt[g]+=st.L.length;if(!V.length){st.hide=1;return}vis[g]+=V.length;kinds[g]++;
     // only one of this kind: show it as a plain row, no stack to open
     if(st.L.length===1){const r=st.L[0],hide=grp&&COL.has(g);r.classList.toggle('bcx',hide);r.classList.remove('bcin');if(!hide)shown++;r.style.order=g*1e6+si*1000+500;return}
     const forced=fopen||(foc&&st.L.includes(foc))||st.L.some(r=>r._fresh&&!r._bk),open=forced?!SHUTF.has(st.k):OPEN.has(st.k),gs=grp&&COL.has(g);
     const h=shdr(st.k);used.add(h);h._forced=forced;h.hidden=gs;h.style.order=g*1e6+si*1000+500;h.classList.toggle('isopen',open);h.setAttribute('aria-expanded',open);
     const pic=PIC[st.k]?`<img src="${PIC[st.k]}" alt="">`:'',roles=Object.keys(RL).map(c=>[c,st.L.filter(r=>roleOf(r)===c).length]).filter(x=>x[1]),nu=st.L.filter(r=>r.classList.contains('bused')).length;
     const qs=st.L.map(r=>num(r,'.bqy')).filter(x=>x!=null),qb=qs.length?qBars(Math.max(...qs)):'';
     const tags=roles.map(([c,n])=>`<span class="brole ${RL[c][1]}">${st.L.length>1?n+' ':''}${RL[c][0]}</span>`).join('')+(nu?`<span class="brole bruse">${st.L.length>1?nu+' ':''}Used</span>`:'');
     const html=`<span class="bshc" aria-hidden="true">&#9656;</span><span class="bshn"><span class="bshp">${pic}</span><b>${esc(DISP(st.k[0]==='?'?st.n:st.k))}</b><span class="bshx">&times;${st.L.length}${V.length<st.L.length?` <small>${V.length} shown</small>`:''}</span><span class="bshm">DP ${rng(st.L,'.bdp')} &middot; Max ${rng(st.L,'.bml')} &middot; Q ${rng(st.L,'.bqy')}</span></span><span class="bshv">${rng(st.L,'.bdp')}</span><span class="bshv">${rng(st.L,'.blv')}</span><span class="bshv">${rng(st.L,'.bml')}</span><span class="bshv bshq">${qb}${rng(st.L,'.bqy')}</span><span class="bsht">${tags}</span>`;
     if(h._html!==html){h.innerHTML=html;h._html=html}
     st.L.forEach((r,j)=>{const hide=gs||!open||!pass(r);r.classList.toggle('bcx',hide);r.classList.add('bcin');if(!hide)shown++;r.style.order=g*1e6+si*1000+501+j})});
    S.filter(st=>st.hide).forEach(st=>st.L.forEach(r=>{r.classList.add('bcx');r.classList.add('bcin')}))}
   own.querySelectorAll('.bcsh').forEach(h=>{if(!used.has(h)){h.hidden=true}});
   R.forEach((r,i)=>{if(blank(r)){r.classList.toggle('bcx',filt);r.classList.remove('bcin');r.style.order=9e8+i}});
   own.querySelectorAll('.bcgh').forEach(h=>{if(!grp)h.hidden=true});
   if(grp)for(let g=0;g<5;g++){const h=hdr(g);h.hidden=!vis[g];h.style.order=g*1e6;h.classList.toggle('shut',COL.has(g));h.innerHTML=`<span>${GN[g]} <small>${stk?`${kinds[g]} kind${kinds[g]>1?'s':''} &middot; `:''}${vis[g]}${vis[g]!==cnt[g]?' of '+cnt[g]:''}${stk?' Digimon':''}</small></span><span aria-hidden="true">${COL.has(g)?'▸':'▾'}</span>`;h.setAttribute('aria-expanded',!COL.has(g))}
   const bk=named.filter(r=>r._bk).length,nk=new Set(named.map(r=>{const n=nmOf(r);return n?KEY(n):val(r,'.bnm').toLowerCase()})).size;
   const sk=named.filter(r=>r.querySelector('.bnu').checked).length;CNT.textContent=named.length?`${named.length}${named.length>BCMAX?' of '+BCMAX+' max':''} Digimon \u00b7 ${nk} kind${nk>1?'s':''}${sk?` \u00b7 ${sk} not used`:''}`:'';CNT.hidden=!named.length;
   // filter chips: stage, then role
   const stc=[0,0,0,0,0];named.forEach(r=>stc[stOf(r)]++);const rc={};Object.keys(RL).forEach(c=>rc[c]=named.filter(r=>roleOf(r)===c).length);
   const ch=(a,on,t,n,cls)=>`<button type="button" class="bchp${cls?' '+cls:''}${on?' on':''}" ${a} aria-pressed="${on}">${t}<small>${n}</small></button>`;
   const CH=named.length?`<span class="bchg">${ch('data-sg="-1"',STGF<0,'All',named.length)}${[0,1,2,3,4].filter(g=>stc[g]||STGF===g).map(g=>ch(`data-sg="${g}"`,STGF===g,GN[g],stc[g])).join('')}</span><span class="bchg">${Object.keys(RL).filter(c=>rc[c]||ROLEF===c).map(c=>ch(`data-rl="${c}"`,ROLEF===c,RL[c][0],rc[c],RL[c][1])).join('')}</span>`:'';
   const CE=$('bcchips');if(CE._h!==CH){CE.innerHTML=CH;CE._h=CH}
   NONE.hidden=!(named.length&&!shown&&filt);bulkState()}
  const sel=()=>rows().filter(r=>r.querySelector('.bsel').checked&&!r.classList.contains('bcx'));
  function bulkState(){const S=sel(),vis=rows().filter(r=>!r.classList.contains('bcx')&&val(r,'.bnm'));$('bcsn').textContent=S.length?`${S.length} selected`:'';$('bcbmu').disabled=$('bcbrm').disabled=$('bcbnu').disabled=$('bcbmn').disabled=$('bcbfd').disabled=!S.length;$('bcbulk').classList.toggle('has',S.length>0);
   SA.checked=vis.length>0&&S.length===vis.length;SA.indeterminate=S.length>0&&S.length<vis.length}
  SA.onchange=()=>{rows().forEach(r=>{if(!r.classList.contains('bcx')&&val(r,'.bnm'))r.querySelector('.bsel').checked=SA.checked});bulkState()};
  const clearSel=()=>{rows().forEach(r=>{r.querySelector('.bsel').checked=false});bulkState()};
  // remove rows with an Undo that puts each back where it was
  const removeRows=(L,msg)=>{if(!L.length)return;const back=L.map(r=>({r,nx:r.nextSibling}));L.forEach(r=>r.remove());const auto=rows().length?null:addRow(['','','','']);store();arrange();
   if(window.toast)toast(msg,()=>{back.reverse().forEach(({r,nx})=>own.insertBefore(r,nx&&nx.parentNode===own?nx:null));if(auto&&!val(auto,'.bnm'))auto.remove();store();arrange()})};
  $('bcbmu').onclick=()=>{const S=sel();if(!S.length)return;const on=!S.every(r=>r.querySelector('.bmu').checked);
   if(on){const now=rows().filter(r=>r.querySelector('.bmu').checked&&!S.includes(r)).length;if(now+S.length>MAXMU){if(window.toast)toast(`Up to ${MAXMU} Digimon can be marked Must use, so the search stays fast. That would make ${now+S.length}; select fewer.`);return}}
   S.forEach(r=>{r.querySelector('.bmu').checked=on;if(on){r.querySelector('.bnu').checked=false;r.querySelector('.bmn').checked=false;r.querySelector('.bfd').checked=false}sum(r)});store();clearSel();arrange()};
  const roleBulk=(c,nm,cap)=>()=>{const S=sel();if(!S.length)return;const on=!S.every(r=>r.querySelector('.'+c).checked);
   if(on&&cap){const now=rows().filter(r=>r.querySelector('.'+c).checked&&!S.includes(r)).length;if(now+S.length>cap){if(window.toast)toast(`Up to ${cap} Digimon can be marked ${nm}. That would make ${now+S.length}; select fewer.`);return}}
   S.forEach(r=>{['bmn','bfd','bmu','bnu'].forEach(x=>{if(x===c)r.querySelector('.'+x).checked=on;else if(on)r.querySelector('.'+x).checked=false});sum(r)});store();clearSel();arrange()};
  $('bcbmn').onclick=roleBulk('bmn','Main',MAXMN);$('bcbfd').onclick=roleBulk('bfd','Fodder',0);
  $('bcbnu').onclick=()=>{const S=sel();if(!S.length)return;const on=!S.every(r=>r.querySelector('.bnu').checked);S.forEach(r=>{r.querySelector('.bnu').checked=on;if(on){r.querySelector('.bmu').checked=false;r.querySelector('.bmn').checked=false;r.querySelector('.bfd').checked=false}sum(r)});store();clearSel();arrange();if(window.toast)toast(on?`${S.length} Digimon left out of the search.`:`${S.length} Digimon back in the search.`)};
  $('bcbrm').onclick=()=>{const S=sel(),man=S.filter(r=>!r._bk),bk=S.length-man.length;
   if(bk&&window.toast&&!man.length){toast('Digimon from your DigiBank stay in the list. Untick “Use in chain” on the DigiBank tab to leave them out.');return}
   removeRows(man,`Removed ${man.length} Digimon.${bk?` ${bk} from your DigiBank stayed.`:''}`);clearSel()};
  const sig=r=>[nmOf(r)||val(r,'.bnm').toLowerCase(),num(r,'.bdp')||0,num(r,'.blv'),num(r,'.bml'),num(r,'.bqy'),(r._mv||[]).slice().sort().join('|')].join('~');
  $('bcdup').onclick=()=>{const seen=new Set(),D=[];rows().filter(r=>r._bk&&val(r,'.bnm')).forEach(r=>seen.add(sig(r)));
   rows().forEach(r=>{if(r._bk||!val(r,'.bnm'))return;const k=sig(r);if(seen.has(k))D.push(r);else seen.add(k)});
   if(!D.length){if(window.toast)toast('No duplicates: every Digimon in the list is different.');return}removeRows(D,`Removed ${D.length} duplicate${D.length>1?'s':''}.`)};
  $('bcclr').onclick=()=>{const L=rows().filter(r=>!r._bk&&val(r,'.bnm'));if(!L.length)return;removeRows(L,`Cleared ${L.length} Digimon.${UB.checked?' Your DigiBank Digimon stayed.':''}`)};
  Q.addEventListener('input',()=>{clearTimeout(AT);AT=setTimeout(arrange,150)});SOr.addEventListener('change',()=>{saveUI();arrange()});UO.addEventListener('change',arrange);
  const vw=document.querySelectorAll('[data-cv]'),setV=v=>{CV=v;own.classList.toggle('bcards',v==='c');$('bcbox').classList.toggle('bcards',v==='c');vw.forEach(b=>b.classList.toggle('on',b.dataset.cv===v));if(v!=='c')closeEd();shutRM()};
  vw.forEach(b=>b.onclick=()=>{setV(b.dataset.cv);saveUI();arrange()});setV(CV);
  // Use my DigiBank: every bank Digimon ticked "Use in chain" is in the list, kept in step with the bank
  let PINS=new Set(saved&&saved.pins||[]),SKIPS=new Set(saved&&saved.skips||[]),MAINS=new Set(saved&&saved.mains||[]),FODS=new Set(saved&&saved.fods||[]);
  const roleSets=()=>{const B=rows().filter(r=>r._bk),id=r=>r._bid||r._gone,here=new Set(B.map(id)),f=(c,old)=>new Set([...B.filter(r=>r.querySelector(c).checked).map(id),...[...old].filter(i=>!here.has(i))]);PINS=f('.bmu',PINS);SKIPS=f('.bnu',SKIPS);FODS=f('.bfd',FODS);MAINS=new Set([...f('.bmn',MAINS)].slice(0,MAXMN))};
  function syncBank(){const on=UB.checked&&!!window.DWB,L0=on?DWB.get().filter(x=>x.use!==false):[];
   // over the limit: keep the ones with the highest DP, then Max level (in bank order), and say how many were left out
   const L=chainBankRows(L0,rows().filter(r=>!r._bk&&val(r,'.bnm')).length);
   const ids=new Set(L.map(x=>x.id)),lm=$('bclim'),out=L0.length-L.length;lm.hidden=!out;if(out)lm.innerHTML=`Your DigiBank has ${L0.length} Digimon ticked &ldquo;Use in chain&rdquo;. The list holds up to ${BCMAX}, so it kept the ${L.length} with the highest DP and Max level and left out ${out}. Untick some on the DigiBank tab to choose.`;
   $('bcubn').textContent=window.DWB?`(${DWB.get().filter(x=>x.use!==false).length} in your bank)`:'';if(FILL)FILL.hidden=on;
   rows().forEach(r=>{if(!r._bk)return;if(on&&ids.has(r._bid))return;if(r._cp){r._bk=0;r._cp=0;plainLook(r);sum(r)}else r.remove()});
   if(on){let added=0,nn=rows().filter(z=>val(z,'.bnm')).length;const byId=new Map(rows().filter(z=>z._bid).map(z=>[z._bid,z]));L.forEach(x=>{let r=byId.get(x.id);if(r&&!r._bk){r._bk=1;r._cp=1;bankLook(r)}
     if(!r){if(nn>=BCMAX)return;nn++;r=addRow([x.n,String(x.dp||0),x.lv!=null?String(x.lv):'',x.ml!=null?String(x.ml):'',PINS.has(x.id),x.mv||[],x.q!=null?String(x.q):'',x.id,SKIPS.has(x.id),x.hm||[],x.bl||1,MAINS.has(x.id),FODS.has(x.id)]);r._bk=1;bankLook(r);added++}
     r._mv=(x.mv||[]).slice();r._hm=(x.hm||[]).slice();r._bl=x.bl||1;const kc=r.querySelector('.bkc');kc.innerHTML=r._mv.map(m=>`<span class="bchip">${esc(m)}</span>`).join('')+[...new Set(r._hm)].filter(m=>!r._mv.includes(m)).map(m=>`<span class="bchip bchh">${esc(m)} <small>to learn</small></span>`).join('');sum(r)});
    if(L.length)rows().forEach(r=>{if(!r._bk&&!val(r,'.bnm')&&!r.contains(document.activeElement))r.remove()})}
   if(!rows().length)addRow(['','','','']);arrange()}
  window.__bcSync=syncBank;
  UB.addEventListener('change',()=>{roleSets();syncBank();store()});
  if(window.DWB)DWB.on(()=>{if(UB.checked){roleSets();syncBank()}else $('bcubn').textContent=`(${DWB.get().filter(x=>x.use!==false).length} in your bank)`;rows().forEach(sum);later()});
  window.__bcLoad=o=>{UB.checked=!!o.ub;PINS=new Set(o.pins||[]);SKIPS=new Set(o.skips||[]);MAINS=new Set(o.mains||[]);FODS=new Set(o.fods||[]);syncBank()};
  // after a search: mark the Digimon the route uses
  window.__bcUsed=list=>{const S=new Set(list||[]);rows().forEach(r=>{r.classList.toggle('bused',S.has(r));sum(r)});const n=S.size;$('bcuol').hidden=!n;
   $('bcuol').lastChild.textContent=n?` Only the ${n} the route uses`:' Only ones the route uses';if(!n)UO.checked=false;arrange()};
  window.__bcStart=()=>{const b=$('bcres');if(!b)return;const t=b.getBoundingClientRect().top;if(t>innerHeight-120||t<0)b.scrollIntoView({block:'start',behavior:'smooth'})};
  own.addEventListener('input',e=>{if(e.target.matches('.bnm,.bdp,.blv,.bml,.bqy')&&own.querySelector('.bused')){/* the list changed, so the old route may not fit any more */}});
  rows().forEach(prep);UB.checked=!!(saved&&saved.ub);syncBank();
  READY=1;
 }catch(e){console.error('DNA Chain list tools failed to start',e)}})();

})();


/* ===== quality of life ===== */
(()=>{try{
const $=id=>document.getElementById(id);
const css=document.createElement('style');css.textContent=`
html,body{overflow-anchor:none}
#top{position:sticky;top:0;z-index:60;background:var(--bg);padding:6px 0;margin:4px 0 10px}
#top.stuck{padding:4px 0;box-shadow:0 6px 12px -8px rgba(0,0,0,.45)}
#top.stuck button{padding:3px 10px;font-size:13px}
.toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:300;background:var(--fg);color:var(--bg);border-radius:10px;padding:8px 10px 8px 14px;display:flex;gap:12px;align-items:center;font-size:14px;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:calc(100vw - 32px)}
.toast button{font:inherit;font-weight:700;border:0;border-radius:7px;padding:4px 10px;cursor:pointer;background:var(--bg);color:var(--fg)}
.toast .x{background:none;color:inherit;opacity:.7;padding:4px 6px}
#totop{position:fixed;right:16px;bottom:18px;z-index:250;border:1px solid var(--bd);background:var(--card);color:var(--fg);border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.3)}
#totop[hidden]{display:none}
.dgrec{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 4px;font-size:12.5px}
.dgrec>small{color:var(--mut);margin-right:2px}
.dgrec .dg{border:1px solid var(--bd);border-radius:999px;padding:2px 10px 2px 4px;background:var(--card);cursor:pointer;display:inline-flex;align-items:center;gap:4px;text-decoration:none}
.dgrec .dg img{width:22px;height:22px;object-fit:contain;image-rendering:pixelated}
.dgrec .clr{border:0;background:none;color:var(--mut);cursor:pointer;font:inherit;font-size:12px;text-decoration:underline}
@media (max-width:640px){#top.stuck{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#top.stuck::-webkit-scrollbar{display:none}#top.stuck button{flex:0 0 auto;padding:3px 9px;font-size:12px}.toast{bottom:12px}}`;
document.head.appendChild(css);

/* --- undo message --- */
let TT=null;
window.toast=(msg,undo)=>{let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
 t.innerHTML='';const sp=document.createElement('span');sp.textContent=msg;t.appendChild(sp);
 if(undo){const b=document.createElement('button');b.type='button';b.textContent='Undo';b.onclick=()=>{clearTimeout(TT);t.remove();undo()};t.appendChild(b)}
 const x=document.createElement('button');x.type='button';x.className='x';x.setAttribute('aria-label','Dismiss');x.textContent='✕';x.onclick=()=>{clearTimeout(TT);t.remove()};t.appendChild(x);
 clearTimeout(TT);TT=setTimeout(()=>t.remove(),7000)};

/* --- copy link to a Digipedia page --- */
const pageBase=()=>{let base=location.href.split('#')[0],framed=false;try{framed=window.self!==window.top}catch(e){framed=true}
 const ref=(document.referrer||'').split('#')[0];if((framed||!/^(https?|file):/.test(base))&&/^https?:\/\/[^/]+\/./.test(ref))base=ref;return base};
window.dgCopy=()=>{if(!DG.cur)return;const u=pageBase()+'#dg='+encodeURIComponent(DG.cur);
 const ok=()=>toast(`Link to ${DG.cur} copied.`),bad=()=>{window.prompt('Copy this link:',u)};
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok).catch(bad);else bad()};

/* --- recently viewed --- */
const RK2='dw2-recent';const rld=()=>{try{const v=JSON.parse(localStorage.getItem(RK2)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
const recRender=()=>{const box=$('dgrec');if(!box)return;const L=rld().filter(n=>PROP[n.toLowerCase()]);box.hidden=!L.length;
 box.innerHTML=L.length?'<small>Recently viewed:</small>'+L.map(n=>{const p=PIC[KEY(n)];return `<span class="dg" data-dg="${n}" data-nolink>${p?`<img src="${p}" alt="">`:''}${n}</span>`}).join('')+'<button type="button" class="clr">Clear</button>':''};
window.dgRecent=n=>{n=PROP[n.toLowerCase()]||n;const L=rld().filter(x=>x!==n);L.unshift(n);L.length=Math.min(L.length,10);try{localStorage.setItem(RK2,JSON.stringify(L))}catch(e){}recRender()};
$('dgrec').addEventListener('click',e=>{if(e.target.closest('.clr')){try{localStorage.removeItem(RK2)}catch(x){}recRender()}});
recRender();

/* --- Back / Forward buttons move between tabs and Digipedia pages --- */
let BUSY=true;const cur=()=>({t:CT,dg:CT=='dv'&&DG.cur?DG.cur:null});
const urlOf=st=>st.dg?'#dg='+encodeURIComponent(st.dg):location.pathname+location.search;
const note=()=>{if(BUSY)return;const s=cur(),h=history.state;if(h&&h.t===s.t&&h.dg===s.dg)return;try{history.pushState(s,'',urlOf(s))}catch(e){}};
const _setTop=setTop;setTop=function(t){_setTop(t);note()};
const _closeDg=closeDg;closeDg=function(){_closeDg();note()};
window.addEventListener('popstate',e=>{const s=e.state||{t:'dv',dg:null};BUSY=true;try{
 if(s.dg&&PROP[s.dg.toLowerCase()]){DG.cur=s.dg;_setTop('dv');renderDg(s.dg);const d=$('dd');if(d)d.scrollIntoView({block:'start'})}
 else{if(s.t=='dv'&&DG.cur)_closeDg();_setTop(s.t||'dv')}
 try{localStorage.setItem('dw2-tab',s.t||'dv')}catch(x){}}finally{BUSY=false}});
window.__navReady=()=>{try{history.replaceState(cur(),'',urlOf(cur()))}catch(e){}BUSY=false};

/* --- tabs stay at the top, smaller once you scroll --- */
// a marker just above the tabs decides when they're stuck (the tabs themselves always sit at the top once stuck, so they can't be used to measure);
// when they shrink, the space they took stays reserved so nothing below them jumps
const TOP=$('top'),SEN=document.createElement('div');SEN.style.cssText='height:0;margin:0;padding:0';TOP.parentNode.insertBefore(SEN,TOP);
const stick=()=>{const was=TOP.classList.contains('stuck'),now=SEN.getBoundingClientRect().top<-2;if(now===was)return;
 if(now){const h0=TOP.offsetHeight;TOP.classList.add('stuck');const h1=TOP.offsetHeight;TOP.style.marginBottom=(10+Math.max(0,h0-h1))+'px';
  const on=TOP.querySelector('button.on');if(on&&TOP.scrollWidth>TOP.clientWidth)TOP.scrollLeft=Math.max(0,on.offsetLeft-12)}
 else{TOP.classList.remove('stuck');TOP.style.marginBottom=''}};
window.addEventListener('resize',()=>{if(TOP.classList.contains('stuck')){TOP.classList.remove('stuck');TOP.style.marginBottom='';stick()}});

/* --- back to top --- */
const tt=document.createElement('button');tt.id='totop';tt.type='button';tt.hidden=true;tt.textContent='↑ Top';tt.setAttribute('aria-label','Back to top');tt.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});document.body.appendChild(tt);
const onScroll=()=>{stick();tt.hidden=!(window.scrollY>500&&CT!='mp');hideP()};
window.addEventListener('scroll',onScroll,{passive:true});

function hideP(){}
onScroll();

/* --- keyboard: / or Ctrl+K jumps to the search box, Esc closes things --- */
const SEARCH={dv:'dq',bank:'bks',bc:'bct',mv:'mvq',wk:'wkq',dna:'fa',mp:'mp-search'};
document.addEventListener('keydown',e=>{const tg=e.target,typing=tg&&(tg.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName));
 if(((e.key=='/'&&!typing)||(e.key.toLowerCase()=='k'&&(e.ctrlKey||e.metaKey)))&&!e.altKey){const id=SEARCH[CT];let el=id&&$(id);if(!el||!el.offsetParent){const pane=$(CT=='dna'?'pdna':CT);el=pane&&[...pane.querySelectorAll('input[type=text],input:not([type]),input[type=search]')].find(x=>x.offsetParent)}
  if(el){e.preventDefault();el.focus();el.select&&el.select()}return}
 if(e.key=='Escape'){hideP();const t=document.querySelector('.toast');if(t&&!typing){t.remove();return}
  if(typing){tg.blur();return}
  if(CT=='dv'&&DG.cur){closeDg();return}}});

/* --- Enter moves to the next box in a DNA Chain row; a typo'd name is tidied up --- */
const ORD=['bnm','bdp','blv','bml','bqy'];
$('bcown').addEventListener('keydown',e=>{if(e.key!='Enter')return;const inp=e.target,row=inp.closest('.bcrow');if(!row)return;const k=ORD.findIndex(c=>inp.classList.contains(c));if(k<0)return;e.preventDefault();
 if(k==0){const sg=inp.parentNode.querySelector('.sug'),f=sg&&sg.style.display!='none'&&sg.querySelector('div[data-n]');if(f&&!PROP0[inp.value.trim().toLowerCase()]){inp.value=f.dataset.n;inp.dispatchEvent(new Event('input',{bubbles:true}))}if(sg)sg.style.display='none'}
 if(k<ORD.length-1){row.querySelector('.'+ORD[k+1]).focus();return}
 let nx=row.nextElementSibling;while(nx&&(!nx.classList.contains('bcrow')||nx.classList.contains('bcx')||nx.classList.contains('bcbank')))nx=nx.nextElementSibling;if(nx)nx.querySelector('.bnm').focus();else{const ad=$('bcadd');if(ad&&!ad.disabled){ad.click();const rs=$('bcown').querySelectorAll('.bcrow');const last=rs[rs.length-1];if(last&&last!==row)last.querySelector('.bnm').focus()}}});
document.addEventListener('change',e=>{const t=e.target;if(!t.matches||!t.matches('.bnm,#bkn,#bct,#fa,#fb,#dq'))return;const v=t.value.trim();if(!v)return;const n=PROP[v];if(n&&n!==v){t.value=n;t.dispatchEvent(new Event('input',{bubbles:true}))}},true);
}catch(e){console.error('quality-of-life features failed to start',e)}})();

// remember the last tab this browser was on (first visit opens Digipedia)
document.getElementById('top').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(b)try{localStorage.setItem('dw2-tab',b.dataset.t)}catch(x){}});
let OD=null;try{const o=JSON.parse(localStorage.getItem('dw2-open')||'null');if(o&&Date.now()-o.t<20000)OD=o.n;localStorage.removeItem('dw2-open')}catch(e){}
if(/^#dg=/.test(window.__H0||'')){try{OD=decodeURIComponent(window.__H0.slice(4))}catch(e){}}
// old links with a build code in them: tidy the address, but never load or jump to the planner from it
if(/^#b-/.test(window.__H0||''))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
if(OD&&PROP[OD.toLowerCase()])openDg(OD);else{let lt=null;try{lt=localStorage.getItem('dw2-tab')}catch(e){}const lb=lt&&lt!='dv'&&document.querySelector('#top button[data-t="'+lt+'"]');if(lb)lb.click();else showDv()}
if(window.__navReady)__navReady();
