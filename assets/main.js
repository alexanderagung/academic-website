const b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.tbl').forEach(t=>{
  const f=t.querySelector('.filter'),q=f.querySelector('input'),s=[...f.querySelectorAll('select')],o=f.querySelector('output');
  const rows=[...t.querySelectorAll('tbody tr')].map(r=>[r,r.textContent.toLowerCase()]);
  const run=()=>{const w=q.value.toLowerCase().split(/\s+/).filter(Boolean);let k=0;
    rows.forEach(([r,x])=>{const ok=w.every(v=>x.includes(v))&&s.every(e=>!e.value||r.dataset[e.dataset.k]===e.value);r.hidden=!ok;k+=ok});
    o.textContent=`${k} / ${rows.length} ${t.dataset.shown}`};
  f.hidden=false;f.addEventListener('input',run);run();
});
document.querySelectorAll('.bagikan button').forEach(b=>{
  if(!navigator.clipboard)return;
  const s=b.querySelector('span'),t=s.textContent;b.hidden=false;
  b.addEventListener('click',()=>navigator.clipboard.writeText(b.dataset.url).then(()=>{s.textContent=b.dataset.ok;setTimeout(()=>{s.textContent=t},2500)},()=>{}));
});
