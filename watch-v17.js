/* POZO3D V17 — verified original portfolio video references and clean personal detail banners.
   Additive: runs after the existing V14.1 detail renderer. No archive, homepage, or locked breakdown changes. */
(() => {
  'use strict';
  const id = new URLSearchParams(location.search).get('id');
  const body = document.querySelector('#project-page .project-body');
  if (!body || body.classList.contains('project-body--locked')) return;
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  // These four original renders/posters were visually checked. Do not alter the archive covers.
  const cleanHeroes = {
    V2K4wb: ['https://cdnb.artstation.com/p/assets/images/images/092/472/247/4k/john-pozo-prop-m14-shot04-01.webp?1759763966',
             'https://cdnb.artstation.com/p/assets/images/images/092/472/247/large/john-pozo-prop-m14-shot04-01.webp?1759763966'],
    XJdalL: ['https://cdna.artstation.com/p/assets/images/images/082/093/380/4k/john-pozo-prop-m9-shot05-01.jpg?1732044890',
             'https://cdna.artstation.com/p/assets/images/images/082/093/380/large/john-pozo-prop-m9-shot05-01.jpg?1732044890'],
    YBmxNq: ['https://cdna.artstation.com/p/assets/images/images/077/640/960/4k/john-pozo-vch-powerloader-shot01-01.jpg?1719964517',
             'https://cdna.artstation.com/p/assets/images/images/077/640/960/large/john-pozo-vch-powerloader-shot01-01.jpg?1719964517'],
    ZanJYX: ['https://cdn.artstation.com/p/thumbnails/001/756/423/thumb.jpg']
  };
  if (cleanHeroes[id]) {
    const hero = document.querySelector('#project-page .project-hero');
    const old = hero?.querySelector('img');
    if (hero) {
      const img = node('img');
      img.alt = old?.alt || document.querySelector('#project-page h1')?.textContent || 'Project render';
      img.decoding = 'async';
      img.fetchPriority = 'high';
      const urls = [...cleanHeroes[id], old?.getAttribute('src')].filter(Boolean);
      let pos = 0;
      img.addEventListener('error', () => {
        pos++;
        if (pos < urls.length) img.src = urls[pos];
      });
      if (old) {
        // Cancel the old cover's fallback handlers before removing it.
        old.onload = null;
        old.onerror = null;
        old.replaceWith(img);
      } else hero.prepend(img);
      hero.classList.add('v17-clean-render');
      img.src = urls[0];
    }
  }

  // The exact IDs and MP4 paths below were read from the user's public ArtStation project players.
  // A new Coors campaign case-study reference comes from the collaborating studio UNIT9.
  // No footage is downloaded or rehosted; playback is initiated by the visitor.
  const yt = (title, videoId) => ({title, type:'youtube', videoId,
    url:'https://www.youtube.com/watch?v='+videoId});
  const as = (title, path, poster) => ({title, type:'native',
    src:'https://cdn.artstation.com/p/video_sources/'+path,
    poster:'https://cdn.artstation.com/p/thumbnails/'+poster,
    url:'https://pozo3d.artstation.com/projects/'+encodeURIComponent(id)});
  const entries = {
    '5vgBrw':[yt('Llamacita | Amazon','b0OK9mRWg6U')],
    RyBkAX:[yt("The World's First DWB",'bOhjdpQ9cEA')],
    Ge63rB:[yt('Destiny 2: The Final Shape | Teaser Trailer','gGa8K-yQr8k')],
    lR4bAa:[yt('American Horror Stories — Season 2','SsNx5z_cuI0')],
    OmzZW6:[yt('Stageverse | Land Sale Trailer','Fr_sNnr13IE')],
    e0XwmG:[yt('WHOLLY® GUACAMOLE — Bruiser','HqtrcUbb-TE')],
    Ze8x20:[
      as('Cabinet of Curiosities — Main sequence','001/092/169/mainseq-made-with-clipchamp.mp4','001/066/304/thumb.jpg'),
      as('Cabinet of Curiosities — Opening cabinet','001/092/170/openingcab-made-with-clipchamp.mp4','001/066/305/thumb.jpg')
    ],
    Om9R4g:[
      as('Amazon’s new Devices 2022 — Project clip','000/982/019/amazon2022-made-with-clipchamp.mp4','000/955/890/thumb.jpg')
    ],
    QxWeqr:[
      as('The Ultimate Tag Team — Android and Googlebook','003/619/430/103101fd56f742b2ff899f3af2e8dafb-the-ultimate-tag-team-android-and-googlebook.mp4','003/500/794/29ff29e01219cb41de99ff95682dd01c.jpg')
    ],
    '9NYbGW':[
      as('AT&T Fiber Commercial','001/116/706/at-t-fiber-made-with-clipchamp.mp4','001/090/164/thumb.jpg')
    ],
    oAvaZw:[
      as('AstraZeneca — Training demo 1','000/383/454/20210604-181031-1-trim.mp4','000/371/683/thumb.jpg'),
      as('AstraZeneca — Training demo 2','000/383/460/rpreplay-final1622689930-trim-trim.mp4','000/371/689/thumb.jpg'),
      as('AstraZeneca — Training demo 3','000/383/462/az-videojune5th-trim.mp4','000/371/691/thumb.jpg')
    ],
    PmVvGB:[{title:'Coors Light Smart Tap — Campaign case study',type:'vimeo',
      videoId:'333720506', url:'https://archive.unit9.com/project/coors-light-smart-tap'}]
  };

  function iframe(ref, inline = false) {
    const frame = node('iframe', inline ? 'v17-inline-frame' : 'player');
    const src = ref.type==='vimeo' ? 'https://player.vimeo.com/video/'+ref.videoId+'?dnt=1' :
      'https://www.youtube-nocookie.com/embed/'+ref.videoId+(inline?'?autoplay=1&mute=1&rel=0':'?rel=0');
    frame.title = ref.title;
    frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    frame.allowFullscreen = true;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = src;
    return frame;
  }
  function sourceLink(ref) {
    const provider = ref.type==='native' ? 'ArtStation' : ref.type==='vimeo' ? 'UNIT9' : 'YouTube';
    const link = node('a','media-link',ref.title+' — View source on '+provider+' ↗');
    link.href = ref.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  function filmBlock(ref) {
    const block = node('div','film-block v17-film');
    if (ref.type==='native') {
      const player = node('video','player v17-native-player');
      player.controls = true;
      player.playsInline = true;
      player.preload = 'none';
      player.poster = ref.poster;
      // The original uploaded clip is used as a provider-hosted reference, not a repository asset.
      player.defaultMuted = true;
      player.muted = true;
      player.setAttribute('aria-label',ref.title);
      const fallback = node('p','v17-video-error','Video unavailable. Use the original source link below.');
      fallback.hidden = true;
      player.addEventListener('error',()=>{fallback.hidden=false;});
      player.addEventListener('loadedmetadata',()=>{fallback.hidden=true;});
      player.src = ref.src;
      block.append(player,fallback);
    } else block.append(iframe(ref));
    block.append(sourceLink(ref));
    return block;
  }

  if (entries[id]?.length) {
    const sections = () => Array.from(body.children).filter(e=>e.tagName==='H2');
    let heading = sections().find(h=>h.textContent.trim()==='WATCH.');
    let films = heading?.nextElementSibling;
    if (!heading) {
      heading = node('h2','','WATCH');heading.append(node('span','','.'));
      films = node('section','films');
      const before = sections().find(h=>/INTERACTIVE|TURNTABLES|STILLS|GALLERY|ASSET BREAKDOWN/.test(h.textContent)) ||
        body.querySelector(':scope > a.outline, :scope > .next-project');
      body.insertBefore(heading,before||null);
      body.insertBefore(films,before||null);
    } else if (!films?.classList.contains('films')) {
      const replacement = node('section','films');
      if (films?.classList.contains('v141-watch')) films.replaceWith(replacement);
      else heading.after(replacement);
      films = replacement;
    }
    films.setAttribute('aria-label','Production videos');
    // Replace only superseded link-only "More videos" blocks; keep all existing players.
    for (const h of sections().filter(h=>h.textContent.trim()==='MORE VIDEOS.')) {
      const links = h.nextElementSibling;
      if (links?.classList.contains('v141-watch')) {links.remove();h.remove();}
    }
    // Protect existing embedded films and avoid duplicate video IDs.
    for (const ref of entries[id]) {
      const duplicate = ref.type==='native'
        ? Array.from(films.querySelectorAll('video')).some(v=>v.getAttribute('src')===ref.src)
        : Array.from(films.querySelectorAll('iframe')).some(f=>(f.getAttribute('src')||'').includes('/'+ref.videoId));
      if (!duplicate) films.append(filmBlock(ref));
    }
    // Native videos don't autoplay; only one native clip can play at a time.
    for (const p of films.querySelectorAll('video')) {
      p.addEventListener('play',()=>{
        for (const v of films.querySelectorAll('video')) if (v!==p) v.pause();
      });
    }
  }

  // Keep the original Ralph and Can Project breakdown order, thumbnails, captions and credits.
  // A normal click now starts the verified video in the existing card, not a new tab.
  if (['58GyOJ','W2DK8N'].includes(id)) {
    for (const a of body.querySelectorAll('.v142-asset-preview')) {
      let url;
      try { url = new URL(a.href); } catch (_) { continue; }
      if (url.hostname !== 'www.youtube.com') continue;
      const videoId = url.searchParams.get('v');
      if (!/^[\w-]{11}$/.test(videoId||'')) continue;
      const title = a.getAttribute('aria-label')?.replace(/^Watch /,'').replace(/ on YouTube \(opens new tab\)$/,'') || 'Asset breakdown clip';
      a.setAttribute('aria-label','Play '+title+' inline');
      a.addEventListener('click', e => {
        if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
        e.preventDefault();
        const frame = iframe(yt(title,videoId),true);
        a.replaceWith(frame);
        frame.focus();
      });
    }
  }
})();
