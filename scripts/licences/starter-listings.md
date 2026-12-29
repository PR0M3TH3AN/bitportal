# The starter set's listings: their door pictures

BitPortal's starter set lists existing WebXR sites that haven't announced themselves (`src/starter/listings.json`): today
Moon Rider. The other three below were taken off the list; whoever saved one keeps its door and picture, so their notices
stay.
A door must show a 360° picture of where a visitor arrives (NSWP-04, the owner's rule of 2026-11-20). BitPortal takes
each picture itself, from the site's own scene, by script (`scripts/capture-panos.mjs`), and hosts it, named by its
SHA-256, in `public/previews/`. The picture is shown as that site's door, with the site named and "listed by" BitPortal's
starter set, never as the site's own word.

Checked on 2026-12-03. Each site's code and assets are under the licence named, which allows a copy of what they draw to
be shown, with the notice kept here. None of their origins has an NSWP manifest (`/.well-known/nswp.json` answered 404),
so none says `"listing": "deny"`; `make-starter-set` is to be run again, and the listing dropped, if one ever does.

| Listing | Site | Licence | Notice |
|---|---|---|---|
| `aframe-hello-world` | A-Frame's Hello World example, aframe.io | MIT ([LICENSE](https://github.com/aframevr/aframe/blob/master/LICENSE)) | Copyright © 2015-2026 A-Frame authors |
| `threejs-roller-coaster` | three.js's `webxr_vr_rollercoaster` example, threejs.org | MIT ([LICENSE](https://github.com/mrdoob/three.js/blob/dev/LICENSE)) | Copyright © 2010-2026 three.js authors |
| `immersive-web-vr-session` | The Immersive Web Working Group's "Immersive VR Session" sample | MIT ([LICENSE.md](https://github.com/immersive-web/webxr-samples/blob/main/LICENSE.md)) | Copyright 2018 The Immersive Web Community Group |
| `moon-rider` | Moon Rider, moonrider.xyz | MIT ([LICENSE](https://github.com/supermedium/moonrider/blob/master/LICENSE)), the whole repository with its images and models | Copyright © 2018 Supermedium |

The Immersive Web sample draws nothing to the page outside a headset session ("The scene is not rendered to the
page"), so its picture isn't taken from its live page. The script loads the sample's own `Scene`, `Renderer` and
assets from its site and builds its scene exactly as the page's source does (`space.gltf` and the Milky Way sky). It
draws the six views from where a visitor's head starts, the origin of the session's `local` space. Its listing claims
only `immersive-vr`, since the page has no inline view.

Moon Rider's songs, and their cover art, come from elsewhere when a visitor chooses one; the picture is taken at its
menu, before any song, so none is in it.
