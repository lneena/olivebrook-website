const menu=document.querySelector('#menu');
const nav=document.querySelector('#nav');
if(menu && nav){
 const immersive=document.body.classList.contains('home-immersive');
 function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));if(immersive)nav.inert=!open;}
 menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
 if(immersive){document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus();}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))setMenu(false);});}
}
// Gallery images open in the existing accessible dialog.
document.querySelectorAll('#gallery .photo').forEach(el=>{const img=el.querySelector('img');if(!img)return;const button=document.createElement('button');button.textContent='Enlarge photograph';button.setAttribute('aria-label','Enlarge '+img.alt);button.addEventListener('click',()=>{const dialog=document.querySelector('#lightbox');dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.showModal();});el.removeAttribute('role');el.append(button);});
const season=document.querySelector('#season');
const tariffs=[[5000,4500,4000,3500,1500,1250],[5500,5000,4500,4000,1750,1500],[4500,4000,3500,3000,1250,1000]];
const dates=['1 Oct 2026 – 31 May 2027 (excluding peak dates)','15 Dec 2026 – 10 Jan 2027','1 Jun 2027 – 30 Sep 2027'];
if(season){function renderRates(){const i=Number(season.value);document.querySelector('#season-dates').textContent=dates[i];document.querySelector('#rates').innerHTML=['Wooden Cottage','Eden Cottage','Adam Cottage','Eve Cottage','Extra person / bed','Child (6–12)'].map((name,j)=>`<tr><td>${name}</td><td>₹${tariffs[i][j].toLocaleString('en-IN')}</td></tr>`).join('');}season.addEventListener('change',renderRates);renderRates();}
const filters=document.querySelectorAll('[data-filter]'); filters.forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.filter==='all'));button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-category]').forEach(item=>item.hidden=button.dataset.filter!=='all'&&item.dataset.category!==button.dataset.filter);});});
document.querySelector('#close-lightbox')?.addEventListener('click',()=>document.querySelector('#lightbox').close());
const form=document.querySelector('#booking');
if(form){const today=new Date();const localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);form.elements.arrival.min=localDate;function updateDeparture(){const d=new Date((form.elements.arrival.value||localDate)+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+1);form.elements.departure.min=d.toISOString().slice(0,10);if(form.elements.departure.value&&form.elements.departure.value<form.elements.departure.min)form.elements.departure.value='';}form.elements.arrival.addEventListener('change',updateDeparture);updateDeparture();const room=new URLSearchParams(location.search).get('room');if(['Wooden','Eden','Adam','Eve'].includes(room))form.elements.room.value=room;form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form));const status=document.querySelector('#form-status');if(data.arrival<localDate||data.departure<=data.arrival){status.textContent='Choose a future or current check-in date and a later check-out date.';return;}const body=Object.entries(data).map(([k,v])=>`${k}: ${v}`).join('\n');status.textContent='Your email app should open. Please review and send the enquiry.';location.href='mailto:mail@olivebrookmunnar.com?subject='+encodeURIComponent('OliveBrook booking enquiry')+'&body='+encodeURIComponent(body);});}

// Homepage slideshow; other pages are unaffected.
const slides=[...document.querySelectorAll('.hero-slide')];
if(slides.length){
 const controls=document.querySelector('.hero-controls'), count=controls.querySelector('.slide-count'), pause=controls.querySelector('[data-pause]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'); let current=0, timer, paused=reduced.matches;
 function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.classList.toggle('active',j===current));count.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');}
 function schedule(){clearInterval(timer);if(!paused&&!document.hidden)timer=setInterval(()=>show(current+1),7000);}
 function sync(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');schedule();}
 controls.querySelector('[data-prev]').addEventListener('click',()=>{show(current-1);schedule();});controls.querySelector('[data-next]').addEventListener('click',()=>{show(current+1);schedule();});pause.addEventListener('click',()=>{paused=!paused;sync();});document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',e=>{if(e.matches){paused=true;sync();}});sync();
}
