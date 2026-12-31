'use strict';
(() => {
 const header=document.querySelector('header.site-header'),nav=header?.querySelector('nav');
 if(!header||!nav)return;
 const home=document.body.classList.contains('home-page');
 const links=Array.from(nav.querySelectorAll('a'));
 const button=document.createElement('button');
 button.className='nav-toggle';button.type='button';button.setAttribute('aria-label','Open menu');
 button.setAttribute('aria-expanded','false');nav.id='site-navigation';button.setAttribute('aria-controls',nav.id);
 button.append(document.createElement('span'),document.createElement('span'),document.createElement('span'));
 header.insertBefore(button,nav);header.classList.add('nav-enhanced');
 const setOpen=open=>{
   header.classList.toggle('menu-open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close menu':'Open menu');
 };
 button.addEventListener('click',()=>setOpen(!header.classList.contains('menu-open')));
 links.forEach(a=>a.addEventListener('click',()=>setOpen(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('menu-open')){setOpen(false);button.focus();}});
 document.addEventListener('click',e=>{if(header.classList.contains('menu-open')&&!header.contains(e.target))setOpen(false);});
 const media=matchMedia('(max-width:650px)');
 const onResize=()=>{if(!media.matches)setOpen(false);};
 if(media.addEventListener)media.addEventListener('change',onResize);else if(media.addListener)media.addListener(onResize);
 const selectActive=link=>{links.forEach(a=>{a.classList.toggle('nav-active',a===link);if(a===link)a.setAttribute('aria-current',home?'location':'page');else a.removeAttribute('aria-current');});};
 if(!home){
   const path=location.pathname.split('/').pop();
   const back=header.querySelector('.back-link');
   const target=path==='project.html'?(back?.getAttribute('href')||'professional.html'):path==='breakdown.html'?'professional.html':path;
   selectActive(links.find(a=>a.getAttribute('href')===target));
 }
 const sections=home?['reel','work','personal','about','contact'].map(id=>({id,el:document.getElementById(id)})).filter(x=>x.el):[];
 let pending=false;
 const update=()=>{
   pending=false;header.classList.toggle('nav-scrolled',window.scrollY>(home?0:28));
   if(home){
     const threshold=header.getBoundingClientRect().height+Math.min(120,window.innerHeight*.16);
     let current=sections[0]?.id;
     for(const section of sections)if(section.el.getBoundingClientRect().top<=threshold)current=section.id;
     if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-12)current='contact';
     const href={reel:'#reel',work:'professional.html',personal:'personal.html',about:'about.html',contact:'#contact'}[current];
     selectActive(links.find(a=>a.getAttribute('href')===href));
   }
 };
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
})();
