const base='https://pozo3d.artstation.com/projects/';
const projects=[
['Googlebook Is Here','Framestore NYC','Advertising','QxWeqr','vcyj3CdEGnI','Look development and texturing for laptop and phone assets.',false],
['Prime | Santa Schwarzenegger','JAMM','Advertising','BavPq9','D58Zx0y9vfc','Look development, modeling and asset cleanup.',false],
['Target — It’s in the Bag','JAMM','Advertising','EYzZmq','v8eMVjmzGQo','Modeling, look development and texturing.',false],
['Shōgun — A Time of War','The Mill LA','Film','aon4rJ','Mx6NRVGs_v4','Environment layout, rock placement and look development, tree and foliage variations.',true],
['Destiny 2 — The Final Shape','The Mill LA','Games','XgY5Nl','Ehl6aWUiA4Y','Previs, layout, modeling, texturing and look development; coordinated artists on the wall sequence.',false],
['VALORANT — United Together','The Mill LA','Games','o09yaL','IwedWcMbIH4','Previs, layout and character look development.',false],
['Cabinet of Curiosities','The Mill LA','Film','Ze8x20','','Model cleanup, UVs, texturing and look development.',false],
['Destiny 2 — Lightfall','The Mill LA','Games','mzokLv','lfoeZLp5A7k','Character gadget modeling and cleanup, UVs, environment modeling and layout.',true],
['Pinterest — Find Your Aesthetic','Noise','Advertising','5v65Dz','JPpoT95GR3s','Hero asset modeling, cleanup, texturing and look development.',false],
['Coca-Cola Spiced','Noise','Advertising','VJxKON','CmkQ-TSqDsE','Vehicle modeling, balloon dress layout and character mouth setup.',false],
['Apple 2026 Accessories','XYZ','Advertising','mODmEY','','',false],
['Look What You Can Zillow Now','The Mill LA','Advertising','V8BbAR','_7Dce8Ag84Y','Digital double and sweater look development.',false]
];

const extra=[["Museum of Science Fiction Assets", " ", "Immersive"], ["Apple Event 2024", "Apple", "Advertising"], ["Llamacita | Amazon", "The Mill LA", "Advertising"], ["Driving While Black", "The Mill LA", "Film"], ["Destiny 2 \u2014 The Final Shape (Teaser)", "The Mill LA", "Games"], ["American Horror Stories \u2014 Die-O-Rama", "The Mill LA", "Film"], ["Amazon\u2019s new Devices 2022", "The Mill LA", "Advertising"], ["AT&T Fiber Commercial", "The Mill LA", "Advertising"], ["Buck", "Buck", "Advertising"], ["Marshmello X Old Spice Promo (Shockwave)", "Carbon", "Advertising"], ["Ralph and the Candy Button", "The Mill LA", "Advertising"], ["TRI Produce Stand Assets", "Synthesis AI", "Assets"], ["Walmart Essence Festival", "The Mill LA", "Advertising"], ["Moen", "Clutch Studios", "Advertising"], ["Tony the Tiger", "The Mill LA", "Advertising"], ["Apple Holiday Launch 2018", "Apple", "Advertising"], ["Handel Assets", "Synthesis AI", "Assets"], ["Headwear Assets", "Synthesis AI", "Assets"], ["WHOLLY\u00ae GUACAMOLE", "The Mill LA", "Advertising"], ["The Coors Light", "The Mill LA", "Advertising"], ["TIM (The Invisible Me)", "The Mill LA", "Film"], ["AstraZeneca Neri- Labeler Machine", "RockPaperReality", "Immersive"], ["Harley Davidson", "Clutch Studios", "Advertising"], ["Wonder Wellness CO", "Clutch Studios", "Advertising"], ["Apple Launch 2017", "Apple", "Advertising"], ["Stageverse \u2014 Land Sale Trailer", "Stageverse", "Immersive"], ["Apple Launch 2018", "Apple", "Advertising"]];
const personalNames=["Sumo Wrestler Toy", "M14 Rifle", "Beretta M9", "B1-series battle droid", "Aliens Power Loader", "AK-47", "Can Project", "Gameboy Advance SP", "Cherries", "Cowin E7 headphones", "Fidget Cube", "Avocados on the floor", "Nintendo GameCube", "MiniMag Lite", "Kodak Brownie Target Six 20", "N64 Still Life", "Wacom Intuos Pro", "Dumbbells", "XPS Laptop", "Retro Portable Tv", "Zenith Chromacolor II", "Portable Speaker", "Mini Arcade", "Ontario USMC Combat Fighting Knife", "Samsung Remote", "Water Mill Diorama", "Lighthouse Diorama", "Castle Diorama", "Camping", "Punk Helmet", "Hatchet Remastered", "Spiraling Out", "Pipes", "Warped Dreams", "Snow", "Ice_Texture", "Lava_Texture", "Arnie the FuelBot", "Roby Robot in Snow", "Movie Experience", "Roby Robot", "Winter Nights", "Late Nights", "Summer Days", "Old Stone Path", "Grass_Mud", "Alien Terrain", "Grass_Texture", "Brick_Texture", "Well_Ground", "Bathroom_Titles", "CobbleStone_Mossy", "Type-96 WAPC", "Monster Mustang", "1970 Chevelle SS", "R1 Yamaha", "Mad Max Inspired Car", "Bullet", "Telescope", "Product Placement", "Simpsons/Futurama Tribute", "Custom Bike"];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const personalIds={'Sumo Wrestler Toy':'Ov9VQK','B1-series battle droid':'WXPKAv','Aliens Power Loader':'YBmxNq','Gameboy Advance SP':'18yVGK'};
const professional=projects.concat(extra.map(([t,s,c])=>[t,s.trim(),c,'','','',false]));
const personal=personalNames.map(t=>[t,'Personal work','Personal',personalIds[t]||'','','',false]);
// Local professional project: approved production footage and user-supplied assets.
const hondaId='honda-happy-honda-days';
const hondaProject={
 id:hondaId,title:'Honda | Happy Honda Days',kind:'professional',studio:'JAMM',
 category:'Advertising',description:'I was responsible for look development, layout, previs, texturing, and modeling.',
 assets:[],breakdowns:[],private:false
};
const imported=[...(window.PORTFOLIO||[]).filter(p=>p.id!==hondaId),hondaProject];
const oldProfessional=[...professional];
professional.length=0; personal.length=0;
for(const d of imported){const isPersonal=d.kind==='personal';const old=oldProfessional.find(p=>p[3]===d.id)||oldProfessional.find(p=>slug(p[0])===slug(d.title));const p=[d.title,isPersonal?'Personal work':(old?.[1]||d.studio||''),isPersonal?'Personal':(old?.[2]||d.category||'Other'),d.id,old?.[4]||'',d.description||old?.[5]||'',false];p.media=d.assets;p.private=d.private;p.breakdowns=d.breakdowns;(isPersonal?personal:professional).push(p);}
// V14 — studio filter aliases are derived from existing portfolio credits and résumé entries.
const studioCredits={
  '58GyOJ':'The Mill Chicago','k4d6Z0':'The Mill Chicago','4bxro8':'The Mill Chicago',
  'e0XwmG':'The Mill Chicago','PmVvGB':'The Mill Chicago','baxePn':'The Mill Chicago',
  'WXoO8J':'Museum of Science Fiction','ob4xN4':'BUCK','oAvaZw':'Rock Paper Reality',
  '6ao42O':'Hogarth Worldwide / Apple','oLG1m':'Hogarth Worldwide / Apple','lVbW5e':'Hogarth Worldwide / Apple',
  'L4eVkA':'Magnit / Apple'
};
for(const p of professional){if(studioCredits[p[3]])p[1]=studioCredits[p[3]];}
const preferredIds=[hondaId,'XgY5Nl','Ze8x20','BavPq9','EYzZmq','QxWeqr','L4eVkA','aon4rJ'];
const featuredRank=new Map(preferredIds.map((id,i)=>[id,i]));
professional.sort((a,b)=>(featuredRank.get(a[3])??preferredIds.length)-(featuredRank.get(b[3])??preferredIds.length));
const protectedIds=new Set(['L4eVkA','mODmEY','ob4xN4']);
function studioTags(p){
 const s=p[1]||'';
 const tags=new Set(s.split(' / ').map(t=>t.trim()).filter(Boolean));
 if(s.startsWith('The Mill'))tags.add('The Mill');
 if(s.startsWith('Framestore'))tags.add('Framestore');
 // Apple is a client on the XYZ and BUCK projects, as established in the project descriptions.
 if(['mODmEY','ob4xN4'].includes(p[3]))tags.add('Apple');
 return [...tags];
}
function lockMark(){const icon=document.createElement('span');icon.className='project-lock';icon.setAttribute('role','img');icon.setAttribute('aria-label','Password-protected breakdown');icon.title='Password-protected breakdown';return icon;}
const featured=["XgY5Nl","Ze8x20","BavPq9","EYzZmq","QxWeqr","L4eVkA","aon4rJ"].map(id=>professional.find(p=>p[3]===id)).filter(Boolean);
const dialog=document.querySelector('#detail'), content=document.querySelector('#detail-content');
const album=p=>`https://pozo3d.artstation.com/albums/${p[2]==='Personal'?'10619601':'12967163'}`;
const link=p=>p[3]?base+p[3]:album(p);
// Only original portfolio images and sourced promotional photography are shown.
const promos={
 Ze8x20:{
   image:'https://occ-0-8407-2218.1.nflxso.net/dnm/api/v6/9pS1daC2n6UGc3dUogvWIPMR_OU/AAAABU2t6s_5OoptrpQmqaJDag0w3ybneXNBae4XrPk2-YPTAA4C7Kga10nmHzOCZlYEvuglwC6S1FfT5RATSwJOrFyxl2aqEeeZmtuNZSCkC9s5sdCd2wNwQ0LDP0__nUw.jpg?r=c46',
   fallback:'https://hips.hearstapps.com/hmg-prod/images/el-gabinete-de-curiosidades-de-guillermo-del-toro-serie-netflix-66f153c4c4593.jpg',
   page:'https://www.netflix.com/tr/title/80209229',
   label:'Promotional still · Netflix'
 }
};
const extrasById={
 EYzZmq:[
   ['https://www.youtube-nocookie.com/embed/v8eMVjmzGQo','It’s in the Bag'],
   ['https://www.youtube-nocookie.com/embed/FJ23KZ_k2Zs','It’s in the Bag: Unique']
 ],
 L4eVkA:[['https://www.youtube-nocookie.com/embed/uarNiSl_uh4?start=1786','Apple Event 2024']]
};
function sources(a,full=false){
 const url=a.image;
 if(!url)return [];
 const original=url.replace(/\/(large|medium|4k)\//,'/original/');
 const high=url.replace(/\/(large|medium|original)\//,'/4k/');
 return [...new Set((full?[original,high,url,a.fallback]:[url,a.fallback,original,high]).filter(Boolean))];
}
function loadImage(img,urls,fail=()=>{},defer=false){
 const candidates=[...new Set(urls.filter(Boolean))];let i=0;
 function next(){if(i>=candidates.length){img.onerror=null;img.onload=null;fail();return}img.src=candidates[i++]}
 img.onerror=next;img.onload=()=>{if(img.naturalWidth<320&&!img.src.includes('/images/project-covers/')){next();return}img.classList.add('ready');img.closest('.project')?.classList.remove('no-media')};
 if(defer&&'IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();next()}},{rootMargin:'350px'});io.observe(img)}else next();
}
function imageFor(p,img,full=false,defer=false){
 const promo=promos[p[3]],local=p[3]===hondaId?'images/project-covers/honda-happy-honda-days.jpg':window.POZO_MEDIA?.[p[3]]?.hero,cover=window.POZO_COVERS?.[p[3]];
 const urls=[local,cover,window.POZO_COVER_FALLBACKS?.[p[3]],...(promo?[promo.image,promo.fallback]:[]),...(p.media||[]).filter(a=>a.image).flatMap(a=>sources(a,full))];
 if(p[4])urls.push(...['maxresdefault','sddefault','hqdefault'].map(q=>'https://i.ytimg.com/vi/'+p[4]+'/'+q+'.jpg'));
 loadImage(img,urls,()=>img.remove(),defer)
}
function card(p,wide=false){
 const a=document.createElement('a');a.className='project no-media'+(wide?' featured':'');a.href='project.html?id='+encodeURIComponent(key(p));const thumb=document.createElement('div');thumb.className='thumb';const fallback=document.createElement('div');fallback.className='fallback';fallback.textContent='View project ↗';thumb.append(fallback);const img=new Image();img.alt='';img.decoding='async';thumb.append(img);a.append(thumb);const meta=document.createElement('div');meta.className='meta';const title=document.createElement('strong');title.textContent=p[0];if(protectedIds.has(p[3]))title.append(lockMark());const studio=document.createElement('small');studio.textContent=p[2]==='Personal'?'':p[1];meta.append(title);if(studio.textContent)meta.append(studio);a.append(meta);return [a,()=>imageFor(p,img,false,true)];
}
const breakdowns={EYzZmq:'https://pozo3d.artstation.com/pages/target-tv-spot-its-in-the-bag',QxWeqr:'https://pozo3d.artstation.com/pages/googlebook-is-here',VJxKON:'https://pozo3d.artstation.com/pages/all-new-coca-cola-spiced--nah-its','5v65Dz':'https://pozo3d.artstation.com/pages/find-your-aesthetic--pinterest--its-possible',XgY5Nl:'https://pozo3d.artstation.com/pages/destiny-2-the-final-shape--reveal-trailer-breakdown'};
const key=p=>p[3]||slug(p[0]);
function openProject(p){location.href='project.html?id='+encodeURIComponent(key(p))}
function appendLinkedText(node,value){for(const part of String(value).split(/(https?:\/\/[^\s]+)/g)){if(/^https?:\/\//.test(part)){const a=document.createElement('a');a.href=part;a.textContent='View source ↗';a.target='_blank';a.rel='noopener';node.append(a)}else node.append(document.createTextNode(part))}}
function projectPage(){
 const all=[...professional,...personal],p=all.find(x=>key(x)===new URLSearchParams(location.search).get('id')),root=document.querySelector('#project-page');if(!p){root.textContent='Project not found.';return}
 document.title=p[0]+' — John Pozo';const el=(tag,txt,cls)=>{const n=document.createElement(tag);n.textContent=txt||'';if(cls)n.className=cls;return n};const personalWork=p[2]==='Personal';
 const back=el('a','← ALL WORK','back-link');back.href=personalWork?'personal.html':'professional.html';document.querySelector('header').prepend(back);
 const hero=el('div','','project-hero');const img=new Image();img.alt=p[0];hero.append(img);img.decoding='async';imageFor(p,img,true);const overlay=el('div','','hero-overlay');const years={[hondaId]:'2026',XgY5Nl:'2023',Ze8x20:'2022',L4eVkA:'2024',aon4rJ:'2024'};const year=years[p[3]]||'';overlay.append(el('p',[p[1],year].filter(Boolean).join(' / '),'eyebrow'),el('h1',p[3]==='aon4rJ'?'SHŌGUN.':p[0]));hero.append(overlay);if(promos[p[3]]){const attribution=el('a',promos[p[3]].label,'promo-credit');attribution.hidden=true;img.addEventListener('load',()=>{attribution.hidden=![promos[p[3]].image,promos[p[3]].fallback].includes(img.src)||img.naturalWidth<320;});attribution.href=promos[p[3]].page;attribution.target='_blank';attribution.rel='noopener';hero.append(attribution);}root.append(hero);
 const body=el('div','','project-body');root.append(body);
 const bd=window.POZO_BREAKDOWN_INDEX?.[p[3]];
 const breakdownHref=()=>{const path='breakdown.html?id='+encodeURIComponent(p[3]);if(bd?.locked&&location.protocol==='http:'&&['pozo3d.com','www.pozo3d.com','itspozo.github.io'].includes(location.hostname)){const url=new URL(path,location.href);url.protocol='https:';return url.href;}return path;};
 // Only Apple and BUCK's protected project overviews are cover-only. Public projects retain their galleries, video and credits.
 if(bd?.locked&&!personalWork){
   body.className='project-body project-body--locked';const actions=el('div','','project-breakdown-actions');const b=el('a','🔒 View breakdown →','outline breakdown-cta');b.href=breakdownHref();actions.append(b);body.append(actions);return;
 }
 if(!personalWork){const credits=el('div','','credits');for(const [label,value] of [['Studio',p[1]],['Production',p[2]==='Film'?'Film & Television':p[2]],['Role',p[3]==='L4eVkA'?'Lighting':''],['Release',year]]){if(!value)continue;const cell=el('div');cell.append(el('small',label),el('strong',value));credits.append(cell)}body.append(credits);}
 const heading=t=>{const h=el('h2',t);h.append(el('span','.'));return h};if(p[5]){body.append(heading('THE PROJECT'));const desc=el('p','','detail-text');appendLinkedText(desc,p[5]);body.append(desc);}
 if((bd||p[3]===hondaId)&&!personalWork){const actions=el('div','','project-breakdown-actions');const b=el('a',p[3]===hondaId?'View asset breakdown →':'View project breakdown →','outline breakdown-cta');b.href=p[3]===hondaId?'honda-breakdown.html':breakdownHref();actions.append(b);body.append(actions);}
 const modelEntries=(p.media||[]).filter(a=>a.video?.includes('sketchfab.com/models/'));
 const seenModels=new Set();
 const models=modelEntries.filter(a=>{if(seenModels.has(a.video))return false;seenModels.add(a.video);return true}).map((a,i)=>[a.video,a.caption||p[0]+(modelEntries.length>1?' — model '+(i+1):'')]);
 const otherMedia=(p.media||[]).filter(a=>a.video&&!a.video.includes('sketchfab.com/models/'));
 const videos=extrasById[p[3]]||[...new Set(otherMedia.map(a=>a.video))].map(url=>[url,p[0]]);
 if(p[4]&&!videos.length)videos.push(['https://www.youtube-nocookie.com/embed/'+p[4],p[0]]);
 function renderMedia(entries,isModel){
   if(!entries.length)return;
   const mediaSection=el('section','','films');
   body.append(heading(isModel?(entries.length>1?'INTERACTIVE 3D MODELS':'INTERACTIVE 3D MODEL'):'WATCH'),mediaSection);
   for(const [url,label] of entries){
     const block=el('div','','film-block');const f=el('iframe','','player');f.src=url;f.title=label;
     f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media; xr-spatial-tracking';f.allowFullscreen=true;f.loading='lazy';block.append(f);
     const videoLink=el('a',isModel?label+' — Open in Sketchfab ↗':label+' ↗','media-link');
     try{const u=new URL(url);
       videoLink.href=isModel?url.replace(/\/embed\/?(?:\?.*)?$/,''):u.hostname.includes('youtube')?'https://www.youtube.com/watch?v='+u.pathname.split('/').pop()+(u.searchParams.has('start')?'&t='+u.searchParams.get('start')+'s':''):url;
     }catch{videoLink.href=url}
     videoLink.target='_blank';videoLink.rel='noopener';block.append(videoLink);mediaSection.append(block);
   }
 }
 renderMedia(videos,false);renderMedia(models,true);
 if(p[3]===hondaId){
   const section=el('section','','films');
   section.setAttribute('aria-label','Honda gingerbread production clips');
   body.append(heading('WATCH'),section);
   for(const [i,label] of ['Gingerbread sequence 01','Gingerbread sequence 02'].entries()){
     const stem='media/honda-gingerbread/gingerbread-'+String(i+1).padStart(2,'0');
     const block=el('figure','','film-block');block.style.margin='0 0 32px';
     const video=el('video','','player');
     video.controls=true;video.playsInline=true;video.preload='none';video.muted=true;video.defaultMuted=true;
     video.poster=stem+'.jpg';video.src=stem+'.mp4';video.style.objectFit='contain';
     video.setAttribute('aria-label',label);
     video.addEventListener('play',()=>{for(const other of section.querySelectorAll('video'))if(other!==video)other.pause();});
     const cap=el('figcaption',label,'media-link');block.append(video,cap);section.append(block);
   }
 }
 // Original ArtStation-rendered turntables and poster images, bundled locally.
 const turntables=(p.media||[]).filter(a=>a.turntable&&a.poster);
 if(turntables.length){
   const section=el('section','','films');body.append(heading('ASSET TURNTABLES'),section);
   for(const a of turntables){
     const block=el('figure','','film-block');block.style.margin='0 0 32px';
     const player=el('video','','player');player.controls=true;player.preload='none';player.playsInline=true;player.muted=true;player.defaultMuted=true;player.poster=a.poster;player.src=a.turntable;player.setAttribute('aria-label',a.caption);
     player.style.width='100%';player.style.aspectRatio='16 / 9';player.style.objectFit='contain';
     const preview=el('img');preview.src=a.poster;preview.alt=a.caption;preview.loading='lazy';preview.decoding='async';preview.style.width='100%';preview.style.display='none';
     player.addEventListener('error',()=>{player.hidden=true;player.style.display='none';preview.style.display='block';});
     const cap=el('figcaption',a.caption);cap.style.margin='12px 0';
     const original=el('a','View original turntable on ArtStation ↗','media-link');original.href=base+p[3];original.target='_blank';original.rel='noopener noreferrer';
     block.append(player,preview,cap,original);section.append(block);
   }
 }

 const gallery=el('div','','project-gallery');const assets=(p.media||[]).filter(a=>a.image);const pending=[];
 if(assets.length){body.append(heading(personalWork?'PROJECT GALLERY':'PRODUCTION STILLS'),gallery);for(const [index,a] of assets.entries()){
   const fig=el('figure');const zoom=el('button','','gallery-zoom');zoom.type='button';zoom.setAttribute('aria-label','View still '+(index+1)+' at full size');
   const im=new Image();im.alt=(String(a.caption||'').replace(/https?:\/\/[^\s]+/g,'').trim()||p[0]+' — still '+(index+1));im.decoding='async';const local=window.POZO_MEDIA?.[p[3]]?.stills?.[index];
   // V18.3.1 — keep alt text and image order, but no visible still captions.
   zoom.append(im);fig.append(zoom);gallery.append(fig);
   pending.push(()=>loadImage(im,[local,...sources(a,true)],()=>{fig.remove();if(!gallery.querySelector('figure'))gallery.append(el('p','Images unavailable. View the original project below.','detail-text'))},true));
   zoom.onclick=()=>{content.replaceChildren();const full=new Image();full.alt=im.alt;full.className='lightbox-image';content.append(full);const view=el('a','Open source image ↗','outline');view.href=im.currentSrc||im.src;view.target='_blank';view.rel='noopener';content.append(view);for(const url of new Set(String(a.caption||'').match(/https?:\/\/[^\s]+/g)||[])){const ref=el('a','View reference ↗','outline');ref.href=url;ref.target='_blank';ref.rel='noopener noreferrer';content.append(ref)}loadImage(full,[local,...sources(a,true),im.currentSrc||im.src],()=>{full.remove()});dialog.showModal()};
 }pending.forEach(fn=>fn())}
 if(p[3]==='EYzZmq'){const spot=el('a','Watch the original spot on iSpot ↗','outline');spot.href='https://www.ispot.tv/ad/Swt_/target-its-in-the-bag-song-by-raye';spot.target='_blank';spot.rel='noopener';body.append(spot)}
 if(p[3]!==hondaId){const original=el('a',['WXoO8J','9NYbGW','oAvaZw'].includes(p[3])?'Watch original project on ArtStation ↗':'View original project ↗','outline');original.href=link(p);original.target='_blank';original.rel='noopener';body.append(original);if(!bd)for(const url of p.breakdowns||[]){const a=el('a',p.private?'🔒 View technical breakdown ↗':'View technical breakdown ↗','outline');a.href=url;a.target='_blank';a.rel='noopener';body.append(a)}}
}
function render(grid,list,home=false){const items=list.map((p,i)=>card(p,home&&[0,6].includes(i)));grid.replaceChildren(...items.map(x=>x[0]));items.forEach(x=>x[1]());if(!items.length)grid.append(Object.assign(document.createElement('p'),{textContent:'No matching projects.'}));if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});grid.querySelectorAll('.project').forEach(c=>{c.classList.add('reveal');observer.observe(c)})}}
const grid=document.querySelector('#projects'),kind=document.body.dataset.gallery;
if(document.querySelector('#project-page')){
 projectPage();
}else if(kind){
 const list=kind==='personal'?personal:professional;
 const filters=document.querySelector('#filters'),search=document.createElement('input');
 search.type='search';search.placeholder='Search projects';search.setAttribute('aria-label','Search projects');filters.append(search);
 let category='All',studio='All studios';
 const knownCategories=['Advertising','Film','Games','Immersive','Assets'];
 const categorySet=new Set(list.map(p=>p[2]));
 const categories=['All',...knownCategories.filter(cat=>categorySet.has(cat)),...[...categorySet].filter(cat=>cat!=='Personal'&&!knownCategories.includes(cat))];
 const categoryButtons=[];
 const studioButtons=Array.from(document.querySelectorAll('.studio-name[data-studio]'));
 const refresh=()=>{
   const term=search.value.trim().toLowerCase();
   render(grid,list.filter(p=>(category==='All'||p[2]===category)&&(studio==='All studios'||studioTags(p).includes(studio))&&(!term||[p[0],p[1],p[2],...studioTags(p)].join(' ').toLowerCase().includes(term)||String(p[5]||'').toLowerCase().includes(term))));
   categoryButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
   studioButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.studio===studio)));
 };
 const setStudio=value=>{studio=studio===value?'All studios':value;refresh();};
 search.oninput=refresh;
 for(const cat of categories){
   const b=document.createElement('button');b.type='button';b.dataset.category=cat;b.textContent=cat==='Film'?'Film & TV':cat;
   b.onclick=()=>{category=cat;refresh();};filters.append(b);categoryButtons.push(b);
 }
 if(kind==='professional'){
   const available=new Set(list.flatMap(studioTags));
   studioButtons.forEach(b=>{b.disabled=!available.has(b.dataset.studio);b.onclick=()=>setStudio(b.dataset.studio);});
 }
 refresh();
}else{
 // Existing homepage cards retain the original project order and media.
 document.querySelectorAll('.home-card[data-project-id]').forEach(card=>{
   const title=card.querySelector('.meta strong');
   if(protectedIds.has(card.dataset.projectId)&&title)title.append(lockMark());
 });
}
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>content.replaceChildren());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
if(!kind&&!document.querySelector('#project-page')){document.querySelector('#play').onclick=()=>{content.innerHTML='<details class="reel-archive"><summary><h2>Showreel 2026<span>.</span></h2></summary><ul class="reel-archive-list" aria-label="Previous showreels"><li><a href="https://vimeo.com/1035750753" target="_blank" rel="noopener noreferrer">Showreel 2024<span aria-hidden="true">↗</span></a></li><li><a href="https://vimeo.com/892764902" target="_blank" rel="noopener noreferrer">Showreel 2023<span aria-hidden="true">↗</span></a></li><li><a href="https://vimeo.com/786429122" target="_blank" rel="noopener noreferrer">Showreel 2022<span aria-hidden="true">↗</span></a></li><li><a href="https://vimeo.com/508149174" target="_blank" rel="noopener noreferrer">Showreel 2020<span aria-hidden="true">↗</span></a></li></ul></details><iframe class="player" title="John Pozo showreel" src="https://player.vimeo.com/video/1258864588?autoplay=1&dnt=1" allow="autoplay; fullscreen" allowfullscreen></iframe><a class="outline" href="https://vimeo.com/1258864588" target="_blank" rel="noopener">Watch on Vimeo ↗</a>';dialog.showModal()};const film=document.querySelector('.film'), motion=document.querySelector('#motion');const original=film.innerHTML;function toggle(stop){film.innerHTML=stop?'':original;motion.textContent=stop?'Play background':'Pause background';motion.setAttribute('aria-label',motion.textContent)}motion.onclick=()=>toggle(!!film.querySelector('iframe'));if(matchMedia('(prefers-reduced-motion: reduce)').matches)toggle(true);}
