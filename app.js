const views=[...document.querySelectorAll('.view')];
const navs=[...document.querySelectorAll('[data-view]')];
function show(id){views.forEach(v=>v.classList.toggle('show',v.id===id));navs.forEach(n=>n.classList.toggle('active',n.dataset.view===id));scrollTo(0,0)}
navs.forEach(n=>n.addEventListener('click',()=>show(n.dataset.view)));
document.querySelector('.enter-app').addEventListener('click',()=>show('dashboard'));
document.querySelectorAll('.role').forEach(r=>r.addEventListener('click',()=>{document.querySelectorAll('.role').forEach(x=>x.classList.remove('active'));r.classList.add('active');show(r.dataset.role==='customer'?'payments':'dashboard')}));
setInterval(()=>{const d=new Date();document.getElementById('time').textContent=d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'});},1000);
document.getElementById('clockIn').onclick=()=>document.getElementById('clockStatus').textContent='Clocked In';
document.getElementById('clockOut').onclick=()=>document.getElementById('clockStatus').textContent='Clocked Out';
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}
