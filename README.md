# POZO3D Website V13 — breakdown media update

## Install both ZIP packages

1. Extract **POZO3D_V13_Encrypted_Breakdown_Media.zip** and **POZO3D_V13_Repository_Update.zip** into the same temporary folder. Allow Windows to merge the `breakdown-media` folders. The resulting folder contains the 15 website files and one `breakdown-media` folder, with `public` and `private` subfolders.
2. In https://github.com/itsPozo/POZO3D, open the repository root. Choose **Add file → Upload files**. Drag in the root files and `breakdown-media` folder (not the outer extraction folder). You may upload the two extracted packages separately, preferably encrypted media first and then the repository update. Keep the folder paths exactly as supplied.
3. Commit to `main` and wait for GitHub Pages to finish deploying. Do not remove or replace existing cover images, documents, Sketchfab, CNAME, or GitHub Pages settings.
4. Open https://pozo3d.com/breakdown.html?id=XgY5Nl to check Destiny 2. Open the Apple and BUCK project pages and use View breakdown. Hard-refresh if the old version is still cached.

## What changed

- Fixed the gallery image opacity bug that made the public breakdown images invisible.
- Bundled all **40 original public stills** from the nine previously integrated ArtStation breakdowns. These are now loaded from the repository, not hotlinked.
- Bundled all **27 original protected stills** from the three private pages, retaining their actual rendered resolution and source order. The original image bytes are unchanged before encryption.
- The Apple 2024 breakdown now includes the original keynote reference and its original embedded video reference.
- Protected media load progressively after the password is accepted. Images can be opened in the lightbox, and the Lock breakdown button clears decrypted images and revokes their temporary URLs.
- No project covers, portfolios, menu structure, homepage layout, domain configuration or existing project information have been changed.

| Gallery | Still count |
|---|---:|
| Llamacita / Amazon | 5 |
| Googlebook Is Here | 3 |
| Prime / Santa Schwarzenegger | 3 |
| Target | 6 |
| Pinterest | 5 |
| Coca-Cola | 8 |
| Destiny 2: The Final Shape / Reveal Trailer | 4 |
| Driving While Black | 2 |
| Destiny 2: The Final Shape / Teaser Trailer | 4 |
| Apple 2026 Accessories (protected) | 3 |
| Apple Event 2024 (protected) | 5 |
| BUCK / Apple Map Landmark Redesigns (protected) | 19 |

## Private media

The 27 .bin files are AES-256-GCM ciphertext. The encrypted manifest holds each image's nonce, MIME type, and dimensions; images are decrypted in the browser after the existing project password is entered. No unencrypted private images, source URLs, saved ArtStation HTML, or plaintext password are included in the packages. PBKDF2-SHA256 uses 600,000 iterations and a fresh random salt per project. The same project password remains in use.

Client-side encryption is not server-side access control; anyone can download the ciphertext and attempt password guessing. Use a strong, unique passphrase and only publish work you have permission to share. Do not upload the original unencrypted private source files separately. Keep HTTPS enforced on GitHub Pages.

## Verification

All 67 downloaded original files passed image format validation; every encrypted file was decrypted and byte-compared against its original. A local JavaScript harness verified public image paths, all protected unlocks, incorrect-password rejection, encrypted image decryption, zoom/lightbox flow and relocking. All scripts passed syntax checks. A full browser preview could not be run in this workspace because a runnable browser binary was missing; live GitHub Pages deployment and third-party video playback have not been tested.
