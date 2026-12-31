# TinCaviar visual assets

## Homepage and 3D image sources

The layout takes cues from [Prada’s Chinese homepage](https://www.prada.cn/cn/zh.html) and its [product gallery](https://www.prada.com/hk/zh/p/prada-re-edition-2005-re-nylon-and-saffiano-mini-bag/1N204M_R064_F0QEY). No Prada photography, branding, fonts or code are used.

The customizer uses a perspective studio view and orthographic top and side views. Product and editorial photos from the store and brochure are credited separately below. The earlier generated campaign concepts are retired. The archived `presentation.webp` is excluded from the build.

| Files under `public/images/` | Camera and scene |
| --- | --- |
| `prestige.webp`, `prestige-portrait.webp` | `studio/prestige.py` shoots the same tin, caviar, foil lid, ice and basalt ledge twice, with separate sensor framing for desktop and phone. |
| `brochure-liner.webp`, `brochure-stack.webp`, `brochure-reflection.webp` | `studio/brochure.py` recreates the brochure compositions as three illustrations. The liner and size views have transparent backgrounds. The About banner includes a black mirror and room for the original text. |
| `studio/*.webp` in the build | `studio/render.py` with `tins.py` and `accessories.py`. The fitted perspective camera uses projected vertices, including the front edge of the open box. |
| `campaign/*.webp` | `studio/editorial.py` renders 40 compositions including the OEM tin pair and the export cartons. `studio/tabletop.py` renders separate landscape and portrait views of the gift box and the tasting tools on an oak stump from `studio/woodland.py` and a stream bank from `studio/tidepool.py` respectively. `studio/journal.py` renders 9 guide scenes. `studio/accessory_sets.py` provides 4 accessory directory images. The opening tools page also uses the journal tools still. |
| `tincaviar.webp`, `aluminium-preview.webp`, `gift-preview.webp`, `packing-study.webp`, `cutaway.webp`, `compare-plain.webp`, `compare-brand.webp` | `studio/webgl.mjs` captures the actual Three.js canvas using the website controls in Chrome. |

The gift and accessories sets share outdoor light from [Mossy Forest](https://polyhaven.com/a/mossy_forest). Each exposure uses one perspective camera for the products and their surroundings. The following CC0 assets are stored in `studio/habitat/` and packed into the Blender scenes that use them.

- The gift box rests on a stump modeled from a [photograph of exposed end grain](https://pxhere.com/en/photo/498657). The top mesh follows the corrected outline of the cut and the checks in the wood. The sides use [Jolcham Oak Bark 01](https://polyhaven.com/a/jolcham_oak_bark_01). [Fern 02](https://polyhaven.com/a/fern_02) and [Forest Leaves 02](https://polyhaven.com/a/forest_leaves_02) cover the forest floor.
- [Dark Rock](https://polyhaven.com/a/dark_rock) provides relief on the bank under the tin, spoon and key. Before framing the shot, `tidepool.rest_spoon` adjusts the spoon’s pitch and height until its bowl and handle both touch the mesh. Cycles renders shadows across the grooves in the rock using side light and a low fill from the stream. The stream refracts light onto a sloping bed modeled with [Ganges River Pebbles](https://polyhaven.com/a/ganges_river_pebbles). Depth controls light absorption, and rock height above the waterline controls surface gloss.

The fourth slide, `river-sturgeon.webp`, is a photographic illustration edited from the storefront's `sturgeon.jpg` using [the built-in imagegen tool](studio/river-sturgeon.md). The portrait version uses the same scene as its reference, with a separate framing of the head and fin in `river-sturgeon-portrait.webp`. The source photo is preserved. Both versions of the gift lid use the same inverse perspective mapping on the supplied label photograph before the scene camera projects the finished tin.

`studio/roe.py` and `src/scene/tin.js` pack individual grains into a circular footprint inside the rolled lip. Each shell has a distinct orientation, aspect ratio and asymmetry. The deformed vertices remain inside their contact disks. The packing animation keeps the uppermost points level. In the equipment overview, the finer grains rise slightly toward the centre. A recessed layer shows through the gaps. The fill stays inside the tin throughout the packing animation. Both implementations sample a seeded normal distribution with 20% standard deviation, rejecting sizes beyond ±30% of the nominal diameter. Sizes are illustrative. The seed keeps a given model consistent across camera changes.

The tasting spoon uses the pale pink and blue nacre shader in `studio/accessories.py` across the carousel, catalogue and guide renders. A slightly darker grey sweep gives the three `studio/pearl-spoon` views a distinct edge. The `process.webp` scene shows this spoon next to the spatula. The three `studio/spoon` views show the separate black plastic repacking spoon.

The stream scene uses short-range ambient occlusion on the stone and a height-dependent falloff in reflected light at the tin, spoon and opener bases. Both camera views render the same contact shading directly in Cycles.

## Custom packaging and concept renders

The 3D designer still in `public/images/tincaviar.webp` illustrates the default 30 g format. The artwork comes from the approved TinCaviar PDF. No client artwork is included in the static build. The current review dialog works entirely in the browser.

`compare-plain.webp` and `compare-brand.webp` are matching Three.js studio renders. Both tins use the same black and gold palette, die profile, studio lighting and stone counter. The generic Fine Caviar example uses its own typesetting on the same frame and baseline grid as the approved TinCaviar artwork. The generic sample uses a softened ink mask and deliberately uneven lacquer. Its side wall has local radial deformation and coarse irregular horizontal brushing. The side wall samples studio reflections in the rotating tin’s coordinate system. The interactive pair is modeled in `src/scene/compare.js`. These two WebP files are its fallback frames. The matching TinCaviar view uses a black branded lid, a brushed gold body and a polished rolled rim. Both models share one camera and studio lighting. The generic concept does not represent a named supplier. This comparison illustrates appearance and makes no claims about performance. The previous standalone equipment renders are excluded from the build.

The live opening key in `src/scene/opener.js` follows the third reference screenshot supplied by the user. The adjustable model and the gift tray share the same profile. The brushed finish, slotted head, narrow handle and rolled lip follow the proportions in the image. No measured dimensions were supplied.

The customizer follows the [Prada Italy product page](https://www.prada.com/it/it/p/borsa-shopping-in-re-nylon/1BG582_RV44_F0002_V_OOO) for the split gallery, information spacing, swatches, action sizing and transition timing. The 3D camera choreography and lid editor are local implementations. No remote code, user uploads or third-party motion packages are required.

## Existing product and editorial material

- [TinCaviar English storefront](https://tincaviar.com/en) supplied the catalogue photos, founder portrait, warehouse scene, contact channels and carton counts.
- [Empty tin listing](https://tincaviar.com/en/products/tincaviar-lattine-per-caviale) supplied material, closure and available format information. The storefront's variant selector was used to match each size to the original shop.
- [Distribution](https://tincaviar.com/en/pages/distribuzione) supplied the Original Tin and carton photos.
- [Our story](https://tincaviar.com/en/pages/chi-siamo) supplied the packing room photo.
- [Labelling](https://tincaviar.com/en/pages/etichettatura-del-caviale-1) supplied the sturgeon photo.
- [illy](https://www.illy.com/) informed the visual hierarchy, compact navigation and full-width photography. No illy assets are used.

## Type and graphics

The fonts are Cormorant Garamond and DM Sans, hosted locally with their SIL Open Font License texts under `public/fonts/`. The sturgeon logo and interface icons are original SVG drawings.

## Personalised products

The catalogue, configurator, assembly and proofs put the gift lid's gold foil on the outside only. The velvet lining stays blank. The third promotional card on the homepage (`campaign/card-gift.webp`) retains its original artwork. The current visitor's artwork can replace the sample on the cover, labels and printable tin surfaces. The site identifier and carton markings keep the original branding. The active artwork is held in IndexedDB under its own key, separate from saved projects. Removing the active artwork restores the catalogue defaults. The cross-tab notification in localStorage contains only a revision number.

`studio/imprints.py` projects the printing areas from the Blender models using the same poses, lenses and shifts as the stills and the 24-frame turns. Run `blender -b --python-exit-code 1 -P studio/imprints.py` from the website directory after changing product geometry or cameras. It regenerates `src/scene/imprints.json` for 2D views and `src/scene/surfaces.json` for the 3D models. The separate `src/scene/photo-prints.json` records the fixed WebGL preview cameras and the two supplied photographs. Check those coordinates again if the photographs or preview cameras change. Ordered masks hide print under the gift lid and behind the foreground tin. The roll uses a local four-corner approximation in the stills and the two true radii of the sheet in the interactive model.

## Packing study

The transparent mark in `public/images/tincaviar-pdf26.png` is the approved TinCaviar artwork from the LuxurEat.cn release package dated 22 December. The release report maps it to the supplied `Logo TinCaviar.pdf`. The artwork matches the file in the release archive byte for byte. The Three.js material uses its alpha channel for gold foil on black surfaces and dark ink on the shipping carton.

The WebGL Prestige tin follows the brochure’s closed metal diameter and height. The case, insert, carton and section details remain illustrative. The WebP fallback in `public/images/packing-study.webp` is rendered from the same Three.js scene. The Three.js MIT notice is included in the deferred bundle.

## Product photography and archived sources

The four WebP files below come from the existing LuxurEat [TinCaviar packaging product page](https://luxureat.cn/en/product/tincaviar-packaging/). The archived product page and its media log identify these files. The gallery, category page and menu use the 1000 × 1000 copy of the hand-held tin photograph also printed on page 6 of the brochure. The empty-tin gallery limits the photo column to 1000 CSS pixels. Its full-screen viewer fits the entire image and caps zoom at the native dimensions. The middle materials card in the catalogue uses the 1400 × 980 tabletop image `empty-lid.webp` at its original 10:7 aspect ratio. The liner close-up remains in the empty-tin gallery. The build excludes the other two files.

| Website file under `public/images/` | Original LuxurEat file | Subject |
| --- | --- | --- |
| `tin-in-hand.webp` | [packaging-01.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-01.webp) | A filled tin held in front of stacked tins |
| `open-caviar.webp` | [packaging-02.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-02.webp) | Open tin and loose lids seen from above |
| `empty-lid.webp` | [packaging-03.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-03.webp) | Empty gold tin with its lid on a wooden surface |
| `carton-wrap.webp` | [packaging-05.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-05.webp) | Wrapped tins in a shipping carton |

The following three archived images originate in the local LuxurEat website project, under `luxureat-website-source/assets/media/`. They are excluded from the build. They illustrate packing and finished presentation. Specific factories, tin models and dimensions cannot be established from these images.

| Website file under `public/images/` | Original project file | Source context |
| --- | --- | --- |
| `filling-tins.webp` | `academy/caviar-processing-07.webp` | Caviar Academy, Caviar Processing. Spoon filling tins, original 768 × 511 |
| `filled-rows.webp` | `brand/cert-gallery-caviar-production.webp` | Certification gallery. Rows of filled tins, resized to 960 × 1280 |
| `oscietra-ice.webp` | `brand/home-china-partnership-caviar.webp` | LuxurEat homepage. CaviarEat Royal Oscietra tins on ice, resized to 1040 × 1199 |

## Brochure and storefront additions

The supplied `TinCaviar_pieghevole A4.pdf` provided the references for the About banner (page 1), stack (page 2) and liner (page 3). The current images are Blender renders. The smaller embedded JPEG from page 6, `brochure-hand.jpg`, is archived. The photographs `brochure-spoon.webp`, `brochure-table.webp` and `brochure-blini.webp` come from pages 1, 4 and 5. The contact page fits the wooden table photo at its native aspect ratio. The dimensions table on page 4 is used only for reference. The online shop remains the source for standard carton counts and order links.

The [original company page](https://tincaviar.com/en/pages/chi-siamo) supplied the [aquaculture scene](https://tincaviar.com/cdn/shop/files/allevamento-storioni-mare.jpg) and [trade fair photograph](https://tincaviar.com/cdn/shop/files/firea-caviareat.jpg), stored as `store-farm.webp` and `store-fair.webp`. The [storefront](https://tincaviar.com/en) supplied the [map](https://tincaviar.com/cdn/shop/files/mappa.webp), stored as `store-map.webp`. The photographs illustrate the caviar trade. They do not establish ownership of a farm. The distribution and journal sections refer to the original [trade](https://tincaviar.com/en/pages/distribuzione), [labelling](https://tincaviar.com/en/pages/etichettatura-del-caviale-1) and [editorial](https://tincaviar.com/en/blogs/news) pages.


## Dining column

The [TinCaviar journal](https://tincaviar.com/en/blogs/news) supplied these seven covers. Local WebP copies are used on both the homepage and the buying guide.

| Local image | Source on the TinCaviar storefront |
| --- | --- |
| `dining-tasting.webp` | [AdobeStock_13747514.jpg](https://tincaviar.com/cdn/shop/articles/AdobeStock_13747514.jpg) |
| `dining-pairings.webp` | [black-caviar-2021-10-07-15-53-53-utc.jpg](https://tincaviar.com/cdn/shop/articles/black-caviar-2021-10-07-15-53-53-utc.jpg) |
| `dining-ceremonies.webp` | [black-caviar-in-a-bowl-with-lemon_LIGHT.jpg](https://tincaviar.com/cdn/shop/articles/black-caviar-in-a-bowl-with-lemon_LIGHT.jpg) |
| `dining-history.webp` | [AdobeStock_39624760.jpg](https://tincaviar.com/cdn/shop/articles/AdobeStock_39624760.jpg) |
| `dining-cuisine.webp` | [AdobeStock_32753397.jpg](https://tincaviar.com/cdn/shop/articles/AdobeStock_32753397.jpg) |
| `dining-nutrition.webp` | [Stering-Caviar_Mockup-2.jpg](https://tincaviar.com/cdn/shop/articles/Stering-Caviar_Mockup-2.jpg) |
| `dining-flavours.webp` | [AdobeStock_27614784.jpg](https://tincaviar.com/cdn/shop/articles/AdobeStock_27614784.jpg) |

## Equipment, accessories and gift presentation

The home page uses `campaign/card-station.webp` for the equipment link in the four-card product row. The tray shares the gift card's azimuth, elevation and basalt surface. The equipment catalogue still uses `studio/station-tile.webp` and the light gallery sweep.

The equipment overview in `campaign/machines-accessories.webp` shows an open gold tin on dark stone. Fine caviar grains rise gently toward the centre. `studio/imperial.py` models the lid with a rolled gold rim and a black face. `studio/accessory_sets.py` uses `public/images/tincaviar-pdf26.png` to apply the TinCaviar logo in gold foil. The original gold opening key from `studio/accessories.py` sits to the right.

All fifteen equipment and accessory pages have gallery renders. The original source images remain accessible where available. The digital scale and the cold chain directory covers use the same models as their product pages.

| Product | Source |
| --- | --- |
| Gift box and opening key | TinCaviar storefront, `products/tc-cofanetto.jpg` |
| Example of label placement | TinCaviar storefront, `products/tc-etichetta.jpg` |
| Repacking spatula | Embedded image X31 from page 10 of the supplied Manuale_Repacking_Caviale.pdf, `images/repacking-spatula.jpg` |

The gift model uses the supplied storefront image as the UV reference for the printed label and its two tabs in `src/scene/label.js`. The lower arc below the large text is unprinted in the 3D version. The original photograph is unchanged. The Cycles model in `studio/retail.py` uses the same label and tabs, with the fine lower line omitted. User artwork replaces the sample label. The tin, key, inset, hinge and trim are separate meshes. The WebGL fallback files are `tincaviar.webp`, `aluminium-preview.webp` and `gift-preview.webp`.

## Product gallery renders

The 130 WebP files in `dist/images/studio/` include three stills and a hover sequence for each of 31 products, two views for each silver and black vacuum variant and two views of the sterilizer with its door closed. Catalogue covers end in `-tile.webp`. All 31 are 1920 × 1920 renders for the two-column layout (959 CSS pixels per card at a 1920 px viewport, including displays at 2× density). Detail galleries have separate main and detail views. The body uses a light champagne base (`#e0c47e`) under neutral studio lights. The three interactive gift views start in full framing. The close-up control is optional. They illustrate form and finish. Obtain confirmation from the supplier for specific material, colour and size combinations.

Catalogue, category and related product cards start a turn on pointer entry or keyboard focus. Each `-hover.webp` master holds 24 square 1024 px frames rendered by `studio/hover.py` from the product geometry under the catalogue lights. A 6 × 4 grid keeps the WebP at 6144 × 4096. The build generates six smaller strips in `dist/turn/` at the same frame resolution. The cover supplies frame 0, followed by frames 1–3 in the first strip and four frames in each subsequent strip. The original sheet remains available if a strip fails. Only the current frame and its artwork are drawn to the card. The camera travels between the cover and detail directions with the corresponding framing, including the 125 g and 200 g scale reference. The opening key has its own wider turn of about 36° in azimuth. The gift box, insulated box, sealer, sterilizer and refrigerated workbench close during the turn. Touch swipes still show the detail image.

The homepage OT chapter uses the workshop photograph `original-tin.jpg`. The OT family, 1 kg OT, 1.7 kg OT and stapled tin use twelve perspective renders for the catalogue and product pages. The blue sleeves and gilt rims reference the storefront photograph. The relative heights and the folded clips are illustrative. The homepage equipment card uses the repacking station render. The gold key in the gift set illustrates the retail key only.

The repacking tray, chamber sealer, benchtop sterilizer and refrigerated workbench follow `TinCaviar-分装与冷藏设备通用外观参考.png`. The machines are illustrative. No process settings or supplier specifications are implied. The sealer lid, sterilizer door and two independent refrigerated cabinet doors turn about their Blender hinges. The viewer fits the fixed and moving parts separately during articulation. The refrigerated cabinet has two stainless wire shelves per bay. The sterilizer gallery and interactive model share the door state. Tapping the door itself also toggles it. The repacking tray, scale pan and sealer insert use separate object-space contact maps. They stay aligned with the mesh as the camera rotates.

The unbranded concept sheet `TinCaviar-五款产品通用外观参考.png` informed the geometry of the open gold fish roe tin, black-handled OT lever, digital scale, EPS cooler and two gel pouches. The interactive models are exported from the Blender meshes. The OT lever illustrates a concept. Confirm the lid profile before specifying a tool. The salmon roe model uses two tightly packed layers of 289 near-round grains each, with seeded sizes and gently varying elevations. Each amber membrane encloses an off-centre oil droplet. Blender renders the droplet mesh directly. The viewer uses the same centres and radii to calculate refraction as the camera moves. Regenerate the stills, hover frames and `roe.js` together if the packing changes. The white pouches show a rigid frozen core, a heat-sealed rim, fine frost and a small embossed snowflake. Editable main views are in `../TinCaviar-Scenes/Products/`.

All catalogue renders use the same grey as `--studio-bg` in `public/styles.css` (#e4e4e4). The camera-facing floor material in `studio/render.py` blends the studio surface into this colour at the frame edges and horizon. Other rays still see the original floor for reflections. Keep the AgX view transform and contrast look when regenerating the images. After a build, `npm test` checks the edges of every studio WebP against the page colour.

The source geometry, camera and lighting are in `studio/`. Set `TC_BLEND` to an output directory to keep editable copies from `render.py`, `editorial.py`, `accessory_sets.py`, `tabletop.py` or `prestige.py`. Set `TC_OUT` to redirect editorial images during review.

The black lacquer and gold close-ups use finer rolled edges and flush foil. Each horizontal rule clears the inner circle even on smaller lids. The interactive custom and black vacuum models use the same foil height with a lighter mesh. The two open tins in `open-brand` and `private` share a softer membrane finish. Light linking keeps the narrow strip lights on the packaging and gives the roe a broad fill. Omit sample and scale overrides when rendering the close-ups to keep their individual quality settings.

To render a selection locally, run these commands from the website directory with Blender on the executable path.

```sh
tins=roe,empty,custom,easy-open,aluminium,traditional,sterile,tinplate,125g,200g,printed,vacuum,ot,ot-1000,ot-1700,stapled
accessories=ot-key,opener,pearl-spoon,spoon,spatula,aluminium-lid,labels
blender -b -P studio/render.py -- tins "$tins,vacuum-silver,vacuum-black" public/images/studio 1160 10 main detail
blender -b -P studio/render.py -- tins "$tins" public/images/studio 1920 16 tile
blender -b -P studio/render.py -- accessories "$accessories" public/images/studio 1160 10 main detail
blender -b -P studio/render.py -- accessories "$accessories" public/images/studio 1920 16 tile
blender -b -P studio/render.py -- machines station,sealer,scale,sterilizer,sterilizer-closed,cold-table,cooler,ice-packs public/images/studio 1160 16 main detail
blender -b -P studio/render.py -- machines station,sealer,scale,sterilizer,cold-table,cooler,ice-packs public/images/studio 1920 20 tile
blender -b -P studio/render.py -- tins custom,vacuum-black public/images/studio 2160 40 main detail
blender -b -P studio/render.py -- tins custom public/images/studio 1920 32 tile
blender -b --python-exit-code 1 -P studio/catalogue.py -- custom vacuum-black roe ot-key station sealer scale sterilizer cold-table cooler ice-packs
blender -b -P studio/render.py -- accessories gift public/images/studio 1280 16 main detail
blender -b -P studio/render.py -- accessories gift public/images/studio 1920 24 tile
frames=$(mktemp -d)
blender -b --python-exit-code 1 -P studio/render.py -- accessories opener,gift "$frames" 1024 8 hover
blender -b --python-exit-code 1 -P studio/render.py -- machines sterilizer,cold-table,cooler,sealer "$frames" 1024 7 hover
blender -b --python-exit-code 1 -P studio/render.py -- accessories spatula,spoon,pearl-spoon,ot-key,aluminium-lid,labels "$frames" 1024 5 hover
blender -b --python-exit-code 1 -P studio/render.py -- machines scale,ice-packs,station "$frames" 1024 5 hover
blender -b --python-exit-code 1 -P studio/render.py -- tins roe,easy-open,aluminium,traditional,sterile,tinplate,125g,200g,printed,vacuum,ot,ot-1000,ot-1700,stapled "$frames" 1024 6 hover
blender -b --python-exit-code 1 -P studio/render.py -- tins empty "$frames" 1024 8 hover
blender -b --python-exit-code 1 -P studio/render.py -- tins custom "$frames" 1024 10 hover
node studio/hover.mjs "$frames"
blender -b --python-exit-code 1 -P studio/brochure.py -- public/images
blender -b -P studio/editorial.py -- all 12
blender -b -P studio/editorial.py -- card-station 24
blender -b -P studio/editorial.py -- brand-hero,open-brand,private,series,card-custom,atelier,print,partners,selector-custom,export-hero,wholesale-hero
blender -b -P studio/accessory_sets.py -- public/images/campaign 1200 12
blender -b -P studio/accessory_sets.py -- public/images/campaign 1440 22 cold-chain-packaging
blender -b -P studio/accessory_sets.py -- public/images/campaign 1920 36 machines-accessories
blender -b -P studio/accessory_sets.py -- public/images/campaign 1800 36 caviar-packaging-accessories caviar-gift-accessories
blender -b -P studio/journal.py -- all public/images/campaign 1024 9
blender -b -P studio/journal.py -- tools public/images/campaign 1792 32
blender -b -P studio/prestige.py -- public/images 24 100
blender -b -P studio/tabletop.py -- public/images/campaign 32 100 gift
blender -b -P studio/tabletop.py -- public/images/campaign 36 100 tools
blender -b --python-exit-code 1 -P studio/test_roe.py
npm run build
# With Playwright and Google Chrome available locally
node studio/webgl.mjs public/images
npm run build && npm test
```

The [original store listing](https://tincaviar.com/en/products/tincaviar-lattine-per-caviale) supplies the eight standard prices stored as euro cents per carton in `src/content/formats.mjs`. These estimates are a snapshot. Check the original store for live totals and shipping.


## Product anatomy in the FAQ

`src/scene/anatomy.js` separates the lid, inner sealing ring and tin body beneath the guide link. Scroll position drives the animation in both directions. The desktop layout tracks the question list while the model stays in place. On phones the animation follows the position of the model itself. Reduced motion shows the exploded view. The geometry is illustrative. The supplied brochure shows the inner ring on page 3. The [TinCaviar technical PDF](https://tincaviar.com/cdn/shop/files/CERTIFICAZIONI_TIN_CAVIAR_1.pdf?v=1779699632) identifies the test specimens on page 15 and shows them on page 24. The ring is shown as a component of the lid. `public/images/cutaway.webp` is the fallback exported from the final WebGL pose.


## Saved projects and exports

The configurator composites the approved TinCaviar PNG directly into every proof, independently of the uploaded artwork. The same mark appears on every page of the inquiry PDF. Project artwork and proofs stay in IndexedDB. The lazy PDF and ZIP bundle uses pdf-lib and fflate with notices in `files-licenses.txt`. The right-hand desktop drawer, full-screen mobile sheet, 4:5 product thumbnails and 300 ms transition take cues from the shopping bag on the [Italian Prada product page](https://www.prada.com/it/it/p/borsa-shopping-in-re-nylon/1BG582_RV44_F0002_V_OOO).
