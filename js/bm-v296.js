(()=>{try{
 // ---- Build up my Main: raise a Main's stats generation by generation, worked out from the game's own rules:
 // DNA results (combine), digivolve DP ranges (DE), DNA starting stats (dnaStart), growth (egrow), catch stats (catch table) and EXP per level
 const $=id=>document.getElementById(id),BOX=$('bmbx'),RES=$('bcres');if(!BOX||!RES||!window.__dw2Stats)return;
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const K=KEY,SS=window.__dw2Stats,EVL=[11,21,31],SL=[1,11,21,31],STN4=['Rookie','Champion','Ultimate','Mega'],TL=41;
 const NM=k=>{const n=CNAME[k]||TNAME[k]||k;try{return typeof NICE==='function'?NICE(n):n}catch(e){return n}};
 const GR=k=>[...(growOf(CNAME[k]||TNAME[k]||k)||'BBBBB')].map(x=>Math.max(0,'ABC'.indexOf(x)));
 const DEK={};Object.keys(DE).forEach(p=>{DEK[K(p)]=DE[p].map(c=>{const x=c[1];let lo,hi;if(x.endsWith('+')){lo=+x.slice(0,-1);hi=1e9}else{const a=x.split('-');lo=+a[0];hi=+(a[1]??a[0])}return{k:K(c[0]),lo,hi}})});
 // EXP to reach a level: the game's own formula (same as the route search uses)
 const XPC=(()=>{const N=L=>{if(L<=10)return Math.floor(L*L*L/3)+L*(L+5);if(L<=20){const a=L-10;return 480+107*a+10*a*a+Math.floor(10*a*a*a/3)}if(L<=30){const a=L-20;return 10*a*a*a+30*a*a+1220*a+5880}if(L<=61){const a=L-30;return 20*a*a*a+60*a*a+4580*a+31080}const d=L-61;return 826540+Math.floor(65535*(d*(d+1)/2+50*d)/50)};const t=[0,0];for(let L=2;L<=99;L++)t[L]=N(L-1);return t})(),xpAt=L=>L<=1?0:XPC[Math.min(99,L)];
 const GOALS={atk:['Attack',s=>s[2]],def:['Defense',s=>s[3]],spd:['Speed',s=>s[4]],hp:['HP',s=>s[0]],bal:['Balanced',s=>s[2]+s[3]+s[4]+(s[0]+s[1])/4]};
 // the line a Digimon follows from here: it digivolves at EL 11, 21 and 31 into the form whose DP range holds its DP
 const lineOf=(k,dp)=>{const p=[k];let c=k;while(ST[c]<3){const e=(DEK[c]||[]).find(e=>dp>=e.lo&&dp<=e.hi);if(!e)break;c=e.k;p.push(c)}return p};
 const grow=(st,path,l0,L,q)=>{st=st.slice();{const n=path.slice(1).filter(k=>EVL[ST[k]-1]<=l0).length;st[0]=Math.min(1200,st[0]+30*n);st[1]=Math.min(1200,st[1]+30*n)}if(L<=l0)return st;const r0=ST[path[0]],dv=[0,0,0,0],clsR=[];clsR[r0]=GR(path[0]);
  path.slice(1).forEach(k=>{const s=ST[k];dv[s]=EVL[s-1];clsR[s]=GR(k)});for(let s=1;s<4;s++)if(!clsR[s])clsR[s]=clsR[s-1]||clsR[r0];
  return SS.egrow({st:st.slice(),l0,l1:L,r0,dv,cls:clsR[r0],clsR,arm:path.some(k=>NM(k)==='Armageddemon')},q)};
 const formAt=(path,L)=>{let f=path[0];path.forEach(k=>{if(L>=SL[ST[k]])f=k});return f};
 const toArr=o=>[o.hp,o.mp,o.at,o.df,o.sp],toObj=a=>({hp:a[0],mp:a[1],at:a[2],df:a[3],sp:a[4]});
 // one DNA Digivolve of two units, the result trained to Lv TL (or its Max level)
 const dna=(A,B,goal)=>{const a=window.__bcALLK[A.k],b=window.__bcALLK[B.k];if(!a||!b||jogOf(a.n,b.n))return null;const dp=Math.max(A.dp,B.dp)+1;let r;try{r=combine(a,b,dp)}catch(e){return null}if(!r)return null;
  const ck=K(r.nm),cs=ST[ck];if(cs==null||cs>2)return null;const hi=A.lv>=B.lv?A:B,lo=hi===A?B:A,q=A.lv===B.lv?Math.max(A.q,B.q):hi.q,ml=Math.min(99,hi.lv+Math.floor(lo.lv/5));
  const st0=toArr(window.dnaStart(toObj(A.st),toObj(B.st),cs)),l0=SL[cs],path=lineOf(ck,dp),L=Math.max(l0,Math.min(TL,ml)),st=grow(st0,path,l0,L,q).map(v=>Math.round(v*10)/10);
  return {k:formAt(path,L),born:ck,path,st,st0,lv:L,l0,ml,q,dp,A,B,cs,
   rc:(A.rc||0)+(B.rc||0),ease:(A.catch&&B.catch)?Math.min(A.w,B.w)*10+(A.ty===B.ty?5:0):(A.catch?A.w*10:(A.ease||0)),cat:A.cat+B.cat,dn:A.dn+B.dn+1,xp:A.xp+B.xp+xpAt(L)-xpAt(l0),score:goal(st)}};
 // what you can catch, at the level your best cleared domain allows (the catch boxes and levels under step 3)
 const catches=st=>{const L=+(($(['bclr','bclc','bclu','bclm'][st])||{}).value)||SL[st],row=(window.__CATCHT[st]||[]).find(r=>r[0]===L);if(!row)return[];
  const NO=window.__bcNOCK?window.__bcNOCK():new Set(),q=+(($('bccq')||{}).value)||48;
  return Object.keys(ST).filter(k=>ST[k]===st&&!NO.has(k)&&!NOWILD.has(k)&&window.__bcALLK[k]).map(k=>{const x=window.__wild(k)||['',10];return {rc:window.__eff(k),k,st:row.slice(2,7),lv:L,ml:row[1],q,dp:0,cat:1,dn:0,xp:0,catch:1,w:x[1],ty:x[0]}})};
 const stagesOn=()=>[0,($('bccc')||{}).checked?1:null,($('bccu')||{}).checked?2:null,($('bccm')||{}).checked?3:null].filter(x=>x!=null);
 // ---- the controls
 BOX.innerHTML=`<div class="flt bcflt">
 <label class="fl"><span>Your Main</span><select id="bmm"></select><small class="bcl" id="bmmh" hidden>No Main marked in your list, so this is your strongest Digimon for the goal. Set Roles in your list to choose.</small></label>
 <label class="fl"><span>Goal</span><select id="bmg"><option value="atk">Attack</option><option value="def">Defense</option><option value="spd">Speed</option><option value="hp">HP</option><option value="bal">Balanced (Attack, Defense, Speed, plus a quarter of HP and MP)</option></select></label>
 <label class="fl"><span>Goal value (empty: as high as it sensibly goes)</span><input id="bmv" type="number" min="1" max="2000" inputmode="numeric" placeholder="e.g. 400"></label>
 <label class="fl"><span>End as</span><select id="bme"><option value="own">Its own line</option><option value="any">Any Digimon (best stats)</option><option value="pick">A Digimon I pick</option></select><input id="bmet" placeholder="e.g. WarGreymon" autocomplete="off" hidden></label>
 <label class="fl"><span>Generations to plan</span><select id="bmn"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="12">Until the goal</option></select><small class="bcl">Plan a few, do them, then make a new plan. After you clear higher domains your catches are stronger.</small></label>
 <label class="fl"><span>Partners from your list</span><select id="bmp"><option value="none">None, catch every partner</option><option value="fod">Fodder and Must use only</option><option value="any">Any, except Main, Don&rsquo;t use and favorites</option></select><small class="bcl">Mains, Don&rsquo;t use and reserved Digimon are never used. Must use goes first.</small></label></div>`;
 const MM=$('bmm'),GG=$('bmg'),GV=$('bmv'),EE=$('bme'),ET=$('bmet'),PP=$('bmp'),NG=$('bmn');
 {const s=JSON.parse(LS('dw2-bm')||'{}');if(s.g)GG.value=s.g;if(s.v)GV.value=s.v;if(s.e)EE.value=s.e;if(s.t)ET.value=s.t;PP.value=s.p||'any';if(s.n)NG.value=s.n;ET.hidden=EE.value!=='pick';MM.dataset.want=s.m||''}
 const saveSet=()=>LS('dw2-bm',JSON.stringify({m:MM.value,g:GG.value,v:GV.value,e:EE.value,t:ET.value,p:PP.value,n:NG.value}));
 [MM,GG,GV,EE,ET,PP,NG].forEach(e=>e.addEventListener('change',()=>{ET.hidden=EE.value!=='pick';saveSet()}));
 const own=$('bcown'),rowsAll=()=>[...own.querySelectorAll('.bcrow')].filter(r=>{const e=r.querySelector('.bnm');return e&&e.value.trim()});
 const bankOf=r=>r._bid&&window.DWB?DWB.get().find(x=>x.id===r._bid)||null:null;
 const unitOf=r=>{const n=r.querySelector('.bnm').value.trim(),k=K(n),b=bankOf(r);if(!k||ST[k]==null)return null;
  const lv=parseInt(r.querySelector('.blv').value)||(b&&b.lv)||null,ml=parseInt(r.querySelector('.bml').value)||(b&&b.ml)||null,q=parseInt(r.querySelector('.bqy').value),dp=parseInt(r.querySelector('.bdp').value)||0;
  const st=b&&b.st&&!b.sx&&[b.st.hp,b.st.mp,b.st.at,b.st.df,b.st.sp].every(v=>v!=null)?[b.st.hp,b.st.mp,b.st.at,b.st.df,b.st.sp]:null;
  // the highest stage of the moves it knows (0-3): these stay learnable through every DNA, unless it's marked Fodder
  const gs=r.querySelector('.bfd').checked?0:window.__mvTop(r._mv||[]);
  return {k,n,lv,ml,gs,q:isNaN(q)?48:q,dp,st,id:r._bid||r.querySelector('.bnm').id,row:r,cat:0,dn:0,xp:0,own:1}};
 window.__bmList=()=>{const M=rowsAll().filter(r=>r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked);
  const gf=(GOALS[GG.value]||GOALS.atk)[1],L=(M.length?M:rowsAll().filter(r=>!r.querySelector('.bnu').checked)).map(unitOf).filter(Boolean).sort((a,b)=>M.length?ST[b.k]-ST[a.k]||(b.lv||0)-(a.lv||0):ST[b.k]-ST[a.k]||(b.st?gf(b.st):-1)-(a.st?gf(a.st):-1));$('bmmh').hidden=!!M.length||!L.length;
  const h=(L.length?'':`<option value="" disabled selected>${window.DWB&&DWB.get().length&&!($('bcub')||{}).checked?'Tick Use my DigiBank in step 1':'Add your Digimon in step 1 first'}</option>`)+L.map(u=>`<option value="${esc(u.id)}">${esc(NM(u.k))}${u.lv?', Lv '+u.lv:''}${u.q!=null?', Q'+u.q:''}${u.st?', Attack '+u.st[2]:''}</option>`).join('');
  if(MM.dataset.h!==h){const cur=MM.value||MM.dataset.want;MM.innerHTML=h;MM.dataset.h=h;if([...MM.options].some(o=>o.value===cur&&cur))MM.value=cur}};GG.addEventListener('change',()=>window.__bmList());
 window.__bmList();
 // ---- output area
 const OUT=document.createElement('div');OUT.id='bmout';OUT.hidden=true;RES.insertBefore(OUT,RES.firstChild);
 window.__bmMode=m=>{OUT.hidden=m!=='build'};
 // ---- a plan is kept as data: the steps, the Digimon each generation uses and your progress. It stays after a reload,
 // can be saved under Saved chains, and Update plan keeps the same Digimon while they still give the gain.
 const f0=v=>Math.round(v).toLocaleString('en-US'),f1=v=>String(Math.round(v)),xpF=v=>v>=1e6?(Math.round(v/1e5)/10)+'M':v>=1e4?Math.round(v/1e3)+'k':f0(v);
 const CURK='dw2-bm-cur';let CUR=null,SAVED=null;try{CUR=JSON.parse(LS(CURK)||'null')}catch(e){CUR=null}
 const PJ=()=>{try{return JSON.parse(localStorage.getItem('dw2-bc-proj')||'{}')||{}}catch(e){return {}}};
 const persist=()=>{LS(CURK,JSON.stringify(CUR));if(SAVED){const P=PJ();if(P[SAVED]&&P[SAVED].kind==='build'){P[SAVED].b=CUR;P[SAVED].res=CUR&&CUR.res||[];try{localStorage.setItem('dw2-bc-proj',JSON.stringify(P))}catch(e){}}else SAVED=null}};
 window.__bmCur=()=>CUR&&CUR.gens&&CUR.gens.length?CUR:null;
 window.__bmSaved=n=>{SAVED=n;persist();draw()};
 window.__bmLoad=(n,o)=>{if(!o||!o.b)return;window.__bmJust=Date.now();CUR=o.b;SAVED=n||null;const s=CUR.set||{};if(s.g)GG.value=s.g;GV.value=s.v||'';if(s.e)EE.value=s.e;ET.value=s.t||'';ET.hidden=EE.value!=='pick';if(s.p)PP.value=s.p;if(s.n)NG.value=s.n;MM.dataset.want=CUR.mainId||'';window.__bmList();if([...MM.options].some(x=>x.value===CUR.mainId))MM.value=CUR.mainId;saveSet();LS(CURK,JSON.stringify(CUR));if(window.__bcSetMode)window.__bcSetMode('build');OUT.hidden=false;draw()};
 const stepsAll=M=>[].concat(...(M.pre||[]).map(p=>p.steps),...M.gens.map(g=>g.steps));
 const isDone=st=>(CUR.done[st.id]||0)>=st.n,genDone=g=>g.steps.every(isDone),progress=M=>stepsAll(M).some(st=>(M.done[st.id]||0)>0);
 OUT.addEventListener('change',e=>{const c=e.target.closest('input[data-si]');if(!c||!CUR)return;CUR.done[c.dataset.si]=c.checked?1:0;persist();draw(true)});
 OUT.addEventListener('click',e=>{const b=e.target.closest('button[data-sc],button[data-u]');if(!b||!CUR)return;
  if(b.dataset.u==='upd'){window.__bmRun('update');return}if(b.dataset.u==='new'){window.__bmRun('new');return}if(b.dataset.u==='keep'){draw();return}
  const st=stepsAll(CUR).find(x=>x.id===b.dataset.si);if(!st)return;CUR.done[st.id]=Math.max(0,Math.min(st.n,(CUR.done[st.id]||0)+(+b.dataset.sc)));persist();draw(true)});
 const sigOf=P=>{if(P.own)return 'O:'+P.id;if(P.two)return 'P:'+P.A.id+'+'+P.B.id;if(P.catch)return 'C:'+P.k;let x=P;while(x&&x.A&&!x.A.catch)x=x.A;return x&&x.A?'F:'+x.A.k+'+'+x.B.k+'>'+x.born:'?'};
 const D=k=>`<span class="dg" data-dg="${esc(NM(k))}"><b>${esc(NM(k))}</b></span>`,AN=k=>/^[AEIOU]/i.test(NM(k))?'an':'a';
 const WH=(...ks)=>{const x=ks.map(k=>window.__wild(k)).filter(Boolean);if(!x.length)return '';const t=[...new Set(x.map(y=>y[0]))];return t.length===1?` <small class="bwh">${ks.length>1?`Both are ${t[0]}: e`:'E'}asiest in a ${t[0]} domain (${window.__domt(t[0])}).</small>`:` <small class="bwh">${ks.map(k=>`${esc(NM(k))}: ${(window.__wild(k)||[''])[0]} domains (${window.__domt((window.__wild(k)||[''])[0])})`).join(' &middot; ')}.</small>`};
 const evo=r=>{const p=r.path.filter(k=>SL[ST[k]]<=r.lv).slice(1);return p.length?`, digivolving into ${p.map(k=>`${D(k)} at Lv ${SL[ST[k]]}`).join(' and ')}`:''},tr=r=>`train it to Lv ${r.lv}${evo(r)}`;
 const altH=A=>{if(!A||!A.length)return '';const OWNK=new Set(rowsAll().filter(r=>!r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked).map(r=>K(r.querySelector('.bnm').value.trim())));
  const L=A.map(x=>({...x,own:OWNK.has(x.a)||(x.b&&OWNK.has(x.b))})).sort((p,q)=>(q.own?1:0)-(p.own?1:0)||(q.e||0)-(p.e||0)),nm=k=>esc(NM(k))+(OWNK.has(k)?' <span class="bcl">(in your list)</span>':'')+window.__rare(k);
  return `<details class="bmalt"><summary>Same result: ${L.length} other ${L[0].b?'pair':'catch'}${L.length===1?'':'es'.slice(L[0].b?1:0)}</summary><div class="bmaltl">${L.slice(0,60).map(x=>`<span>${nm(x.a)}${x.b?' + '+nm(x.b):''} &rarr; ${esc(NM(x.born))}</span>`).join('')}${L.length>60?`<span class="bcl">and ${L.length-60} more</span>`:''}</div></details>`};
 // the steps of one generation, each with a fixed id (generation, the Digimon it uses, the step) so ticks follow the same steps after an update
 const genSteps=(gn,from,P,r,alts)=>{const sig=sigOf(P),S=[],id=role=>gn+'|'+sig+'|'+role;
  if(P.own)S.push({id:id('own'),n:1,html:`Use your ${D(P.k)} (Lv ${P.lv}).`});
  else if(P.two)S.push({id:id('two'),n:1,html:`DNA your ${D(P.A.k)} (Lv ${P.A.lv}) + your ${D(P.B.k)} (Lv ${P.B.lv}) into ${D(P.born)} (DP ${P.dp}, Max level ${P.ml}, Quality ${P.q}), and ${tr(P)}. This is the partner.`});
  else if(P.catch)S.push({id:id('c'),n:1,html:`Catch ${AN(P.k)} ${D(P.k)} at Lv ${P.lv}.${window.__rare(P.k)}${WH(P.k)}`,x:altH(alts)});
  else{const chain=[];let x=P;while(x&&!x.catch&&!x.own){chain.unshift(x);x=x.A===x.B?x.A:null;if(x&&x.catch)break}
   const base=chain[0],cnt=2**(chain.length-1);
   S.push({id:id('base'),n:cnt,html:`${cnt>1?`Make ${cnt} of these: c`:'C'}atch ${AN(base.A.k)} ${D(base.A.k)}${window.__rare(base.A.k)} (Lv ${base.A.lv}) and ${AN(base.B.k)} ${D(base.B.k)}${window.__rare(base.B.k)} (Lv ${base.B.lv}), DNA them into ${D(base.born)} (DP ${base.dp}), and ${tr(base)}.${WH(base.A.k,base.B.k)}`,x:altH(alts)});
   chain.slice(1).forEach((c,i)=>{const m=2**(chain.length-2-i);S.push({id:id('t'+(i+2)),n:m,html:`DNA two ${D(c.A.k)} together${m>1?` (do this ${m} times)`:''} into ${D(c.born)} (DP ${c.dp}), and ${tr(c)}.`})})}
  S.push({id:id('main'),n:1,html:`DNA your ${D(from.k)} (Lv ${from.lv}) + the ${D(P.k)} into ${D(r.born)} (DP ${r.dp}, Max level ${r.ml}, Quality ${r.q}), and ${tr(r)}. This is your new Main.`});return S};
 // ---- make a plan, or update the current one
 window.__bmRun=how=>{saveSet();const go=$('bcgo');OUT.hidden=false;
  const fail=t=>{OUT.innerHTML=`<div class="bcw">${t}</div>`+(CUR&&how==='update'?'<div class="bcgor" style="margin-top:8px"><button class="qbtn" type="button" data-u="keep">Back to my plan</button></div>':'');OUT.scrollIntoView({block:'nearest'})};
  if(how!=='update'&&how!=='new'&&CUR&&CUR.gens&&progress(CUR)){OUT.innerHTML=`<div class="bcw"><b>You&rsquo;ve started a plan.</b> A new plan starts over and loses your ticks. <b>Update plan</b> keeps it and works it out again from your Main&rsquo;s stats now.</div><div class="bcgor" style="margin-top:8px"><button class="qbtn bcgob" type="button" data-u="upd">Update plan</button><button class="qbtn" type="button" data-u="new">Start a new plan</button><button class="qbtn" type="button" data-u="keep">Keep my plan</button></div>`;OUT.scrollIntoView({block:'nearest'});return}
  let prev=how==='update'&&CUR&&CUR.gens?CUR:null,doneN=0,expK=null;
  if(prev){while(doneN<prev.gens.length&&prev.gens[doneN].steps.every(st=>(prev.done[st.id]||0)>=st.n))doneN++;if(doneN)expK=prev.gens[doneN-1].k}
  // the Main: the one picked; after a finished generation, the Digimon that generation made
  if(prev&&!doneN&&prev.mainId&&MM.value!==prev.mainId)
   return fail('This plan uses a different Main. Select the original Main to update it, or start a new plan with your selection.');
  let MR=rowsAll().find(r=>(r._bid||r.querySelector('.bnm').id)===MM.value);
  if(prev&&doneN&&(!MR||K(MR.querySelector('.bnm').value.trim())!==expK)){const matches=rowsAll().filter(r=>!r.querySelector('.bnu').checked&&K(r.querySelector('.bnm').value.trim())===expK).map(unitOf).filter(Boolean);
   if(matches.length>1)return fail('More than one '+D(expK)+' matches the finished generation. Select your new Main before updating the plan.');
   const c=matches[0];
   if(!c)return fail(`You&rsquo;ve finished generation ${doneN}, so your new Main should be ${D(expK)}. Import it into your DigiBank (and tick <b>Use my DigiBank</b>), then press <b>Update plan</b> again.`);MM.value=c.id;MR=c.row}
  const M0=MR&&unitOf(MR);
  if(!M0)return fail('Pick your Main first. Mark it as <b>Main</b> in your list (step 1), or tick <b>Use my DigiBank</b>.');
  if(!M0.st)return fail(`Your plan needs ${esc(NM(M0.k))}&rsquo;s real stats. Import it from the game into your <b>DigiBank</b> (or import again if its stats are out of date).`);
  if(!M0.lv)return fail(`Enter ${esc(NM(M0.k))}&rsquo;s Level in your list.`);
  if(!window.__bcALLK[M0.k]){const L=Math.max(M0.lv,Math.min(TL,M0.ml||99));if(!window.__bcALLK[formAt(lineOf(M0.k,M0.dp),L)])return fail(ST[M0.k]===0&&L<11?`${esc(NM(M0.k))}&rsquo;s Max level (${M0.ml}) is below 11, so it can&rsquo;t digivolve, and Rookies can&rsquo;t DNA Digivolve. Pick another Main.`:`${esc(NM(M0.k))} can&rsquo;t DNA Digivolve, so it can&rsquo;t be built up this way.`)}
  const S0=prev?prev.set:{m:MM.value,g:GG.value,v:GV.value,e:EE.value,t:ET.value,p:PP.value,n:NG.value};
  const gk=S0.g,[gN,goal]=GOALS[gk]||GOALS.atk,want=parseInt(S0.v)||null;
  let tgt=null;if(S0.e==='own')tgt=prev&&prev.own0?prev.own0:M0.k;else if(S0.e==='pick'){const t=K(String(S0.t||'').trim());if(!t||ST[t]==null)return fail('Type the Digimon it should end as, or pick another <b>End as</b> option.');tgt=t}
  const own0=tgt;if(tgt){const S=new Set([tgt]),q=[tgt];while(q.length){const k=q.pop();(DEK[k]||[]).forEach(e=>{if(!S.has(e.k)){S.add(e.k);q.push(e.k)}})}tgt=S}
  window.__bmModes=prev?prev.gens.slice(doneN).map(g=>g.md||'line'):null;window.__bmVr=prev?prev.vr||0:null;const prefs=prev?prev.gens.slice(doneN).map(g=>g.pref):null,NGEN=prev?Math.max(1,prev.gens.length-doneN):Math.min(12,+S0.n||2);
  if(go)go.disabled=true;
  setTimeout(()=>{try{const M=plan(M0,gk,gN,goal,want,tgt,prefs,NGEN,doneN);
    M.set=S0;M.own0=own0;M.mainId=M0.id;M.mainK=M0.k;M.at=Date.now();
    if(prev){M.gens=prev.gens.slice(0,doneN).map(g=>Object.assign({},g,{fin:1})).concat(M.gens);M.pre=doneN?[]:M.pre;M.start=prev.start;M.startSt=prev.startSt;
     const ids=new Set(stepsAll(M).map(s=>s.id));M.done={};Object.keys(prev.done||{}).forEach(k=>{if(ids.has(k))M.done[k]=prev.done[k]});M.updated=Date.now()}
    else M.done={};
    CUR=M;persist();draw();OUT.scrollIntoView({block:'nearest'})}catch(e){console.error(e);fail('Something went wrong working out the plan.')}finally{if(go)go.disabled=false}},20)};
 function plan(M0,gk,gN,goal,want,tgt,prefs,NGEN,gOff){
  const STG=stagesOn(),C=STG.map(catches),CAT=[].concat(...C);
  // your own partners, by the setting (never a Main, Don't use or reserved; Must use first)
  const RS=window.__bcRes?window.__bcRes():new Set(),pm=PP.value;
  const OWN=pm==='none'?[]:rowsAll().filter(r=>!r.querySelector('.bmn').checked&&!r.querySelector('.bnu').checked&&!(r._bid&&RS.has(r._bid))&&(pm==='any'&&!bankOf(r)?.fav||r.querySelector('.bfd').checked||r.querySelector('.bmu').checked)).map(unitOf).filter(u=>u&&u.id!==M0.id&&u.st&&u.lv&&window.__bcALLK[u.k]).map(u=>Object.assign(u,{mu:u.row.querySelector('.bmu').checked}));
  const TWO=[];for(let i=0;i<OWN.length;i++)for(let j=i+1;j<OWN.length;j++){const r=dna(OWN[i],OWN[j],goal);if(!r)continue;const g=Math.max(OWN[i].gs||0,OWN[j].gs||0);if(g&&(ST[r.k]<g||r.lv<10*g+5))continue;TWO.push(Object.assign(r,{two:1,gs:g,rc:0,cat:0,mu:OWN[i].mu||OWN[j].mu}))}
  TWO.sort((a,b)=>b.score-a.score);{const n={};TWO.splice(0,TWO.length,...TWO.filter(x=>(n[x.k]=(n[x.k]||0)+1)<=8).slice(0,60))}
  // fodder Megas built from catches: two catches, then twins of that (2, 4, 8 ... catches)
  const R2=v=>Math.round(v*100),best=(L,n,keep)=>{const seen=new Set(),o=[];L.sort((a,b)=>R2(b.score)-R2(a.score)||(b.ease||0)-(a.ease||0)).forEach(x=>{if(keep&&keep(x)){o.push(x);return}const key=x.k+'|'+x.born;if(o.length<n&&!seen.has(key)){seen.add(key);o.push(x)}});return o};
  const keepS=new Set((prefs||[]).map(p=>p&&p.sig).filter(s=>s&&s[0]==='F'));
  let F1=[];for(let i=0;i<CAT.length;i++)for(let j=i;j<CAT.length;j++){const r=dna(CAT[i],CAT[j],goal);if(r)F1.push(r)}
  const TIERS=[];const F1ALL=F1;
  let LINEP=null;if(tgt){const A=window.__bcALLK;LINEP=new Set();const tk=[...tgt].filter(k=>A[k]);const sp=[...new Set(F1.map(x=>x.k))];
   sp.forEach(x=>{for(const t of tk){for(let d=(M0.dp||0)+1;d<=(M0.dp||0)+12;d++){let z;try{z=combine(A[t],A[x],d)}catch(e){continue}if(z&&lineOf(K(z.nm),d).some(y=>tgt.has(y))){LINEP.add(x);return}}}})}
  const lineBest={};if(LINEP)F1.forEach(x=>{if(LINEP.has(x.k)&&(!lineBest[x.k]||x.score>lineBest[x.k].score))lineBest[x.k]=x});const keepL=new Set(Object.values(lineBest));
  const comT=new Set(best(F1.filter(x=>(x.rc||0)<=2.01),12));F1=best(F1,12,x=>keepS.has(sigOf(x))||keepL.has(x)||comT.has(x));TIERS[1]=F1;for(let t=2;t<=6;t++){TIERS[t]=TIERS[t-1].map(x=>dna(x,x,goal)).filter(Boolean)}
  // the Main: train it to the end of its growth first (EL 41) when it isn't there yet
  const pre=[];let M=Object.assign({},M0,{cat:0,dn:0,xp:0});
  if(M.lv<TL||!window.__bcALLK[M.k]){const ml=M.ml||99,L=Math.max(M.lv,Math.min(TL,ml));if(L>M.lv||!window.__bcALLK[M.k]){const path=lineOf(M.k,M.dp),st=grow(M.st,path,M.lv,L,M.q);
   pre.push({L,from:M.lv,k2:formAt(path,L),st,v:goal(st),xp:xpAt(L)-xpAt(M.lv),steps:[{id:'pre|'+M0.id+'|'+L,n:1,html:L===M.lv?`Digivolve ${D(M0.k)} into ${D(formAt(path,L))}.`:`Train ${D(M0.k)} from Lv ${M.lv} to Lv ${L}${formAt(path,L)!==M0.k?`, digivolving into ${D(formAt(path,L))}`:''}.`}]});
   M=Object.assign({},M,{k:formAt(path,L),st,lv:L})}}
  const onLine=c=>!tgt||tgt.has(c.k);
  // can a Main of this form and DP get back to the line in one DNA, with something you can catch or use?
  const RETC=new Map(),retP=[...new Set(CAT.map(c=>c.k).concat(OWN.map(u=>u.k)))];
  const canRet=(k,dp)=>{const key=k+'|'+dp;if(RETC.has(key))return RETC.get(key);const A=window.__bcALLK,me=A[k];let ok=false;if(me&&tgt)for(const x of retP){let z;try{z=combine(me,A[x],dp+1)}catch(e){continue}if(z&&lineOf(K(z.nm),dp+1).some(y=>tgt.has(y))){ok=true;break}}RETC.set(key,ok);return ok};
  const runOne=(modes,vr)=>{const hold=vr===2&&modes.length>1&&TWO.length?[TWO[0].A.id,TWO[0].B.id]:[],used=new Set([M0.id]),G=[];let stop='',cur=M;
  for(let gi=0;gi<12;gi++){const md=modes[gi],now=goal(cur.st);if(want&&now>=want&&onLine(cur)){stop='goal';break}if(md==null){stop='limit';break}
   const opts=[];let risk=null;const tryP=(P,tier)=>{if(P.lv>cur.lv)return;const r=dna(cur,P,goal);if(!r)return;r.gs=Math.max(cur.gs||0,P.gs||0);if(r.gs&&(ST[r.k]<r.gs||r.lv<10*r.gs+5||r.lv<10*Math.max(r.gs,r.cs)+2)){risk=risk||{r,P};return}if(tgt&&md!=='free'){const h=r.path.find(k=>tgt.has(k));if(!h||(!tgt.has(r.k)&&r.lv>=SL[ST[h]]))return}opts.push({r,P,tier,sig:sigOf(P)})};
   const lastG=gi===modes.length-1,held=id=>!lastG&&hold.includes(id);OWN.filter(u=>!used.has(u.id)&&!held(u.id)).forEach(u=>tryP(u,0));
   if(vr===1||vr===2&&lastG)TWO.filter(x=>!used.has(x.A.id)&&!used.has(x.B.id)).forEach(x=>tryP(x,0));
   STG.forEach(s=>(C[STG.indexOf(s)]||[]).forEach(c=>{const L=Math.min(c.lv,cur.lv);if(L<SL[s])return;const row=window.__CATCHT[s].find(x=>x[0]===L);tryP(L===c.lv?c:Object.assign({},c,{lv:L,st:row.slice(2,7),ml:row[1]}),1)}));
   for(let t=1;t<=6;t++)(TIERS[t]||[]).forEach(F=>tryP(F,2**t));
   if(md==='free'&&modes[gi+1]==='ret'&&tgt){const f=opts.filter(o=>canRet(o.r.k,o.r.dp));opts.splice(0,opts.length,...f)}
   if(!opts.length){stop=risk?'moves':tgt?'line':'none';break}
   const gain=o=>goal(o.r.st)-now,need=Math.max(1,now*0.02),good=o=>gain(o)>=need||(want&&goal(o.r.st)>=want);
   const pv=o=>goal(o.r.st)-(o.P.two?need:0),ez=o=>o.P.own||o.P.two?999:o.P.catch?o.P.w*10:(o.P.ease||0);
   // updating: keep the Digimon this generation used before, with more of them if needed, while they still give the gain
   const pf=prefs&&prefs[gi];let pick=null,note='';
   if(pf){const same=opts.filter(o=>o.sig===pf.sig&&o.tier>=pf.tier).sort((a,b)=>a.tier-b.tier);const ok=same.filter(good);
    if(ok.length){pick=ok[0];if(pick.tier>pf.tier)note=`Now needs ${pick.tier} catches of the same Digimon instead of ${pf.tier}, because your Main is stronger.`}
    else note=same.length?`${pf.label} doesn&rsquo;t raise ${esc(gN)} by 2% any more (your Main has ${f1(now)} now), so this generation uses different Digimon.`:`${pf.label} can&rsquo;t be used with your settings now (catch stages, domain level or your list changed), so this generation uses different Digimon.`}
   if(!pick){const ok=opts.filter(good);if(ok.length){const ef=o=>o.P.own||o.P.two?0:(o.P.rc||o.P.cat||0),m=Math.min(...ok.map(ef));const at=ok.filter(o=>ef(o)<=m+1e-6);at.sort((a,b)=>(b.P.mu?1:0)-(a.P.mu?1:0)||R2(pv(b))-R2(pv(a))||ez(b)-ez(a));pick=at[0]}}
   // the generation that comes back to the line has to happen: the best way back, even under +2%
   if(!pick&&(md==='ret'||(md==='free'&&modes[gi+1]==='ret'))){const L=opts.slice().sort((a,b)=>R2(goal(b.r.st))-R2(goal(a.r.st))||a.tier-b.tier||ez(b)-ez(a));pick=L[0]||null}
   if(!pick){stop='flat';if(note)G.push({note,stopHere:1});break}
   if(!want&&!prefs&&gi&&md!=='ret'&&modes[gi+1]!=='ret'&&!pick.P.own&&!pick.P.two&&(pick.P.rc||pick.P.cat||0)>=16&&gain(pick)<now*.05){stop='work';break}
   const alt=opts.filter(o=>o.tier===pick.tier&&o.r.cs!==pick.r.cs).sort((a,b)=>goal(b.r.st)-goal(a.r.st))[0];
   if(pick.P.own)used.add(pick.P.id);if(pick.P.two){used.add(pick.P.A.id);used.add(pick.P.B.id)}
   const same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<0.05);let alts=[];
   if(pick.P.catch){alts=opts.filter(o=>o!==pick&&o.tier===1&&o.P.catch&&o.r.k===pick.r.k&&same(o.r.st,pick.r.st)).map(o=>({a:o.P.k,born:o.r.born,e:o.P.w*10}))}
   else if(!pick.P.own&&!pick.P.two){let b=pick.P;while(b&&!b.A.catch)b=b.A;if(b)alts=F1ALL.filter(x=>x!==b&&x.k===b.k&&same(x.st,b.st)&&x.dp===b.dp).map(x=>({a:x.A.k,b:x.B.k,born:x.born,e:x.ease||0}))}
   const r=pick.r,P=pick.P,gn=gOff+gi+1,lab=P.own?`Your ${NM(P.k)}`:P.two?`Your ${NM(P.A.k)} + your ${NM(P.B.k)}`:P.catch?NM(P.k):(()=>{let x=P;while(!x.A.catch)x=x.A;return `${NM(x.A.k)} + ${NM(x.B.k)}`})();
   const why=alt?(()=>{const d=Math.round(goal(r.st)-goal(alt.r.st));return `${STN4[r.cs]} start: ${d>=0?'+':''}${d} ${esc(gN)} over the best ${STN4[alt.r.cs]} start with the same number of catches.`})():'';
   G.push({md,rc:P.own||P.two?0:(P.rc||P.cat||0),pref:{sig:pick.sig,tier:pick.tier,label:esc(lab)},before:now,after:goal(r.st),st:r.st,k:r.k,cat:P.cat||0,dn:(P.dn||0)+1,xp:(P.xp||0)+xpAt(r.lv)-xpAt(r.l0),own:P.own?P.id:P.two?[P.A.id,P.B.id]:null,why,note,steps:genSteps(gn,cur,P,r,alts)});
   cur=Object.assign({},r,{cat:0,dn:0,xp:0})}
  return {G,stop,cur}};
  // the variant that ends highest; one with more DNA has to be 2% better
  const runModes=modes=>{let w=null,wv=0;const nd=R=>R.G.reduce((t,g)=>t+(g.dn||0),0);for(const vr of window.__bmVr!=null?[window.__bmVr]:TWO.length?[0,1,2]:[0]){const R=runOne(modes,vr);R.vr=vr;if(!w){w=R;wv=goal(R.cur.st);continue}const v=goal(R.cur.st),ok=onLine(R.cur),wo=onLine(w.cur);
   if(ok!==wo){if(ok){w=R;wv=v}continue}if(want&&wv>=want){if(v>=want&&nd(R)<nd(w)){w=R;wv=v}continue}const ef=R=>R.G.reduce((t,g)=>t+(g.rc||0),0);if(ef(R)<=ef(w)&&v>wv+(nd(R)>nd(w)?Math.max(1,wv*.02):.5)||v>=wv-.5&&ef(R)<ef(w)){w=R;wv=v}}return w};
  // which plan: stay on the line every generation, or leave it for a while and come back in the last generation (only when that ends higher)
  let win,kind='',stayV=null,stayOK=true,shapeNote='',modes0=window.__bmModes||null;window.__bmModes=null;
  if(!tgt)win=runModes(Array(NGEN).fill('free'));
  else if(modes0){win=runModes(modes0);if(!onLine(win.cur)&&win.G.length){win=null;shapeNote='The old way back to the line doesn&rsquo;t work any more, so the plan was worked out again.'}else if(modes0.includes('free'))kind='leave'}
  if(tgt&&!win){const A=runModes(Array(NGEN).fill('line'));win=A;stayV=goal(A.cur.st);const effOf=R=>R.G.reduce((a,g)=>a+(g.rc||0),0),better=(X,Y)=>{const x=goal(X.cur.st),y=goal(Y.cur.st);if(want&&x>=want&&y>=want)return effOf(X)<effOf(Y);if(want&&(x>=want)!==(y>=want))return x>=want;if(Math.abs(x-y)<=Math.max(1,y*0.02))return effOf(X)<effOf(Y);return x>y};stayOK=onLine(A.cur)&&(A.G.some(g=>!g.stopHere)||!NGEN);
   for(let j=1;j<NGEN;j++){const B=runModes(Array(j).fill('free').concat(['ret']).concat(Array(Math.max(0,NGEN-j-1)).fill('line')));const gs=B.G.filter(g=>!g.stopHere);
    if(gs.length>=j+1&&gs[j]&&gs[j].md==='ret'&&onLine(B.cur)&&goal(B.cur.st)>goal(M.st)&&((win===A&&!stayOK)||better(B,win))){win=B;kind='leave'}}}
  const G=win.G;let stop=win.stop,cur=win.cur;
  let lineHelp='';if(stop==='line'&&tgt){const A=window.__bcALLK,dp=(cur.dp||0)+1,me=A[cur.k],L=[];
   if(me)Object.keys(A).forEach(k=>{let r;try{r=combine(me,A[k],dp)}catch(e){return}if(!r)return;const p=lineOf(K(r.nm),dp);if(p.some(x=>tgt.has(x)))L.push(k)});
   const NO=window.__bcNOCK?window.__bcNOCK():new Set(),dl=parseInt(($('bcdl')||{}).value)||0,MIN=[1,8,18,28],box=['','bccc','bccu','bccm'];
   const why=k=>{const s=ST[k];if(NOWILD.has(k))return 'it isn&rsquo;t a wild Digimon';if(NO.has(k))return 'you marked it as can&rsquo;t find';if(dl<MIN[s])return `${STN4[s]}s spawn from domain ${MIN[s]}`;if(s&&!($(box[s])||{}).checked)return `tick ${STN4[s]}s under Catch new Digimon`;return ''};
   if(L.length){const sh=L.slice(0,6).map(k=>{const w=why(k);return `${D(k)} (${STN4[ST[k]]}${w?': '+w:''})`});lineHelp=`From here, ${esc(NM([...tgt][0]))}&rsquo;s line only continues with ${sh.join(', ')}${L.length>6?` and ${L.length-6} more`:''} as the partner.`}
   else lineHelp=`No Digimon at all gives a DNA result that leads back to ${esc(NM([...tgt][0]))}&rsquo;s line from here (its DP is ${cur.dp||0}).`}
  const gens=G.filter(g=>!g.stopHere),stopNote=(G.find(g=>g.stopHere)||{}).note||'';
  return {vr:win.vr||0,shapeNote,kind,stayV,stayOK,modes:gens.map(g=>g.md||'line'),lineHelp,gN,gk,want,start:goal(M0.st),startSt:M0.st,fin:cur.st,finV:goal(cur.st),stop,stopNote,tgtName:tgt?NM([...tgt][0]):'',pre,gens,label:`${NM(M0.k)}: ${gN}`,
   res:[M0.id].concat(gens.flatMap(g=>g.own||[]))}}
 // ---- showing it
 function draw(keepY){if(!CUR||!CUR.gens){OUT.innerHTML='';return}const M=CUR,gN=M.gN,all=stepsAll(M),nd=all.filter(isDone).length,y=keepY?window.scrollY:null;
  const li=st=>{const v=Math.min(st.n,M.done[st.id]||0),ok=v>=st.n;return `<li class="${ok?'bmdone':''}">${st.n>1?`<div class="bmsc"><span class="bmcnt"><button type="button" class="qbtn" data-sc="-1" data-si="${esc(st.id)}" aria-label="One less">&minus;</button><b>${v}/${st.n}</b><button type="button" class="qbtn" data-sc="1" data-si="${esc(st.id)}" aria-label="One more">+</button></span><span>${st.html}</span></div>`:`<label class="bck"><input type="checkbox" data-si="${esc(st.id)}"${ok?' checked':''}> <span>${st.html}</span></label>`}${st.x||''}</li>`};
  const live=M.gens.filter(g=>!g.fin);let cat=0,dn=0,xp=0;let eff=0;M.gens.forEach(g=>{cat+=g.cat;dn+=g.dn;xp+=g.xp;eff+=g.rc||0});(M.pre||[]).forEach(p=>xp+=p.xp||0);
  const lastV=M.gens.length?M.gens[M.gens.length-1].after:(M.pre[0]?M.pre[0].v:M.start),reached=M.want?lastV>=M.want:null,finSt=M.gens.length?M.gens[M.gens.length-1].st:M.fin;
  const drop=[0,1,2,3,4].map(i=>[['HP','MP','Attack','Defense','Speed'][i],Math.round(finSt[i]-M.startSt[i])]).filter(([n,d])=>n!==gN&&d<=-3);
  let h=`<div class="dsh"><h4 style="margin:0">Your plan${SAVED?` <span class="bcl">saved as &ldquo;${esc(SAVED)}&rdquo;</span>`:''}</h4><span class="cnt">${nd} of ${all.length} steps done</span></div>
  <div class="bmtot"><span class="cnt">${esc(gN)}: ${f1(M.start)} &rarr; <b>${f1(lastV)}</b></span>${M.want?`<span class="cnt">${reached?'Goal reached':'Goal '+M.want+' not reached'}</span>`:''}<span class="cnt">${M.gens.length} generation${M.gens.length===1?'':'s'}</span><span class="cnt">${cat} catch${cat===1?'':'es'}</span>${eff>cat+0.5?`<span class="cnt" title="Rare Digimon spawn less often, so they count as more catches">about ${Math.round(eff)} catches&rsquo; worth of searching (rare Digimon)</span>`:''}<span class="cnt">${dn} DNA</span><span class="cnt">about ${xpF(xp)} training EXP</span></div>`;
  if(M.gens.length)h+=`<div class="bmst">${['HP','MP','Attack','Defense','Speed'].map((nm,i)=>`<span class="cnt">${nm} ${f1(M.startSt[i])} &rarr; ${f1(finSt[i])}</span>`).join(' ')}</div>`+(drop.length?`<p class="tip" style="margin:4px 0 0">This plan only raises ${esc(gN)}: ${drop.map(([n,d])=>`${n} goes down by ${-d}`).join(', ')}. Pick <b>Balanced</b> as the goal to keep everything up.</p>`:'');
  if(M.kind==='leave'){const nf=M.gens.filter(g=>g.md==='free').length;h+=`<p class="tip" style="margin:6px 0 0">This plan leaves ${esc(M.tgtName)}&rsquo;s line for ${nf} generation${nf===1?'':'s'} because that ends with more ${esc(gN)}: ${f1(lastV)}${M.stayV!=null?(M.stayOK?` instead of ${f1(M.stayV)} if it stayed on the line`:' (it can&rsquo;t stay on the line with what you can catch now)'):''}. Your Main becomes other Digimon in between and comes back in the last generation.</p>`}
  if(M.set&&M.set.p==='none'&&rowsAll().length>1)h+=`<p class="tip" style="margin:6px 0 0">This plan catches every partner. Your own Digimon may give more for less work: see <b>Partners from your list</b>.</p>`;
  const notes=M.gens.filter(g=>g.note&&!g.fin).map((g,i)=>`<li><b>Generation ${M.gens.indexOf(g)+1}:</b> ${g.note}</li>`).concat(M.stopNote?[`<li>${M.stopNote}</li>`]:[]).concat(M.shapeNote?[`<li>${M.shapeNote}</li>`]:[]);
  if(M.updated)h+=notes.length?`<div class="bcw"><b>Updated.</b> What changed:<ul style="margin:4px 0 0">${notes.join('')}</ul></div>`:`<p class="tip">Updated: same Digimon as before, with your Main&rsquo;s stats now.</p>`;
  (M.pre||[]).forEach(p=>{h+=`<div class="how bmgen"><div class="dsh"><b>First: train your Main</b><span class="cnt">${esc(gN)} about ${f1(p.v)}</span></div><ol>${p.steps.map(li).join('')}</ol><p class="tip" style="margin:6px 0 0">Why: up to Lv 41 are the level-ups with the big Attack and Defense gains.</p></div>`});
  M.gens.forEach((g,i)=>{const d=genDone(g);h+=`<div class="how bmgen${d?' bmgd':''}"><div class="dsh"><b>Generation ${i+1}${d?' &#10003;':''}${g.md==='free'?` <span class="bcl">off the line, as ${esc(NM(g.k))}</span>`:g.md==='ret'?` <span class="bcl">back to ${esc(M.tgtName)}</span>`:''}</b><span class="cnt">${esc(gN)} ${f1(g.before)} &rarr; ${f1(g.after)}</span></div><ol>${g.steps.map(li).join('')}</ol><div class="bmst">${['HP','MP','Attack','Defense','Speed'].map((nm,j)=>`<span class="cnt">${nm} ${f1(g.st[j])}</span>`).join(' ')}</div>${g.why?`<p class="tip" style="margin:6px 0 0">${g.why}</p>`:''}</div>`});
  const msg={goal:'',moves:'Every partner from here would lose moves your Digimon know. Train your Main further first, or mark a partner as Fodder.',line:`It can&rsquo;t go further and still end on ${esc(M.tgtName)}&rsquo;s line with what you can catch or use now.${M.lineHelp?' '+M.lineHelp:''} Or pick <b>Any Digimon</b> under <b>End as</b> to keep going on another line.`,none:'No partner you can catch or use gives a DNA result here. Tick more stages to catch.',work:`Stopped here: the next generation would take 16 or more catches for less than 5% more ${esc(gN)}. Set a goal value to plan further.`,limit:'Press <b>Update plan</b> as you go, and make a new plan when these are done or after you clear a higher domain.',flat:`Stopped here: no partner with up to 64 catches raises ${esc(gN)} by 2% or more. Past this point each generation needs twice as many Digimon as the one before.`}[M.stop]||'';
  if(!M.gens.length&&!(M.pre||[]).length)h+=`<div class="bcw">${msg||'Your Main is already at its best for this goal.'}</div>`;else if(msg)h+=`<p class="tip">${msg}</p>`;
  if(M.want&&!reached&&M.stop==='flat')h+=`<p class="tip">Reaching ${M.want} ${esc(gN)} isn&rsquo;t realistic with catches alone from here.</p>`;
  h+=`<div class="bcgor"><button class="qbtn" type="button" data-u="upd">Update plan</button><span class="tip">Works it out again from your Main&rsquo;s stats now (import first). It keeps the same Digimon while they still give the gain, and says what changed if they don&rsquo;t.${SAVED?'':' Save it under <b>Saved chains</b> to keep it or share it.'}</span></div>`;
  h+=`<p class="tip">Every catch is planned at the Quality you picked for catches and at the level your best cleared domain allows. Stats are expected values: real ones vary a little with each level-up. Train the last Main further for more HP and MP and a higher Max level.</p>`;
  OUT.innerHTML=h;if(y!=null)window.scrollTo(0,y)}
 if(CUR&&CUR.gens){OUT.hidden=window.__bcMode!=='build';draw()}
}catch(e){console.error(e)}})();