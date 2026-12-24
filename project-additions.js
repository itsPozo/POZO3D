// V14.1 — additive correction to existing V14 project details. Does not modify shared gallery or password code.
(() => {
  'use strict';
  const id = new URLSearchParams(location.search).get('id');
  const body = document.querySelector('#project-page .project-body');
  if (!body) return;
  // Move the existing title out of the art. Keep the same banner, source,
  // title text and accessible h1, even on the two cover-only project pages.
  const hero = document.querySelector('#project-page .project-hero');
  const heroTitle = hero?.querySelector('.hero-overlay');
  if (hero && heroTitle) {
    heroTitle.className = 'project-title-strip';
    hero.after(heroTitle);
    hero.classList.add('project-hero--clean');
  }
  if (body.classList.contains('project-body--locked')) return;
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const heading = title => {
    const h = node('h2', '', title);
    h.append(node('span', '', '.'));
    return h;
  };
  const sourceButton = (label, url, provider) => {
    const a = node('a', 'v141-watch-link');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.append(node('span', 'v141-watch-icon', '▶'), node('span', 'v141-watch-title', label),
             node('small', 'v141-watch-provider', provider+' ↗'));
    a.firstChild.setAttribute('aria-hidden', 'true');
    return a;
  };
  const references = window.POZO_VIDEO_REFERENCES?.[id];
  // Restore specific source captions on existing embedded players without changing playback.
  const existingLabels = {
    'k4d6Z0': {'346907027':'Walmart Essence Festival — Mind','346910668':'Walmart Essence Festival — Body','346914749':'Walmart Essence Festival — Soul'},
    'e0XwmG': {'LbsyqgKv76I':'WHOLLY® GUACAMOLE — Leave Tricky Avocados to Us'},
    'Om9R4g': {'lrD2DGl1aMo':'Link to full presentation — Amazon’s new Devices 2022'}
  };
  if (existingLabels[id] || id === 'W2DK8N') {
    for (const block of body.querySelectorAll('.film-block')) {
      const frame = block.querySelector('iframe');
      const link = block.querySelector('.media-link');
      const src = frame?.getAttribute('src') || '';
      if (id === 'e0XwmG' && src.includes('cGdNs3QkZpM')) {
        // This reference does not appear in the current original ArtStation listing.
        // The verified Bruiser reference is added below.
        block.remove();
        continue;
      }
      const key = src.match(/(?:embed\/|video\/)([\w-]+)/)?.[1];
      const label = existingLabels[id]?.[key];
      if (label && frame) {
        frame.title=label;
        if (link) link.textContent=label+' ↗';
      }
      if (id === 'W2DK8N' && src.includes('sketchfab.com/models/')) {
        const modelId=src.match(/models\/([\w-]+)/)?.[1];
        const modelTitle={'32ed6f6c4efa4d158f5487de881a8638':'Red Bull Can','4ba7cdfcf457447196a3fdbf678ab6e8':'Coca-Cola Can'}[modelId];
        if (modelTitle) {
          frame.title=modelTitle;
          if (link) link.textContent=modelTitle+' — Open in Sketchfab ↗';
          const credit=node('p','v143-model-credit','Modeling and texturing.');
          block.append(credit);
        }
      }
    }
  }
  if (id === 'EL5AK4') {
    // Keep meaningful model names in the existing still captions, not generic source labels.
    const names={'sport-glide':'Sport Glide','fat-boy':'Fat Boy','road-glide':'Road Glide','street-glide':'Street Glide','road-glide-special':'Road Glide Special','road-king':'Road King','cvo-limited':'CVO Limited'};
    for (const a of body.querySelectorAll('.project-gallery figcaption a')) {
      const slug=a.href.match(/motorcycles\/([\w-]+)\.html/)?.[1];
      if (slug && names[slug]) a.textContent=names[slug]+' ↗';
    }
  }
  if (references?.showcase && ['58GyOJ','W2DK8N'].includes(id)) {
    // Keep existing video and model players; present missing clips as source-linked asset cards.
    const headings = Array.from(body.querySelectorAll(':scope > h2'));
    const watchHeading = headings.find(h => h.textContent.trim() === 'WATCH.');
    if (id === '58GyOJ' && watchHeading) {
      const watchSection = watchHeading.nextElementSibling;
      const player = watchSection?.querySelector('iframe');
      const watchLink = watchSection?.querySelector('.media-link');
      if (player) player.title = 'Ralph and the Candy Button Debit :30';
      if (watchLink) watchLink.textContent = 'Ralph and the Candy Button Debit :30 ↗';
    }
    const modelHeading = headings.find(h => /^INTERACTIVE 3D MODELS?\.$/.test(h.textContent.trim()));
    const modelSection = modelHeading?.nextElementSibling;
    if (id === '58GyOJ' && modelSection?.classList.contains('films')) {
      const credit = node('div','v142-model-credit');
      credit.append(node('h3','','Peppermint'),node('p','','Modeling, texturing and look development.'));
      modelSection.append(credit);
    }
    const h = heading('ASSET BREAKDOWN');
    const grid = node('section','v142-asset-grid');
    grid.setAttribute('aria-label',id === '58GyOJ'?'Ralph and the Candy Button asset breakdowns':'Can Project shot comparisons and turntables');
    for (const ref of references.links || []) {
      const card = node('article','v142-asset-card');
      const anchor = node('a','v142-asset-preview');
      anchor.href=ref.url;anchor.target='_blank';anchor.rel='noopener noreferrer';
      anchor.setAttribute('aria-label','Watch '+ref.title+' on YouTube (opens new tab)');
      const videoId = new URL(ref.url).searchParams.get('v');
      const img = node('img');
      img.alt='';img.loading='lazy';img.decoding='async';
      img.addEventListener('error',()=>{img.remove();anchor.classList.add('no-preview');});
      img.src='https://i.ytimg.com/vi/'+encodeURIComponent(videoId)+'/hqdefault.jpg';
      const play = node('span','v142-asset-play','▶');
      play.setAttribute('aria-hidden','true');
      anchor.append(img,play);
      const info = node('div','v142-asset-info');
      const title = node('h3','',ref.title);
      const credit = ref.credit ? node('p','',ref.credit) : null;
      const link = node('a','media-link v142-asset-link','Watch clip ↗');
      link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';
      info.append(title);if(credit)info.append(credit);info.append(link);
      card.append(anchor,info);grid.append(card);
    }
    if (modelSection?.classList.contains('films')) {
      modelSection.after(h,grid);
    } else {
      const before=Array.from(body.children).find(e=>e.tagName==='H2'&&/STILLS|GALLERY/.test(e.textContent))||body.querySelector(':scope > a.outline, :scope > .next-project');
      body.insertBefore(h,before || null);body.insertBefore(grid,before || null);
    }
  } else if (references && window.POZO_PERSONAL_TURNTABLES?.[id]?.length) {
    // Only the user's confirmed silent personal MP4 uploads are embedded here.
    // Never use this path for professional or protected production media.
    const clips = window.POZO_PERSONAL_TURNTABLES[id];
    const cdn = 'https://cdn.artstation.com/p/';
    const original = 'https://pozo3d.artstation.com/projects/'+encodeURIComponent(id);
    const h = heading('ASSET TURNTABLES');
    const section = node('section','personal-turntables');
    section.setAttribute('aria-label','Silent asset turntables');
    const labels = {
      XJdalL:['M9 pistol','M9 magazine'],
      zOzG9q:['GameCube','GameCube — wireframe','Controller','Controller — wireframe','Game case','Game case — wireframe'],
      zOPG2D:['Headphones','Headphones — wireframe'],
      YeEqnX:['Wacom tablet','Wacom tablet — wireframe'],
      w8DdZ9:['Remote','Remote — wireframe'],
      '2xPJ8x':['Hatchet','Hatchet — wireframe'],
      Kr6vvW:['Speaker — view 1','Speaker — wireframe 1','Speaker — view 2','Speaker — wireframe 2']
    };
    for (const [i,[sources,poster]] of clips.entries()) {
      const figure = node('figure','turntable-card');
      const label = labels[id]?.[i] || (clips.length===1 ? 'Asset turntable' : 'Turntable '+(i+1));
      const player = node('video','turntable-player');
      player.controls = true;
      player.defaultMuted = true;
      player.muted = true;
      player.loop = true;
      player.playsInline = true;
      player.preload = 'none';
      player.poster = cdn+poster;
      player.setAttribute('aria-label',label);
      const problem = node('div','turntable-error');
      problem.hidden = true;
      const preview = node('img');
      preview.src=cdn+poster;preview.alt=label;preview.loading='lazy';preview.decoding='async';
      preview.addEventListener('error',()=>preview.remove());
      const retry = node('button','outline','Retry video');
      retry.type='button';
      const source = node('a','media-link','Watch original on ArtStation ↗');
      source.href=original;source.target='_blank';source.rel='noopener noreferrer';
      problem.append(preview,retry,source);
      const showFallback=()=>{player.hidden=true;problem.hidden=false;};
      const mediaSources = sources.map((path,index)=>{
        const src = node('source');src.src=cdn+path;src.type='video/mp4';
        if(index===sources.length-1)src.addEventListener('error',showFallback);
        return src;
      });
      player.append(...mediaSources);
      player.addEventListener('error',showFallback);
      retry.addEventListener('click',()=>{
        problem.hidden=true;player.hidden=false;player.load();player.play().catch(()=>{});
      });
      // Keep playback silent even if the visitor changes native controls.
      player.addEventListener('volumechange',()=>{if(!player.muted)player.muted=true;});
      // At most one playing turntable, so large sets do not compete for resources.
      player.addEventListener('play',()=>{
        for(const other of section.querySelectorAll('video'))if(other!==player)other.pause();
      });
      figure.append(player,problem,node('figcaption','',label));
      section.append(figure);
    }
    const fallback = node('a','media-link turntable-original','View original clips on ArtStation ↗');
    fallback.href=original;fallback.target='_blank';fallback.rel='noopener noreferrer';
    const firstMedia = Array.from(body.children).find(e=>e.tagName==='H2' && /INTERACTIVE|TURNTABLES|STILLS|GALLERY/.test(e.textContent));
    const before = firstMedia || body.querySelector(':scope > a.outline, :scope > .next-project');
    body.insertBefore(h,before || null);
    body.insertBefore(section,before || null);
    body.insertBefore(fallback,before || null);
  } else if (references) {
    const hasWatch = Array.from(body.querySelectorAll(':scope > h2')).find(h => h.textContent.trim() === 'WATCH.');
    const h = heading(hasWatch ? 'MORE VIDEOS' : 'WATCH');
    const section = node('section','v141-watch');
    section.setAttribute('aria-label','Additional production and project videos');
    for (const ref of references.links || []) {
      section.append(sourceButton(ref.title, ref.url, 'YouTube'));
    }
    if (references.native) {
      const plural = references.native === 1 ? 'clip' : 'clips';
      section.append(sourceButton('Watch '+references.native+' original '+plural,
        'https://pozo3d.artstation.com/projects/'+encodeURIComponent(id),'ArtStation'));
    }
    // Place additional video links right after existing players, or before the gallery.
    if (hasWatch && hasWatch.nextElementSibling?.classList.contains('films')) {
      hasWatch.nextElementSibling.after(h,section);
    } else {
      const firstMedia = Array.from(body.children).find(e =>
        e.tagName === 'H2' && /INTERACTIVE|TURNTABLES|STILLS|GALLERY/.test(e.textContent));
      const before = firstMedia || body.querySelector(':scope > a.outline, :scope > .next-project');
      body.insertBefore(h,before || null);
      body.insertBefore(section,before || null);
    }
  }
  if (id !== '9NYbGW') return;
  const folder = 'images/project-media/9NYbGW/breakdown/';
  const valid = name => typeof name === 'string' &&
    !/[\\/]/.test(name) && /\.(jpe?g|png|webp|avif|gif)$/i.test(name) &&
    !name.startsWith('.');
  async function filenames() {
    // Standard GitHub Pages/Jekyll generates this file on every build, with no API quota.
    try {
      const response = await fetch('att-breakdown-manifest.json', {cache:'no-cache'});
      if (!response.ok) throw Error('Manifest unavailable');
      const names = await response.json();
      if (!Array.isArray(names) || names.some(name => typeof name !== 'string')) throw Error('Invalid manifest');
      return names.filter(valid);
    } catch (_) {
      // If Jekyll is disabled, use the public repository folder listing.
      try {
        const response = await fetch('https://api.github.com/repos/itsPozo/POZO3D/contents/'+folder.slice(0,-1)+'?ref=main',
          {cache:'no-cache',headers:{Accept:'application/vnd.github+json'}});
        if (!response.ok) return [];
        const items = await response.json();
        return Array.isArray(items) ? items.filter(f=>f.type==='file' && valid(f.name)).map(f=>f.name) : [];
      } catch (_) { return []; }
    }
  }
  const caption = name => name.replace(/\.[^.]+$/,'').replace(/^\d+[\s._-]*/,'').replace(/[_-]+/g,' ').trim();
  async function gallery() {
    const names = [...new Set(await filenames())].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'}));
    // Do not display an empty section or placeholders for unuploaded work.
    if (!names.length) return;
    const h = heading('PROJECT BREAKDOWN');
    const grid = node('div','project-gallery v141-breakdown');
    const source = body.querySelector(':scope > a.outline, :scope > .next-project');
    body.insertBefore(h,source || null);
    body.insertBefore(grid,source || null);
    for (const [index,name] of names.entries()) {
      const label = caption(name) || 'Breakdown still '+(index+1);
      const src = folder+encodeURIComponent(name);
      const fig = node('figure');
      const b = node('button','gallery-zoom');
      b.type='button';
      b.setAttribute('aria-label','View '+label+' at full size');
      const im = node('img');
      im.alt = label;
      im.loading = 'lazy';
      im.decoding = 'async';
      im.addEventListener('load',()=>im.classList.add('ready'));
      im.addEventListener('error',()=>{
        fig.remove();
        if (!grid.querySelector('figure')) {h.remove();grid.remove();}
      });
      im.src=src;
      b.append(im);
      fig.append(b,node('figcaption','',label));
      grid.append(fig);
      b.addEventListener('click',()=>{
        const dlg=document.querySelector('#detail');
        const detail=document.querySelector('#detail-content');
        if (!dlg || !detail) return;
        const full=node('img','lightbox-image');
        full.alt=label;
        full.src=src;
        const open=node('a','outline','Open full-size image ↗');
        open.href=src;open.target='_blank';open.rel='noopener noreferrer';
        detail.replaceChildren(full,open);
        dlg.showModal();
      });
    }
  }
  gallery();
})();
