const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const toast = (message) => { const node = $('#toast'); if (!node) return; node.textContent = message; node.classList.add('show'); clearTimeout(window.__toastTimer); window.__toastTimer = setTimeout(()=>node.classList.remove('show'), 2400); };
const menu = $('.menu-toggle'); if (menu) menu.addEventListener('click',()=>{ const nav=$('.nav-links'); const open=nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
$$('.nav-links a').forEach(a=>a.addEventListener('click',()=>$('.nav-links')?.classList.remove('open')));
const io = ('IntersectionObserver' in window) ? new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.12}) : null;
$$('.reveal').forEach(el=>io?io.observe(el):el.classList.add('visible'));
$$('form').forEach(form=>form.addEventListener('submit',e=>{ if(form.id==='book-form'||form.id==='stop-form'||form.id==='task-form') return; e.preventDefault(); toast('Thank you — this is a static demo form.'); form.reset(); }));
const cta = $('#contact-form'); if(cta) cta.addEventListener('submit',e=>{e.preventDefault();toast('Thanks — demo request recorded in this preview.');cta.reset();});

const studyChecks=$$('.study-check');const studyKey='scholar-room-plan';let studySaved={};try{studySaved=JSON.parse(localStorage.getItem(studyKey)||'{}')}catch{};studyChecks.forEach((c,i)=>c.checked=!!studySaved[i]);const updateStudy=()=>{const n=studyChecks.filter(c=>c.checked).length;$('#study-count').textContent=`${n} / 3`;$('#study-fill').style.width=`${n/3*100}%`;$('#study-note').textContent=n===3?'Plan complete. Take a short break before the next one.':`${n} of 3 steps complete. Keep the session gentle.`;localStorage.setItem(studyKey,JSON.stringify(Object.fromEntries(studyChecks.map((c,i)=>[i,c.checked]))));};studyChecks.forEach(c=>c.addEventListener('change',updateStudy));updateStudy();
