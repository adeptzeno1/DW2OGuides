(()=>{try{
 const $=id=>document.getElementById(id),LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
 const setM=m=>{if(!['imp','add','dev'].includes(m))m='imp';document.querySelectorAll('#bks1 [data-bkm]').forEach(e=>e.hidden=e.dataset.bkm!==m);document.querySelectorAll('input[name=bkmd]').forEach(r=>r.checked=r.value===m);LS('dw2-bk-md',m)};
 document.querySelectorAll('input[name=bkmd]').forEach(r=>r.addEventListener('change',()=>{if(r.checked)setM(r.value)}));setM(LS('dw2-bk-md')||'imp');
 const clr=$('bkclr');if(clr)clr.addEventListener('click',()=>{const d=clr.closest('details');if(d)d.open=false;setTimeout(()=>{const q=$('bkclrq');if(q&&!q.hidden)q.scrollIntoView({block:'nearest'})},30)});
 document.addEventListener('click',e=>{document.querySelectorAll('details.bcmn[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
}catch(e){console.error(e)}})();