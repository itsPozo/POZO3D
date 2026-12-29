# V17 live portfolio audit — 2026-12-28

Examined the rendered project detail pages reached from the live professional (39) and personal (62) archives at https://pozo3d.com/. Inspected original ArtStation player references for link-only professional films, native professional uploads, asset breakdowns, and projects with no video. This is a source/reference and page-structure audit; streaming playback on the new deployed domain is not yet tested.

## Added or replaced link-only Watch players

| Project | ID | Added source(s) |
|---|---|---|
| Llamacita / Amazon | 5vgBrw | https://www.youtube.com/watch?v=b0OK9mRWg6U |
| American Horror Stories — Season 2 | lR4bAa | https://www.youtube.com/watch?v=SsNx5z_cuI0 |
| DWB — Driving While Black | RyBkAX | https://www.youtube.com/watch?v=bOhjdpQ9cEA |
| Destiny 2: The Final Shape — Teaser Trailer | Ge63rB | https://www.youtube.com/watch?v=gGa8K-yQr8k |
| Stageverse — Land Sale Trailer | OmzZW6 | https://www.youtube.com/watch?v=Fr_sNnr13IE |
| WHOLLY GUACAMOLE — Bruiser | e0XwmG | https://www.youtube.com/watch?v=HqtrcUbb-TE (preserve first video) |
| Cabinet of Curiosities | Ze8x20 | 2 original native uploads — main sequence and opening cabinet |
| Amazon’s new Devices 2022 | Om9R4g | 1 original native upload, existing full presentation retained |
| Googlebook Is Here | QxWeqr | 1 original native upload — Android and Googlebook; existing film retained |
| AT&T Fiber Commercial | 9NYbGW | 1 original native upload |
| AstraZeneca Neri-Labeler Machine | oAvaZw | 3 original native uploads |
| The Coors Light | PmVvGB | UNIT9 collaborator case study https://archive.unit9.com/project/coors-light-smart-tap — Vimeo player 333720506; same Smart Tap campaign, not independently confirmed to be the identical original Mill spot |

The first 11 rows were cross-referenced with the artist's original project pages at https://pozo3d.artstation.com/projects/{id}; the native video sources are the public MP4/player poster URLs observed on those pages, not expiring signed iframe URLs. The last row is the collaborating agency's official project archive.

## Existing professional videos kept

Destiny 2 Final Shape Reveal, Prime Santa Schwarzenegger, Target (2 films), Shōgun, VALORANT United Together, Zillow, Destiny 2 Lightfall, Pinterest, Coca-Cola Spiced, Marshmello / Old Spice, Ralph and the Candy Button, Walmart Essence Festival (3 films), TIM (The Invisible Me), and Museum of Science Fiction (3 hosted turntables).

## Professional projects intentionally left without Watch

The original ArtStation pages for these ten projects have no motion clip listed: TRI Produce Stand Assets, Moen, Tony the Tiger (promotional stills and interactive models), Apple Holiday Launch 2018, Handel Assets, Headwear Assets, Harley Davidson, Wonder Wellness CO, Apple Launch 2017, Apple Launch 2018. No unrelated films are substituted.

Protected Apple Event 2024, Apple 2026 Accessories, and BUCK are unchanged.

## Personal portfolio

23 personal projects with 43 native turntables retain all their current players. Grass_Mud retains the existing video. Can Project's four verified breakdown clips are now playable inside their cards; Ralph's eight breakdown clips receive the same click-to-play behavior. The 37 other personal projects were checked on the original portfolio and have no video iframe or native video listed. No artificial Watch section is added.

## Banners

Reviewed all 62 personal covers. Four had an obvious redundant printed title. The following individually visually checked source renders are used on the open detail page: M14 (shot04); M9 (shot05); Aliens Power Loader (shot01 beauty render); Fidget Cube (original turntable poster). V17.1 uses these same four clean renders for static Personal Work cards and the existing Aliens homepage card. Exact source paths are in watch-v17.js.
