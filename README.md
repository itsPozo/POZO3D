# POZO3D Website V12 — repository update

## Upload to existing GitHub Pages site
1. Extract this ZIP on your computer.
2. Go to https://github.com/itsPozo/POZO3D and choose **Add file → Upload files** at the repository root.
3. Upload the **15 files inside the extracted folder**, not the folder itself. Commit to `main`.
4. Wait for GitHub Pages to deploy. Keep the existing images and documents folders, cover-batch folders, and GitHub Pages settings. This update includes the `CNAME` for `pozo3d.com`.
5. Check https://pozo3d.com/ and a project breakdown. Refresh the page if it shows an old version.

## What changed in V12

- Project banners are centered horizontally on desktop, ultrawide and mobile displays, with the original cover images and focal position preserved.
- The three protected Apple and BUCK project overview pages now consist of the project cover/title and one centered **View breakdown** button. Credits, descriptions, watch sections, stills, original project links, and next-project teasers are omitted from those three overviews only. All public project overviews and galleries retain their previous content.
- Protected breakdown links use HTTPS on the live site. Opening a protected breakdown directly using HTTP automatically redirects to HTTPS, keeping the project ID. If the page is in an insecure embedded preview, the password form is replaced with an **Open secure breakdown** link, rather than accepting a password that cannot be decrypted. Unlocking shows progress and recovers from incorrect passwords and slow operations.
- Updated CSS/JS cache versions. The existing password and encrypted V11 payloads are unchanged.

**Important:** In GitHub, go to repository **Settings → Pages → Enforce HTTPS** and enable it. GitHub must have finished issuing the TLS certificate. The site code cannot issue or activate a certificate by itself. Do not disable WebCrypto security requirements or enter the password on a browser warning screen. If the secure link opens with a certificate warning, wait for certificate provisioning/check GitHub Pages settings before entering the password.

## Existing breakdowns
V10 design, seven featured projects, all 39 professional and 62 personal projects, cover mappings, showreel, About, resume, and existing Sketchfab viewers are preserved. Projects with breakdowns now have prominent internal breakdown buttons. The nine public breakdown pages use 40 original ArtStation image URLs and 11 embedded video URLs, in their original visual order. These public media are externally hosted and may depend on ArtStation/YouTube availability.

### Protected breakdowns (Apple and BUCK only)
- Apple 2026 Accessories
- Apple Event 2024
- BUCK (the supplied HTML is titled Apple Map Landmark Redesigns)

Private breakdown payloads are encrypted with AES-256-GCM, using a random salt and IV per payload and PBKDF2-SHA256 (600,000 iterations). The supplied password is not included in the public files. Unlocking occurs in the visitor's browser using HTTPS and does not persist the password. The public project overviews/covers remain public, as they were in V10.

The three supplied complete-page HTML exports were missing their accompanying `_files` folders (3, 5, and 19 images respectively). V12 retains their available text and the supplied Apple keynote video reference in encrypted payloads, with an encrypted source link and a clear missing-media notice after unlocking. The 27 private images are NOT in this upload. Supply the matching `_files` folders separately for a subsequent encrypted-media update; do not upload those unencrypted folders to GitHub. No source HTML exports are included in this ZIP. The protected ArtStation originals remain password-protected and may ask for their own password.

Client-side encryption is not the same as server-side authentication. Publicly uploaded ciphertext can be downloaded and subjected to password guesses. A strong unique passphrase and permitted sharing are essential; the supplied password was shared in chat, so rotate it before publicly sharing private media. Do not publish confidential material without permission. For stronger security, use an authenticated service with private storage. Existing V10 public project stills remain public and prior Git commits are not altered by this update.

## Verifying
Use the published HTTPS URL. An incorrect password must not reveal private content; the correct password unlocks it and the Lock breakdown button clears it from the page. Site and local test results are described separately; GitHub deployment is performed by the owner.
