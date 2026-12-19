const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$('.burger').onclick=e=>{const u=$('.nav ul');u.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',u.classList.contains('open'))};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
// horaires (heure suisse)
const H={0:null,1:[7.5,19.5],2:[7.5,19.5],3:[7.5,19.5],4:[7.5,19.5],5:[7.5,19.5],6:[7.5,15]};
const z=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Zurich'}));
const d=z.getDay(),t=z.getHours()+z.getMinutes()/60,h=H[d],open=h&&t>=h[0]&&t<h[1];
const b=$('#badge');if(b){b.classList.toggle('open',!!open);$('span',b).textContent=open?'Ouvert maintenant':'Fermé · lundi–vendredi 7h30–19h30'}
const row=$(`[data-d="${d}"]`);if(row)row.classList.add('today');
// compteur
$$('[data-n]').forEach(el=>{const n=+el.dataset.n;new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){let i=0;const s=setInterval(()=>{i+=Math.ceil(n/30);if(i>=n){i=n;clearInterval(s)}el.textContent=i+(el.dataset.s||'')},35);o.disconnect()}}).observe(el)});
// filtres + lightbox
$$('.filters button').forEach(btn=>btn.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));btn.classList.add('on');
 $$('.gal figure').forEach(f=>f.style.display=(btn.dataset.f==='all'||f.dataset.c===btn.dataset.f)?'':'none')});
const lb=$('.lb');if(lb){$$('.gal figure').forEach(f=>f.onclick=()=>{$('img',lb).src=$('img',f).src;$('img',lb).alt=$('img',f).alt;lb.classList.add('on')});
 lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('on'))}
// formulaire -> mail
const f=$('#devis');if(f)f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
 const body=`Nom : ${v.nom}\nTéléphone : ${v.tel}\nCanton : ${v.canton}\nService : ${v.service}\n\n${v.msg}`;
 location.href=`mailto:ugn.peinture@gmail.com?subject=${encodeURIComponent('Demande de devis – '+v.service)}&body=${encodeURIComponent(body)}`;
 $('#ok').textContent='Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne se passe, écrivez à ugn.peinture@gmail.com.'};
