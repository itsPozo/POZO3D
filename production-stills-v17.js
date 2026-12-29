/* POZO3D V17.2 — user-provided 1920 × 1080 production still replacements.
   Scope: only the two matching project detail pages. Existing hero/cover,
   videos, technical breakdowns, and original fallback images stay unchanged. */
(() => {
  'use strict';
  const id = new URLSearchParams(location.search).get('id');
  const replacements = {
    "EYzZmq": [
        "images/production-stills/target-08s.webp",
        "images/production-stills/target-12s.webp",
        "images/production-stills/target-17s.webp",
        "images/production-stills/target-19s.webp",
        "images/production-stills/target-27s.webp"
    ],
    "BavPq9": [
        "images/production-stills/prime-santa-36s.webp"
    ]
};
  if (!Object.hasOwn(replacements, id)) return;
  const media = window.POZO_MEDIA ||= {};
  media[id] = {...media[id], stills: replacements[id]};
})();
