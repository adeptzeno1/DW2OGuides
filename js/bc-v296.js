(()=>{try{
 const $=id=>document.getElementById(id),own=$('bcown'),go=$('bcgo');if(!own||!go)return;
 const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 // ---- mode: Make a Digimon / Build up my Main / What can I make now?
 const MD={make:['Make a Digimon','Find Route','Get a Digimon you want, with the moves you pick.'],
  build:['Build up my Main','Make my plan','Raise your Main&rsquo;s stats generation by generation, the efficient way.'],
  now:['What can I make now?','Show what I can make','See what your Digimon can become without catching anything.']};
 let mode='make';const hint=()=>mode==='make'?(($('bcsm')||{}).checked?'Best stats has a 90-second default time limit.':'Fewest steps is instant.'):mode==='build'?'Worked out right away.':'Instant.';
 const setMode=m=>{if(!MD[m])m='make';mode=m;window.__bcMode=m;document.querySelectorAll('#bcs3 [data-md]').forEach(e=>e.hidden=e.dataset.md!==m);
  $('bcs3t').textContent=MD[m][0];$('bcmdd').innerHTML=MD[m][2];if(!go.disabled){go.textContent=MD[m][1]}go.dataset.lb=MD[m][1];$('bcgoh').textContent=hint();
  $('bccatch').hidden=m==='now';$('bcmore').hidden=m!=='make';
  const bo=$('bmout'),ro=$('bcout'),vw=$('bcvw');if(bo)bo.hidden=m!=='build';if(ro)ro.hidden=m==='build';if(vw&&m==='build')vw.hidden=true;
  document.querySelectorAll('input[name=bcmd]').forEach(r=>r.checked=r.value===m);LS('dw2-bc-mode',m);if(window.__bmMode)window.__bmMode(m)};
 window.__bcSetMode=setMode;
 document.querySelectorAll('input[name=bcmd]').forEach(r=>r.addEventListener('change',()=>{if(r.checked)setMode(r.value)}));
 ['bcsm','bcrf0'].forEach(id=>{const e=$(id);if(e)e.addEventListener('change',()=>{if(!go.disabled)$('bcgoh').textContent=hint()})});
 const rfShow=()=>{const b=!!($('bcsm')||{}).checked;document.querySelectorAll('#bcmore [data-rf]').forEach(e=>e.hidden=e.dataset.rf!==(b?'best':'fewest'))};
 const advCnt=()=>{const c=id=>($(id)||{}).checked,v=id=>(($(id)||{}).value||'').trim(),b=!!c('bcsm');
  const n=[!!v('bctm'),!b&&c('bcany'),!b&&c('bchq'),b&&v('bcsmp')!=='ml'&&!!v('bcsl'),b&&v('bcfd')==='0',b&&c('bcsmx'),c('bcresok')].filter(Boolean).length,e=$('bcadvs');e.hidden=!n;e.textContent=n+' changed'};
 ['bcsm','bcrf0','bcsmp'].forEach(id=>{const e=$(id);if(e)e.addEventListener('change',()=>{rfShow();advCnt()})});
 $('bcmore').addEventListener('change',advCnt);$('bcmore').addEventListener('input',advCnt);rfShow();advCnt();window.__bcAdv=()=>{rfShow();advCnt()};
 // the button does what the mode says (Make a Digimon keeps the route search as it was)
 $('bcs3').addEventListener('click',e=>{if(e.target.closest('#bcgo'))window.__bcNoSk=0;if(e.target.closest('#bcgo')&&mode!=='make'){e.stopImmediatePropagation();e.preventDefault();if(go.disabled)return;
  if(mode==='now'){$('bcmk').click()}else if(window.__bmRun)window.__bmRun()}},true);
 // a saved chain is a Make a Digimon route
 $('bcout').addEventListener('click',e=>{if(e.target.closest('.bmkc')&&mode==='now')setTimeout(()=>setMode('make'),0)},true);
 $('bcsv').addEventListener('click',e=>{if(e.target.closest('button'))setTimeout(()=>{if(mode!=='make'&&$('bcout').innerHTML.trim()&&!(Date.now()-(window.__bmJust||0)<1500))setMode('make');dlFromSel();if(window.__bcAdv)window.__bcAdv()},80)},true);
 // ---- best cleared domain level: sets the catch level of every stage
 const SEL=[['bclr',1,20],['bclc',11,30],['bclu',21,99],['bclm',31,99]],DL=$('bcdl'),DLH=$('bcdlh');
 const dlHelp=()=>{const v=parseInt(DL.value),c=isNaN(v)?null:Math.max(10,Math.min(99,v));
  DLH.innerHTML=c==null?'Empty: catches are planned at the lowest level of each stage. Catches join at their own level, never above your best cleared domain level (at least 10).':
   `Catches join at their own level, up to this (at least 10): Rookies up to Lv ${Math.min(20,c)}, Champions Lv ${Math.max(11,Math.min(30,c))}, Ultimates Lv ${Math.max(21,c)}, Megas Lv ${Math.max(31,c)}.`;DLH.innerHTML+=why};
 const dlToSel=()=>{const v=parseInt(DL.value),c=isNaN(v)?null:Math.max(10,Math.min(99,v));SEL.forEach(([id,lo,hi])=>{const e=$(id);if(!e)return;const nv=String(c==null?lo:Math.max(lo,Math.min(hi,c)));if(e.value!==nv){e.value=nv;e.dispatchEvent(new Event('change',{bubbles:true}))}});dlHelp()};
 const dlFromSel=()=>{let m=0;SEL.forEach(([id,lo])=>{const e=$(id);if(e&&+e.value>lo)m=Math.max(m,+e.value)});DL.value=m?String(m):'';dlHelp()};
 const why='<br>Why we ask: your DigiBank import doesn&rsquo;t say which domains you&rsquo;ve cleared, and that decides which Digimon you can catch and how strong they are. Rookies spawn in domains 1&ndash;20, Champions 8&ndash;30, Ultimates from 18, Megas from 28: the boxes tick themselves when you change this.';
 const dlTicks=()=>{const v=parseInt(DL.value);if(isNaN(v))return;[['bccc',8],['bccu',18],['bccm',28]].forEach(([id,m])=>{const e=$(id);if(e&&e.checked!==(v>=m)){e.checked=v>=m;e.dispatchEvent(new Event('change',{bubbles:true}))}})};
 const dlSave=()=>{LS('dw2-dl',DL.value);const b=$('bkdl');if(b&&b.value!==DL.value)b.value=DL.value};
 DL.addEventListener('change',()=>{dlToSel();dlTicks();dlSave()});DL.addEventListener('input',dlHelp);dlFromSel();window.__bcDl=()=>{dlFromSel();dlToSel()};
 {const v=LS('dw2-dl');if(!DL.value&&v&&!LS('dw2-bc2')){DL.value=v;dlToSel();dlTicks()}const b=$('bkdl');if(b){b.value=DL.value;b.addEventListener('change',()=>{DL.value=b.value;DL.dispatchEvent(new Event('change'))})}}
 const DWB_=$('bcdw');if(DWB_){window.__bcDw=v=>{DWB_.checked=v;LS('dw2-bc-dw',v?'1':'0');if(window.__setDW)window.__setDW(v)};DWB_.checked=LS('dw2-bc-dw')==='1';if(window.__setDW)window.__setDW(DWB_.checked);DWB_.addEventListener('change',()=>{LS('dw2-bc-dw',DWB_.checked?'1':'0');if(window.__setDW)window.__setDW(DWB_.checked)})}
 // ---- your Digimon: counts, Mains, Start from, show/hide list
 const rows=()=>[...own.querySelectorAll('.bcrow')].filter(r=>{const e=r.querySelector('.bnm');return e&&e.value.trim()});
 const rk=r=>r._bid||r.querySelector('.bnm').id;
 const MS=$('bcms'),MSW=$('bcmsw'),MN=$('bcsmn');
 const sum=()=>{const R=rows(),M=R.filter(r=>(r.querySelector('.bmn')||{}).checked);
  MN.hidden=!M.length;MN.textContent=M.length===1?'Main: '+M[0].querySelector('.bnm').value.trim():M.length?M.length+' Mains':'';
  const cur=MS.value,opt=M.map(r=>{const n=r.querySelector('.bnm').value.trim(),lv=r.querySelector('.blv').value,q=r.querySelector('.bqy').value;return [rk(r),n+(lv?', Lv '+lv:'')+(q?', Q'+q:'')]});
  const html='<option value="">Best of my Mains</option>'+opt.map(([k,t])=>`<option value="${k}">${t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</option>`).join('');
  if(MS.dataset.h!==html){MS.innerHTML=html;MS.dataset.h=html;MS.value=opt.some(o=>o[0]===cur)?cur:''}
  MSW.hidden=M.length<2;window.__bcSM=M.length<2?'':MS.value;
  if(R.length===0&&LT.dataset.auto!=='0')showList(true,false);if(window.__bmList)window.__bmList()};
 MS.addEventListener('change',()=>{window.__bcSM=MS.value;LS('dw2-bc-sm',MS.value)});
 {const v=LS('dw2-bc-sm');if(v)MS.dataset.want=v}
 const LT=$('bclt'),LIST=$('bclist');
 const showList=(on,save)=>{LIST.hidden=!on;LT.textContent=on?'Hide list':'Show list';LT.setAttribute('aria-expanded',String(on));if(save)LS('dw2-bc-list',on?'1':'0')};
 LT.addEventListener('click',()=>{LT.dataset.auto='0';showList(LIST.hidden,true)});
 let T=0;const later=()=>{if(T)return;T=requestAnimationFrame(()=>{T=0;sum();if(MS.dataset.want&&[...MS.options].some(o=>o.value===MS.dataset.want)){MS.value=MS.dataset.want;delete MS.dataset.want;window.__bcSM=MSW.hidden?'':MS.value}})};
 new MutationObserver(later).observe(own,{childList:true,subtree:true});own.addEventListener('change',later);own.addEventListener('input',later);
 {const v=LS('dw2-bc-list'),R=rows();showList(v==null?!(($('bcub')||{}).checked&&R.length):(v==='1'||!R.length),false)}
 // ---- live timer while a search runs
 const GH=$('bcgoh');let TI=null;
 new MutationObserver(()=>{const on=go.getAttribute('aria-busy')==='true';clearInterval(TI);
  if(on){const t0=Date.now(),bs=mode==='make'&&($('bcsm')||{}).checked;const f=()=>{const s=Math.round((Date.now()-t0)/1000);GH.textContent=s<1?'':bs?`${s} s (up to 90 s)`:`${s} s`};f();TI=setInterval(f,500)}else GH.textContent=hint()}).observe(go,{attributes:true,attributeFilter:['aria-busy']});
 setMode(LS('dw2-bc-mode')||'make');sum();
}catch(e){console.error(e)}})();