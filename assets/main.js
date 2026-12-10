const $=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const burger=document.getElementById('burger'),links=document.getElementById('links');
const veil=document.body.appendChild(Object.assign(document.createElement('div'),{className:'veil'}));
const menu=o=>{links.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);veil.classList.toggle('on',o);document.documentElement.classList.toggle('menu-open',o)};
veil.addEventListener('click',()=>menu(false));
matchMedia('(min-width:981px)').addEventListener('change',()=>menu(false));
burger.addEventListener('click',()=>menu(!links.classList.contains('open')));
links.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
// close when tapping anywhere outside the menu, or pressing Escape
document.addEventListener('pointerdown',e=>{if(links.classList.contains('open')&&!links.contains(e.target)&&!burger.contains(e.target)&&e.target!==veil)menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.getElementById('yr').textContent=new Date().getFullYear();

// closer look tabs
$('[role=tab]').forEach(t=>t.addEventListener('click',()=>$('[role=tab]').forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on})));
$('.subs button').forEach(b=>b.addEventListener('click',()=>{
  const p=b.closest('.p-shot');p.querySelectorAll('.subs button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const i=p.querySelector('img');i.src=`assets/img/${b.dataset.img}.webp?v=2`;i.alt=b.textContent+' screen';
}));

// app launcher
const launch=document.querySelector('.launch'),opened=document.querySelector('.open'),back=document.querySelector('.back');
const dev=document.querySelector('.device'),mshot=document.querySelector('.menushot');let cur='home';
const menuOff=()=>{mshot.hidden=true};
document.querySelector('.pillogo').addEventListener('click',()=>{if(!dev.classList.contains('ph-open'))return;mshot.firstChild.src=`assets/img/mn/${cur}.webp?v=2`;mshot.scrollTop=0;mshot.hidden=false;dev.classList.add('seen')});
mshot.addEventListener('click',menuOff);
const show=on=>{menuOff();dev.classList.toggle('ph-open',on&&opened.classList.contains('ph'));opened.hidden=!on;launch.hidden=on;document.querySelector(".gridbtn").classList.toggle("lit",on)};document.querySelector(".gridbtn").addEventListener("click",()=>show(false));document.querySelector(".home-btn").addEventListener("click",()=>show(false));
$('.app').forEach(a=>a.addEventListener('click',()=>{
  opened.querySelector('b').textContent=a.dataset.name+'.';
  opened.querySelector('span').textContent=a.dataset.cap.replace('&amp;','&');
  const i=opened.querySelector('img');const ph=matchMedia("(max-width:600px)").matches;opened.classList.toggle("ph",ph);opened.scrollTop=0;cur=a.dataset.shot;i.src=`assets/img/${ph?"m/":""}${a.dataset.shot}.webp?v=2`;i.alt=a.dataset.name+' screen';
  show(true);back.focus({preventScroll:true});
}));
back.addEventListener('click',()=>show(false));

// highlights arrows
const rail=document.querySelector('.rail');
$('[data-rail]').forEach(b=>b.addEventListener('click',()=>rail.scrollBy({left:b.dataset.rail*(rail.querySelector('article').offsetWidth+20),behavior:calm?'auto':'smooth'})));

// statement: split into words so they can light up
const say=document.querySelector('[data-words]');
say.innerHTML=say.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');
const words=[...say.children];

// scroll-driven effects
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{className:'progress'}));
const hero=document.querySelector('.reveal-device'),steps=$('.steps li'),screens=$('.screens img'),meter=document.querySelector('.meter b');
const phones=$('.phone'),navLinks=$('#links a');
const clamp=v=>Math.min(1,Math.max(0,v));
let tick=false;
const onScroll=()=>{
  tick=false;
  const h=innerHeight,max=document.documentElement.scrollHeight-h;
  bar.style.transform=`scaleX(${max?scrollY/max:0})`;
  if(!calm){
    const k=clamp((h-hero.getBoundingClientRect().top)/(h*.85));
    hero.firstElementChild.style.setProperty('--tilt',`${14*(1-k)}deg`);
    hero.firstElementChild.style.setProperty('--zoom',.88+.12*k);
    const r=say.getBoundingClientRect(),p=clamp((h*.85-r.top)/(r.height+h*.3));
    words.forEach((w,i)=>w.classList.toggle('lit',i<p*words.length));
    const row=document.querySelector('.phones').getBoundingClientRect(),q=clamp((h-row.top)/h);
    phones.forEach((el,i)=>el.style.setProperty('--y',`${(1-q)*(i===1?30:90)}px`));
  }
  let on=0;steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<h/2)on=i});
  steps.forEach((s,i)=>s.classList.toggle('on',i===on));
  screens.forEach((s,i)=>s.classList.toggle('on',i===on));
  meter.style.width=`${(on+1)/steps.length*100}%`;
  navLinks.forEach(a=>{const r=document.querySelector(a.getAttribute('href')).getBoundingClientRect();a.classList.toggle('active',r.top<h/2&&r.bottom>h/2)});
};
const queue=()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}};
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);onScroll();

if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
  $('.sec h2,.sec .sub,.device,.bento article,.dir article,.four div,#gst .slab').forEach(el=>{el.classList.add('rv');io.observe(el)});
}

// home screen clock, greeting and app search, as in the product
const clock=document.querySelector('.clock'),date=document.querySelector('.date'),greet=document.querySelector('.greet');
const now=()=>{
  const d=new Date(),h=d.getHours();
  clock.textContent=`${h%12||12}:${String(d.getMinutes()).padStart(2,'0')}`;
  date.textContent=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  greet.textContent=`Good ${h<12?'morning':h<17?'afternoon':'evening'}, demo`;
};
now();setInterval(now,15000);
document.querySelector('.find input').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();
  $('.app').forEach(a=>a.hidden=!(a.dataset.name+' '+a.dataset.cap).toLowerCase().includes(q));
});

// jump to the section, then fade it in
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;
  const t=document.querySelector(a.hash);
  if(t&&a.hash!=='#top'&&!matchMedia('(prefers-reduced-motion:reduce)').matches)t.animate([{opacity:0},{opacity:1}],{duration:450,easing:'ease-out'});
});
