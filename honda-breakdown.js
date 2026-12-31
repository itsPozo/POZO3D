/* POZO3D V18.3 — public, upload-driven Honda asset gallery. */
(() => {
  'use strict';
  const gallery=document.getElementById('honda-gallery');
  const status=document.getElementById('honda-status');
  const dialog=document.getElementById('breakdown-lightbox');
  const detail=document.getElementById('breakdown-lightbox-content');
  const folders=['project-media/honda-gingerbread/breakdown/','images/project-media/honda-gingerbread/breakdown/'];
  const valid=name=>typeof name==='string' && !/[\\/]/.test(name) && !name.startsWith('.') && /\.(jpe?g|png|webp|avif|gif)$/i.test(name);
  const create=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;};
  function parse(path){
    if(typeof path!=='string')return null;
    for(const folder of folders){
      if(path.startsWith(folder)&&valid(path.slice(folder.length)))return {folder,name:path.slice(folder.length)};
    }
    return null;
  }
  async function entries(){
    try{
      const response=await fetch('honda-breakdown-manifest.json',{cache:'no-cache'});
      if(!response.ok)throw Error('Manifest unavailable');
      const paths=await response.json();
      if(!Array.isArray(paths))throw Error('Invalid manifest');
      return paths.map(parse).filter(Boolean);
    }catch(_){
      // Public API fallback only if a Pages build is not processing Liquid.
      const lists=await Promise.all(folders.map(async folder=>{
        try{
          const r=await fetch('https://api.github.com/repos/itsPozo/POZO3D/contents/'+folder.slice(0,-1)+'?ref=main',
            {cache:'no-cache',headers:{Accept:'application/vnd.github+json'}});
          if(!r.ok)return [];
          const files=await r.json();
          return Array.isArray(files)?files.filter(f=>f.type==='file'&&valid(f.name)).map(f=>({folder,name:f.name})):[];
        }catch(_){return [];}
      }));
      return lists.flat();
    }
  }
  const caption=name=>name.replace(/\.[^.]+$/,'').replace(/^\d+[\s._-]*/,'').replace(/[_-]+/g,' ').trim();
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>detail.replaceChildren());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  const empty=()=>{status.hidden=false;status.textContent='Asset breakdown photos will be added here.';};
  async function render(){
    const unique=new Map();
    for(const entry of await entries())if(!unique.has(entry.name)||entry.folder===folders[0])unique.set(entry.name,entry);
    const photos=[...unique.values()].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:'base'}));
    if(!photos.length){empty();return;}
    status.hidden=true;
    for(const [i,{name,folder}] of photos.entries()){
      const src=folder+encodeURIComponent(name);
      const label=caption(name)||'Asset breakdown '+(i+1);
      const figure=create('figure','breakdown-figure');
      const zoom=create('button','gallery-zoom');
      zoom.type='button';zoom.setAttribute('aria-label','View '+label+' at full size');
      const img=create('img');img.alt=label;img.loading='lazy';img.decoding='async';
      img.addEventListener('error',()=>{figure.remove();if(!gallery.querySelector('figure'))empty();});
      zoom.append(img);figure.append(zoom,create('figcaption','',label));gallery.append(figure);
      img.src=src;
      zoom.addEventListener('click',()=>{
        const full=create('img','lightbox-image');full.alt=label;full.src=src;
        const open=create('a','outline','Open full-size image ↗');open.href=src;open.target='_blank';open.rel='noopener noreferrer';
        detail.replaceChildren(full,open);dialog.showModal();
      });
    }
  }
  render().catch(empty);
})();
