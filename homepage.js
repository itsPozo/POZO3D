// Independent, progressively enhanced home thumbnail loading.
// Every featured project and its first image are ordinary HTML; no gallery data is required.
document.querySelectorAll('.home-card').forEach(card=>{
  const img=card.querySelector('img');if(!img)return;
  let sources=[];try{sources=JSON.parse(card.dataset.imageSources||'[]')}catch{}
  const id=card.dataset.projectId;
  const personalCover=img.getAttribute('src')?.includes('/project-covers/');
  const override=window.POZO_MEDIA?.[id]?.hero||(personalCover?window.POZO_COVERS?.[id]:null);
  if(personalCover)sources=[window.POZO_COVERS?.[id],window.POZO_COVER_FALLBACKS?.[id],...sources].filter(Boolean);
  const queue=[...new Set([override,...sources].filter(Boolean))];
  let index=queue.indexOf(img.getAttribute('src'));
  function markReady(){if(img.naturalWidth>=320){img.classList.remove('failed');return;}next()}
  function next(){if(index+1>=queue.length){img.classList.add('failed');return;}img.src=queue[++index]}
  img.addEventListener('load',markReady);
  img.addEventListener('error',next);
  if(override&&override!==img.getAttribute('src')){index=0;img.src=override;}
  else if(img.complete){if(img.naturalWidth>=320)markReady();else next();}
});
