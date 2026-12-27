# TinCaviar visual assets

## Homepage and 3D image sources

The layout takes cues from [Prada’s Chinese homepage](https://www.prada.cn/cn/zh.html) and its [product gallery](https://www.prada.com/hk/zh/p/prada-re-edition-2005-re-nylon-and-saffiano-mini-bag/1N204M_R064_F0QEY). No Prada photography, branding, fonts or code are used.

All 3D illustrations in the web build are perspective camera renders. Product and editorial photos from the store and brochure are credited separately below. The earlier generated campaign concepts are retired. The archived `presentation.webp` is excluded from the build.

| Files under `public/images/` | Camera and scene |
| --- | --- |
| `prestige.webp`, `prestige-portrait.webp` | `studio/prestige.py` shoots the same tin, caviar, foil lid, ice and basalt ledge twice, with separate sensor framing for desktop and phone. |
| `studio/*.webp` in the build | `studio/render.py` with `tins.py` and `accessories.py`. The fitted perspective camera uses projected vertices, including the front edge of the open box. |
| `campaign/*.webp` | `studio/editorial.py` renders 39 compositions including the OEM tin pair and the export cartons. `studio/tabletop.py` renders separate landscape and portrait views of the gift box and the tasting tools on an oak stump from `studio/woodland.py` and a stream bank from `studio/tidepool.py` respectively. `studio/journal.py` renders 9 guide scenes. `studio/accessory_sets.py` provides 4 accessory directory images. The opening tools page also uses the journal tools still. |
| `tincaviar.webp`, `aluminium-preview.webp`, `gift-preview.webp`, `packing-study.webp`, `cutaway.webp`, `compare-plain.webp`, `compare-brand.webp` | `studio/webgl.mjs` captures the actual Three.js canvas using the website controls in Chrome. |

The gift and accessories sets share outdoor light from [Mossy Forest](https://polyhaven.com/a/mossy_forest). Each exposure uses one perspective camera for the products and their surroundings. The following CC0 assets are stored in `studio/habitat/` and packed into the Blender scenes that use them.

- The gift box rests on a stump modeled from a [photograph of exposed end grain](https://pxhere.com/en/photo/498657). The top mesh follows the corrected outline of the cut and the checks in the wood. The sides use [Jolcham Oak Bark 01](https://polyhaven.com/a/jolcham_oak_bark_01). [Fern 02](https://polyhaven.com/a/fern_02) and [Forest Leaves 02](https://polyhaven.com/a/forest_leaves_02) cover the forest floor.
- [Dark Rock](https://polyhaven.com/a/dark_rock) provides relief on the bank under the tin, spoon and key. Before framing the shot, `tidepool.rest_spoon` adjusts the spoon’s pitch and height until its bowl and handle both touch the mesh. Cycles renders shadows across the grooves in the rock using side light and a low fill from the stream. The stream refracts light onto a sloping bed modeled with [Ganges River Pebbles](https://polyhaven.com/a/ganges_river_pebbles). Depth controls light absorption, and rock height above the waterline controls surface gloss.

The fourth slide, `river-sturgeon.webp`, is a photographic illustration edited from the storefront's `sturgeon.jpg` using [the built-in imagegen tool](studio/river-sturgeon.md). The source photo is preserved. Both versions of the gift lid use the same inverse perspective mapping on the supplied label photograph before the scene camera projects the finished tin.

`studio/roe.py` and `src/scene/tin.js` pack individual grains into a circular footprint inside the rolled lip. Each shell has a distinct orientation, aspect ratio and asymmetry. The deformed vertices remain inside their contact disks. The packing animation keeps the uppermost points level. In the equipment overview, the finer grains rise slightly toward the centre. A recessed layer shows through the gaps. The fill stays inside the tin throughout the packing animation. Both implementations sample a seeded normal distribution with 20% standard deviation, rejecting sizes beyond ±30% of the nominal diameter. Sizes are illustrative. The seed keeps a given model consistent across camera changes.

The tasting spoon uses the pale pink and blue nacre shader in `studio/accessories.py` across the carousel, catalogue and guide renders. A slightly darker grey sweep gives the three `studio/pearl-spoon` views a distinct edge. The `process.webp` scene shows this spoon next to the spatula. The three `studio/spoon` views show the separate black plastic repacking spoon.

The stream scene uses short-range ambient occlusion on the stone and a height-dependent falloff in reflected light at the tin, spoon and opener bases. Both camera views render the same contact shading directly in Cycles.

## Custom packaging and concept renders

The 3D designer still in `public/images/tincaviar.webp` illustrates the default 30 g format. The artwork comes from the approved TinCaviar PDF. No client artwork is included in the static build. The current review dialog works entirely in the browser.

`compare-plain.webp` and `compare-brand.webp` are matching Three.js studio renders. Both tins use the same black and gold palette, die profile, studio lighting and stone counter. The generic Fine Caviar example uses its own typesetting on the same frame and baseline grid as the approved TinCaviar artwork. The generic sample uses a softened ink mask and deliberately uneven lacquer. Its side wall has local radial deformation and coarse irregular horizontal brushing. The side wall samples studio reflections in the rotating tin’s coordinate system. The interactive pair is modeled in `src/scene/compare.js`. These two WebP files are its fallback frames. The matching TinCaviar view uses a black branded lid, a brushed gold body and a polished rolled rim. Both models share one camera and studio lighting. The generic concept does not represent a named supplier. This comparison illustrates appearance and makes no claims about performance. The previous standalone equipment renders are excluded from the build.

The live opening key in `src/scene/opener.js` follows the third reference screenshot supplied by the user. The adjustable model and the gift tray share the same profile. The brushed finish, slotted head, narrow handle and rolled lip follow the proportions in the image. No measured dimensions were supplied.

The folding panels and selection transitions reference the [Transitions.dev library](https://transitions.dev/) and use local CSS. No remote code, user uploads or third-party motion packages are required.

## Existing product and editorial material

- [TinCaviar English storefront](https://tincaviar.com/en) supplied the catalogue photos, founder portrait, warehouse scene, contact channels and carton counts.
- [Empty tin listing](https://tincaviar.com/en/products/tincaviar-lattine-per-caviale) supplied material, closure and available format information. The storefront's variant selector was used to match each size to the original shop.
- [Distribution](https://tincaviar.com/en/pages/distribuzione) supplied the Original Tin and carton photos.
- [Our story](https://tincaviar.com/en/pages/chi-siamo) supplied the packing room photo.
- [Labelling](https://tincaviar.com/en/pages/etichettatura-del-caviale-1) supplied the sturgeon photo.
- [illy](https://www.illy.com/) informed the visual hierarchy, compact navigation and full-width photography. No illy assets are used.

## Type and graphics

The fonts are Cormorant Garamond and DM Sans, hosted locally with their SIL Open Font License texts under `public/fonts/`. The sturgeon logo and interface icons are original SVG drawings.

## Packing study

The transparent mark in `public/images/tincaviar-pdf26.png` is the approved TinCaviar artwork from the LuxurEat.cn release package dated 22 December. The release report maps it to the supplied `Logo TinCaviar.pdf`. The artwork matches the file in the release archive byte for byte. The Three.js material uses its alpha channel for gold foil on black surfaces and dark ink on the shipping carton.

The 3D packaging is an original illustrative assembly, with relative dimensions for animation only. The WebP fallback in `public/images/packing-study.webp` is rendered from the same Three.js scene. The Three.js MIT notice is included in the deferred bundle.

## Archived photography excluded from the current site

The seven files below are excluded by the asset build. The first four WebP files come from the existing LuxurEat [TinCaviar packaging product page](https://luxureat.cn/en/product/tincaviar-packaging/). The archived product page and its media log identify the original files below. The local copies retain the original pixels and dimensions.

| Website file under `public/images/` | Original LuxurEat file | Subject |
| --- | --- | --- |
| `tin-in-hand.webp` | [packaging-01.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-01.webp) | A filled tin held in front of stacked tins |
| `open-caviar.webp` | [packaging-02.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-02.webp) | Open tin and loose lids seen from above |
| `empty-lid.webp` | [packaging-03.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-03.webp) | Empty gold tin with its lid on a wooden surface |
| `carton-wrap.webp` | [packaging-05.webp](https://luxureat.cn/wp-content/uploads/2026/12/packaging-05.webp) | Wrapped tins in a shipping carton |

The other three images originate in the local LuxurEat website project, under `luxureat-website-source/assets/media/`. They illustrate packing and finished presentation. Specific factories, tin models and dimensions cannot be established from these images.

| Website file under `public/images/` | Original project file | Source context |
| --- | --- | --- |
| `filling-tins.webp` | `academy/caviar-processing-07.webp` | Caviar Academy, Caviar Processing. Spoon filling tins, original 768 × 511 |
| `filled-rows.webp` | `brand/cert-gallery-caviar-production.webp` | Certification gallery. Rows of filled tins, resized to 960 × 1280 |
| `oscietra-ice.webp` | `brand/home-china-partnership-caviar.webp` | LuxurEat homepage. CaviarEat Royal Oscietra tins on ice, resized to 1040 × 1199 |

## Brochure and storefront additions

A further image, `brochure-hand.jpg`, is the embedded JPEG from page 6. Six WebP photographs were extracted from the supplied `TinCaviar_pieghevole A4.pdf`. Page 1 supplied `brochure-reflection.webp` and `brochure-spoon.webp`, page 2 the `brochure-stack.webp` photograph, page 3 `brochure-liner.webp`, page 4 `brochure-table.webp` and page 5 `brochure-blini.webp`. The table on page 4 is used only for the reference dimensions. The online shop remains the source for standard carton counts and order links.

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

The equipment overview in `campaign/machines-accessories.webp` shows an open gold tin on dark stone. Fine caviar grains rise gently toward the centre. `studio/imperial.py` models the lid with a rolled gold rim and a black face. `studio/accessory_sets.py` uses `public/images/tincaviar-pdf26.png` to apply the TinCaviar logo in gold foil. The original gold opening key from `studio/accessories.py` sits to the right.

The insulated box uses a grey placeholder and omits photos from structured data. The other seven items use catalogue and gallery renders. The original source images remain accessible from the corresponding product pages. The campaign compositions use only documented tins and accessories.

| Product | Source |
| --- | --- |
| Gift box and opening key | TinCaviar storefront, `products/tc-cofanetto.jpg` |
| Example of label placement | TinCaviar storefront, `products/tc-etichetta.jpg` |
| Repacking spatula | Embedded image X31 from page 10 of the supplied Manuale_Repacking_Caviale.pdf, `images/repacking-spatula.jpg` |

The gift model uses the supplied storefront image as the UV reference for the printed label and its two tabs in `src/scene/label.js`. The lower arc below the large text is unprinted in the 3D version. The original photograph is unchanged. The Cycles model in `studio/retail.py` uses the same label and tabs, with the fine lower line omitted. User artwork replaces the sample label. The tin, key, inset, hinge and trim are separate meshes. The WebGL fallback files are `tincaviar.webp`, `aluminium-preview.webp` and `gift-preview.webp`.

## Product gallery renders

The 70 WebP files in `dist/images/studio/` cover 22 products in three views each and two extra views for each of the silver and black vacuum tins. Catalogue files end in `-tile.webp`. Detail galleries have separate full and overhead views. The body uses a light champagne base (`#e0c47e`) under neutral studio lights. The three interactive gift views start in full framing. The close-up control is optional. They illustrate form and finish. Obtain confirmation from the supplier for specific material, colour and size combinations.

The homepage OT chapter uses the workshop photograph `original-tin.jpg`. The OT family, 1 kg OT, 1.7 kg OT and stapled tin use twelve perspective renders for the catalogue and product pages. The blue sleeves and gilt rims reference the storefront photograph. The relative heights and the folded clips are illustrative. The fish roe tin, insulated box, OT opening key, sealer, repacking equipment, digital scale, sterilizer, refrigerated workstation and cooling packs display “暂时无图”. The build omits their renders, galleries, search thumbnails and product image metadata. The gold key in the gift set illustrates the retail key only.

The source geometry, camera and lighting are in `studio/`. Set `TC_BLEND` to an output directory to keep editable copies from `render.py`, `editorial.py`, `accessory_sets.py`, `tabletop.py` or `prestige.py`. Set `TC_OUT` to redirect editorial images during review. To render a selection locally, run these commands from the website directory with Blender on the executable path.

```sh
tins=empty,custom,easy-open,aluminium,traditional,sterile,tinplate,125g,200g,printed,vacuum,ot,ot-1000,ot-1700,stapled
accessories=opener,pearl-spoon,spoon,spatula,aluminium-lid,labels
blender -b -P studio/render.py -- tins "$tins,vacuum-silver,vacuum-black" public/images/studio 1160 10 main detail
blender -b -P studio/render.py -- tins "$tins" public/images/studio 896 8 tile
blender -b -P studio/render.py -- accessories "$accessories" public/images/studio 1160 10 main detail
blender -b -P studio/render.py -- accessories "$accessories" public/images/studio 896 8 tile
blender -b -P studio/render.py -- accessories gift public/images/studio 1280 16 main detail
blender -b -P studio/render.py -- accessories gift public/images/studio 960 12 tile
blender -b -P studio/editorial.py -- all 12
blender -b -P studio/editorial.py -- private 24 200
blender -b -P studio/editorial.py -- open-brand 22 150
blender -b -P studio/accessory_sets.py -- public/images/campaign 1200 12
blender -b -P studio/accessory_sets.py -- public/images/campaign 1440 22 cold-chain-packaging
blender -b -P studio/accessory_sets.py -- public/images/campaign 1920 36 machines-accessories
blender -b -P studio/journal.py -- all public/images/campaign 1024 9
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
