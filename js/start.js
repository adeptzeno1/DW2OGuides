window.__H0=location.hash;
// most Digimon the DNA Chain list and search take at once (search time barely depends on it: equal Digimon are grouped)
window.BCMAX=1000;
window.qTier=q=>{if(q>100)q-=10;return q>=95?3:q>=85?2:q>=60?1:0};
window.qBars=q=>{if(q==null||q==='')return '';q=+q;const t=qTier(q),H=[4,6.7,9.3,12];return `<span class="qb qb${t}" title="Quality ${q}${q>100?' (Chaos +10)':''}: ${['Normal','Fine','Rare','Perfect'][t]}" aria-hidden="true"><svg viewBox="0 0 14 12" width="14" height="12">${H.map((h,i)=>`<rect x="${i*3.7}" y="${12-h}" width="2.6" height="${h}" rx=".4"${i<=t?' class="on"':''}/>`).join('')}</svg></span>`};