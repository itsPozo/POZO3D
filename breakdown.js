'use strict';
(() => {
 const root=document.querySelector('#breakdown-main');
 const id=new URLSearchParams(location.search).get('id');
 const project=(window.PORTFOLIO||[]).find(p=>p.id===id);
 const meta=Object.hasOwn(window.POZO_BREAKDOWN_INDEX||{},id)?window.POZO_BREAKDOWN_INDEX[id]:null;
 const dialog=document.querySelector('#breakdown-lightbox');
 const lightbox=document.querySelector('#breakdown-lightbox-content');
 let generation=0, observer=null, controller=null;
 const objectURLs=new Set();
 // GitHub web uploads preserved each extracted batch directory. Resolve the verified paths first.
 const privateMediaPaths=Object.freeze({
  "breakdown-media/private/L4eVkA/01.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/L4eVkA/01.bin",
  "breakdown-media/private/L4eVkA/02.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/L4eVkA/02.bin",
  "breakdown-media/private/L4eVkA/03.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/L4eVkA/03.bin",
  "breakdown-media/private/L4eVkA/04.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/L4eVkA/04.bin",
  "breakdown-media/private/L4eVkA/05.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/L4eVkA/05.bin",
  "breakdown-media/private/mODmEY/01.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/mODmEY/01.bin",
  "breakdown-media/private/mODmEY/02.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/mODmEY/02.bin",
  "breakdown-media/private/mODmEY/03.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/mODmEY/03.bin",
  "breakdown-media/private/ob4xN4/01.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/ob4xN4/01.bin",
  "breakdown-media/private/ob4xN4/02.bin": "POZO3D_V13_Private_Batch_01/breakdown-media/private/ob4xN4/02.bin",
  "breakdown-media/private/ob4xN4/03.bin": "POZO3D_V13_Private_Batch_02/breakdown-media/private/ob4xN4/03.bin",
  "breakdown-media/private/ob4xN4/04.bin": "POZO3D_V13_Private_Batch_02/breakdown-media/private/ob4xN4/04.bin",
  "breakdown-media/private/ob4xN4/05.bin": "POZO3D_V13_Private_Batch_02/breakdown-media/private/ob4xN4/05.bin",
  "breakdown-media/private/ob4xN4/06.bin": "POZO3D_V13_Private_Batch_02/breakdown-media/private/ob4xN4/06.bin",
  "breakdown-media/private/ob4xN4/07.bin": "POZO3D_V13_Private_Batch_03/breakdown-media/private/ob4xN4/07.bin",
  "breakdown-media/private/ob4xN4/08.bin": "POZO3D_V13_Private_Batch_03/breakdown-media/private/ob4xN4/08.bin",
  "breakdown-media/private/ob4xN4/09.bin": "POZO3D_V13_Private_Batch_03/breakdown-media/private/ob4xN4/09.bin",
  "breakdown-media/private/ob4xN4/10.bin": "POZO3D_V13_Private_Batch_03/breakdown-media/private/ob4xN4/10.bin",
  "breakdown-media/private/ob4xN4/11.bin": "POZO3D_V13_Private_Batch_04/breakdown-media/private/ob4xN4/11.bin",
  "breakdown-media/private/ob4xN4/12.bin": "POZO3D_V13_Private_Batch_04/breakdown-media/private/ob4xN4/12.bin",
  "breakdown-media/private/ob4xN4/13.bin": "POZO3D_V13_Private_Batch_05/breakdown-media/private/ob4xN4/13.bin",
  "breakdown-media/private/ob4xN4/14.bin": "POZO3D_V13_Private_Batch_05/breakdown-media/private/ob4xN4/14.bin",
  "breakdown-media/private/ob4xN4/15.bin": "POZO3D_V13_Private_Batch_06/breakdown-media/private/ob4xN4/15.bin",
  "breakdown-media/private/ob4xN4/16.bin": "POZO3D_V13_Private_Batch_06/breakdown-media/private/ob4xN4/16.bin",
  "breakdown-media/private/ob4xN4/17.bin": "POZO3D_V13_Private_Batch_06/breakdown-media/private/ob4xN4/17.bin",
  "breakdown-media/private/ob4xN4/18.bin": "POZO3D_V13_Private_Batch_07/breakdown-media/private/ob4xN4/18.bin",
  "breakdown-media/private/ob4xN4/19.bin": "POZO3D_V13_Private_Batch_07/breakdown-media/private/ob4xN4/19.bin"
});
 async function fetchPrivateMedia(file,signal){
  const mapped=Object.hasOwn(privateMediaPaths,file)?privateMediaPaths[file]:null;
  const options={signal,cache:"no-store",credentials:"same-origin"};
  if(mapped){const response=await fetch(mapped,options);if(response.ok)return response;}
  return fetch(file,options);
 }
 function clearMedia(){
  generation++; if(observer){observer.disconnect();observer=null;}
  if(controller){controller.abort();controller=null;}
  if(dialog.open)dialog.close();lightbox.replaceChildren();
  for(const u of objectURLs)URL.revokeObjectURL(u);objectURLs.clear();
 }
 const make=(tag,text='',cls='')=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
 const link=(label,url,cls='outline')=>{const a=make('a',label,cls);a.href=url;return a;};
 function safeURL(url,kind){
  if(typeof url!=='string')return null;
  if(kind==='image'&&/^breakdown-media\/public\/[A-Za-z0-9]+\/\d{2}\.(png|jpg)$/.test(url))return url;
  if(kind==='link'){try{const u=new URL(url);if(u.protocol==='https:'&&['www.youtube.com','youtube.com','youtu.be'].includes(u.hostname))return u.href;}catch{}return null;}
  if(kind==='image'&&/^data:image\/(png|jpeg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/.test(url))return url;
  try{const u=new URL(url);if(u.protocol!=='https:')return null;
   if(kind==='image'&&['cdna.artstation.com','cdnb.artstation.com'].includes(u.hostname))return u.href;
   if(kind==='video'&&['www.youtube-nocookie.com','www.youtube.com','player.vimeo.com','sketchfab.com'].includes(u.hostname))return u.href;
   if(kind==='source'&&u.hostname==='pozo3d.artstation.com')return u.href;
  }catch{}return null;
 }
 dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>lightbox.replaceChildren());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 if(!project||!meta){root.append(make('h1','Breakdown not found.','breakdown-title'),link('View all work','professional.html'));return;}
 document.querySelector('#back-project').href='project.html?id='+encodeURIComponent(id);
 document.title=project.title+' — Breakdown | John Pozo';
 // Public metadata never contains the private page description, original asset URLs, or password.
 function heading(title){const h=make('div','','breakdown-heading');h.append(make('p','JOHN POZO / PROJECT BREAKDOWN','eyebrow'),make('h1',title,'breakdown-title'));return h;}
 function render(payload,locked,key=null){
  if(!payload||!Array.isArray(payload.items)){root.replaceChildren(heading(project.title),make('p','This breakdown is temporarily unavailable.','breakdown-status'),link('Return to project','project.html?id='+encodeURIComponent(id)));return;}
  clearMedia();const current=generation;controller=new AbortController();const signal=controller.signal;
  const queue=[];let active=0;
  const runQueue=()=>{while(active<3&&queue.length&&current===generation){const task=queue.shift();active++;task().finally(()=>{active--;runQueue()})}};
  const enqueue=task=>{queue.push(task);runQueue()};
  if('IntersectionObserver' in window)observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){observer?.unobserve(entry.target);entry.target._loadBreakdown?.()}}},{rootMargin:'1000px'});
  root.classList.remove('is-locked');root.replaceChildren(heading(payload.title||project.title));
  const controls=make('div','','breakdown-actions');controls.append(link('← Return to project','project.html?id='+encodeURIComponent(id)));
  if(locked){const lock=make('button','Lock breakdown','outline');lock.type='button';lock.addEventListener('click',()=>{if(dialog.open)dialog.close();lightbox.replaceChildren();showLock();});controls.append(lock)}
  root.append(controls);
  if(payload.description)root.append(make('p',payload.description,'breakdown-copy'));
  const gallery=make('div','','breakdown-gallery');let imageIndex=0,videoIndex=0;
  for(const item of payload.items||[]){
   if(item.type==='text'){gallery.append(make('p',item.text,'breakdown-copy'));continue;}
   if(item.type==='link'){const url=safeURL(item.url,'link');if(url){const a=link(item.text||'Watch keynote ↗',url,'outline');a.target='_blank';a.rel='noopener noreferrer';gallery.append(a)}continue;}
   if(item.type==='encrypted-image'&&locked&&key){
    const label=item.label||'Breakdown still '+(++imageIndex);
    const fig=make('figure','','breakdown-figure');
    const button=make('button','','gallery-zoom');button.type='button';button.disabled=true;button.setAttribute('aria-label','View '+label);
    const img=new Image();img.alt=label;img.decoding='async';
    if(Number.isInteger(item.width)&&Number.isInteger(item.height)&&item.width>0&&item.height>0){img.width=item.width;img.height=item.height;fig.style.aspectRatio=item.width+'/'+item.height;}
    const status=make('p','Loading protected image…','breakdown-status protected-media-status');status.setAttribute('role','status');
    fig.classList.add('protected-media');fig.append(status,button);gallery.append(fig);
    const load=()=>enqueue(async()=>{
     if(current!==generation)return;
     try{
      if(typeof item.file!=='string'||!new RegExp('^breakdown-media/private/'+id+'/[0-9]{2}\\.bin$').test(item.file)||!['image/png','image/jpeg'].includes(item.mime))throw Error('Invalid image');
      const response=await fetchPrivateMedia(item.file,signal);
      if(!response.ok)throw Error('Media unavailable');
      const encrypted=await response.arrayBuffer();
      const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(item.iv)},key,encrypted);
      if(current!==generation)return;
      const url=URL.createObjectURL(new Blob([clear],{type:item.mime}));objectURLs.add(url);
      img.src=url;await img.decode();
      if(current!==generation)return;
      status.remove();button.append(img);button.disabled=false;fig.classList.remove('protected-media');fig.style.aspectRatio='';
      button.addEventListener('click',()=>{if(current!==generation)return;const full=new Image();full.src=url;full.alt=label;full.className='lightbox-image';lightbox.replaceChildren(full);dialog.showModal()});
     }catch(err){if(current!==generation||signal.aborted)return;status.textContent='Image could not load. ';const retry=make('button','Retry','outline');retry.type='button';retry.onclick=()=>{status.textContent='Loading protected image…';load()};status.append(retry)}
    });
    fig._loadBreakdown=load;
    if(observer)observer.observe(fig);else load();
    continue;
   }
   const url=safeURL(item.url,item.type);if(!url)continue;
   if(item.type==='image'){
    const label=item.label||'Breakdown still '+(++imageIndex);const fig=make('figure','','breakdown-figure');const button=make('button','','gallery-zoom');button.type='button';button.setAttribute('aria-label','View '+label);
    const img=new Image();img.loading='lazy';img.decoding='async';img.alt=label;if(item.width&&item.height){img.width=item.width;img.height=item.height;}img.src=url;button.append(img);fig.append(button);gallery.append(fig);
    img.addEventListener('error',()=>{button.remove();fig.append(make('p','This image could not load. Use the original breakdown link below.','breakdown-status'))},{once:true});
    button.addEventListener('click',()=>{const full=new Image();full.src=url;full.alt=label;full.className='lightbox-image';lightbox.replaceChildren(full);dialog.showModal()});
   }
   if(item.type==='video'){
    const fig=make('figure','','breakdown-figure');const f=make('iframe','','player');f.title=item.label||'Breakdown video '+(++videoIndex);f.src=url;f.loading='lazy';f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';fig.append(f);gallery.append(fig);
   }
  }
  root.append(gallery);
  if(payload.missing>0){const note=make('aside','','breakdown-note');note.append(make('strong','Additional breakdown images'),make('p','The original breakdown contains '+payload.missing+' more images. They are not yet included in this website; you can view them on the original protected page.'));root.append(note);}
  const source=safeURL(payload.source,'source');if(source){const a=link('View original breakdown on ArtStation ↗',source);a.target='_blank';a.rel='noopener noreferrer';root.append(a)}
 }
 const bytes=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0));
 // WebCrypto must run in a secure context. Keep the project ID on the secure URL.
 const securePage=()=>{const u=new URL(location.href);if(!['pozo3d.com','www.pozo3d.com','itspozo.github.io'].includes(u.hostname))return 'https://pozo3d.com/breakdown.html?id='+encodeURIComponent(id);u.protocol='https:';return u.href;};
 const liveHttp=location.protocol==='http:'&&['pozo3d.com','www.pozo3d.com','itspozo.github.io'].includes(location.hostname);
 // Resolve HTTP navigation before exposing a password field, without a redirect loop on HTTPS.
 if(meta.locked&&liveHttp){location.replace(securePage());return;}
 async function openPayload(password){
   const encrypted=window.POZO_PRIVATE_BREAKDOWNS[id];
   if(!encrypted||encrypted.v!==1)throw Error('Invalid payload');
   const keyMaterial=await crypto.subtle.importKey('raw',password,'PBKDF2',false,['deriveKey']);
   password.fill(0);
   const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(encrypted.salt),iterations:encrypted.iterations,hash:'SHA-256'},keyMaterial,{name:'AES-GCM',length:256},false,['decrypt']);
   const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(encrypted.iv)},key,bytes(encrypted.ciphertext));
   const data=JSON.parse(new TextDecoder().decode(decoded));
   if(!data||!Array.isArray(data.items))throw Error('Invalid payload');
   return {data,key};
 }

 function showLock(){
  clearMedia();
  root.classList.add('is-locked');root.replaceChildren(heading(project.title));const panel=make('section','','breakdown-lock');
  const icon=make('div','','lock-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 32 32" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="14" width="20" height="15" rx="3"/><path d="M10 14V9a6 6 0 0 1 12 0v5M16 20v4"/></svg>';
  panel.append(icon,make('h2','Protected breakdown','lock-title'),make('p','Enter the project password to view the production breakdown.','lock-copy'));
  const form=make('form','','lock-form');const label=make('label','Password');label.htmlFor='breakdown-password';const input=make('input');input.id='breakdown-password';input.type='password';input.required=true;input.autocomplete='off';input.spellcheck=false;
  const submit=make('button','Unlock project →','lock-submit');submit.type='submit';const status=make('p','','lock-status');status.setAttribute('role','status');form.append(label,input,submit,status);panel.append(form,link('← Return to project','project.html?id='+encodeURIComponent(id),'lock-back'));root.append(panel);
  if(!window.isSecureContext||!window.crypto?.subtle){
    // For insecure/embedded previews, don't let visitors type a password at all.
    const secure=link('Open secure breakdown ↗',securePage(),'outline lock-submit secure-breakdown-link');secure.target='_blank';secure.rel='noopener noreferrer';
    form.replaceChildren(secure,make('p','Open the HTTPS page in a browser tab before entering the password.','lock-status'));form.addEventListener('submit',e=>e.preventDefault());return;
  }
  let busy=false;
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(busy)return;busy=true;submit.disabled=true;input.disabled=true;submit.textContent='Unlocking…';status.textContent='';
    const password=new TextEncoder().encode(input.value);input.value='';let timer;
    try{
      const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('unlock-timeout')),30000)});
      const {data,key}=await Promise.race([openPayload(password),timeout]);render(data,true,key);
    }catch(err){
      status.textContent=err?.message==='unlock-timeout'?'Unlock took too long. Please try again.':'Incorrect password or unavailable breakdown. Please try again.';
      submit.disabled=false;input.disabled=false;submit.textContent='Unlock project →';input.focus();
    }finally{clearTimeout(timer);password.fill(0);busy=false}
  });
 }
 if(meta.locked)showLock();else render(window.POZO_PUBLIC_BREAKDOWNS?.[id],false);
})();
