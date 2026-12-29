/* POZO3D V17.1 — clean original renders on static personal archive and homepage cards.
   Runs before the existing thumbnail renderers; their local-cover fallbacks remain intact. */
(() => {
  'use strict';
  if (document.body.dataset.gallery !== 'personal' && !document.body.classList.contains('home-page')) return;
  const covers = {
    "V2K4wb": "https://cdnb.artstation.com/p/assets/images/images/092/472/247/large/john-pozo-prop-m14-shot04-01.webp?1759763966",
    "XJdalL": "https://cdna.artstation.com/p/assets/images/images/082/093/380/large/john-pozo-prop-m9-shot05-01.jpg?1732044890",
    "YBmxNq": "https://cdna.artstation.com/p/assets/images/images/077/640/960/large/john-pozo-vch-powerloader-shot01-01.jpg?1719964517",
    "ZanJYX": "https://cdn.artstation.com/p/thumbnails/001/756/423/thumb.jpg"
};
  const media = window.POZO_MEDIA ||= {};
  for (const [id, hero] of Object.entries(covers)) {
    media[id] = {...media[id], hero};
  }
})();
