(function(){const R=document.documentElement,B=document.getElementById('thm'),sys=()=>window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
let s=null;try{s=localStorage.getItem('dw2-theme')}catch(e){}R.dataset.theme=(s==='light')?'light':'dark';
const cur=()=>R.dataset.theme||(sys()?'dark':'light'),lab=()=>{const d=cur()==='dark';B.innerHTML=d?'<span aria-hidden="true">&#9728;</span> Light mode':'<span aria-hidden="true">&#9790;</span> Dark mode';B.setAttribute('aria-pressed',d)};
B.onclick=()=>{const n=cur()==='dark'?'light':'dark';R.dataset.theme=n;try{localStorage.setItem('dw2-theme',n)}catch(e){}lab()};
lab();if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener('change',lab)})();