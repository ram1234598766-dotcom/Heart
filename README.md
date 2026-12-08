# Cardio Atlas — Interactive Human Anatomy Lab

Cardio Atlas is an educational anatomy web application with a detailed, selectable 3D heart viewer and a separate full-body learning panel.

> **Current scope:** the heart viewer uses a licensed, compressed 3D model. The body lab now includes four selectable, rotatable 3D male system assets: skeletal, respiratory, endocrine and renal. Other body systems and the female profile remain illustrative or text-only; this is **not** a complete 3D human-body atlas.

## Current learning features

### 3D heart explorer

- Selectable heart chambers, valve leaflets, papillary muscles, proximal great vessels, coronary branches and cardiac veins.
- Anatomy catalogue with common, source and Latin labels where available.
- System filtering, text search, visibility controls, isolate/reset actions and guided tour.
- Camera presets and a cutaway-oriented learning view.
- Locally hosted Draco decoder assets for the compressed GLB.

The heart asset is a curated 39-mesh subset. It is intentionally described as incomplete: some valve leaflets, papillary muscles, peripheral vessel branches, conduction tissue and full septal detail are absent.

### Body anatomy learning lab

- Switch between heart and body learning modes. The heart WebGL canvas is unmounted in body mode to reduce graphics memory use.
- Four male systems load as separate Draco-compressed GLBs on demand: skeletal (335 manifest-linked structures), respiratory (34 manifest-linked structures), endocrine (6), and renal (8). The respiratory asset has one additional unindexed GLB node that is not selectable.
- Each system has direct model selection and a searchable structure catalogue. Switching systems loads only the selected system asset.
- The 3D system viewer supports orbit and zoom controls, demand-based rendering, and cache/resource cleanup when switching systems.
- Browse 11 system categories and seven body regions. The region selector remains a schematic navigation control; it does not yet filter the 3D skeleton by body region.
- Five non-skeletal systems have simplified illustrative highlights in the schematic. Other systems are text-only catalogue entries.
- The female profile remains a schematic. The assessed upstream female asset is a trunk-only atlas, not a complete head-to-limbs model, and has not been imported.

The 3D skeleton is one anatomical system, not a complete body atlas. The schematic highlights do not represent every organ, vessel, nerve or tissue in a system.

## Performance and accessibility

- Heart rendering uses React Three Fiber / Three.js with demand-based rendering, conservative pixel-ratio settings and a low-power GPU preference.
- The heart viewer is unmounted while the body panel is active to release its rendering resources.
- Devices with unknown memory capacity remain on the conservative graphics tier; compact viewports also use that tier.
- The animation loop respects reduced-motion preferences.
- Region targets support keyboard activation and expose their selected state to assistive technology.
- Loading progress and schematic limitations are announced or described accessibly.
- The SVG body schematic is a lightweight fallback/navigation aid. Four selected male systems currently have connected body 3D assets.

## Technology

- React 18 and TypeScript
- Vite
- Three.js 0.160 and React Three Fiber 8
- @react-three/drei
- Draco-compressed glTF (GLB)

## Run locally

Use a current Node.js LTS release compatible with the pinned Vite toolchain.

```bash
npm install
npm run dev
```

Create a production build and run the available static checks:

```bash
npm run typecheck
npm run verify:model
npm run verify:body-assets
npm run build
npm run preview
```

The `verify:model` script checks the bundled heart model's expected integrity. A successful build does not replace browser testing on desktop and low-memory mobile devices.

## Model licensing and attribution

See [MODEL_ATTRIBUTION.md](./MODEL_ATTRIBUTION.md) before redistributing or adapting model assets.

- The React heart GLB is a selected adaptation of Anatria3D's cardiovascular atlas, derived through Z-Anatomy and BodyParts3D. The model and model-derived anatomy data are distributed under **CC BY-SA 4.0** with the required attribution chain and change notice.
- The four imported male system GLBs and their manifest are adapted from Z-Anatomy / BodyParts3D and distributed under **CC BY-SA 4.0**. Their attribution and licence files are kept under `public/anatomy/anatria3d/male/`.
- The locally hosted Draco decoder has separate Apache 2.0 / Three.js MIT notices.
- The legacy `index.html` page references a separate OrganUI / BodyParts3D heart asset with its own attribution. It is not the same asset as the React viewer's GLB.

The remaining male systems and all female GLB assets are not yet included. The upstream male atlas is licensed CC BY-SA 4.0; its female trunk atlas is separately licensed CC BY 4.0. Keep those assets and notices separate if more systems are added. The heart-only GLB and the system-specific body GLBs must never be presented as a complete full-body model.

## Educational use

Cardio Atlas is an educational reference, not a medical device. Its models and explanations are simplified learning materials and are not intended for diagnosis, treatment, patient-specific measurement or clinical decision-making.

## Repository

[ram1234598766-dotcom/Heart](https://github.com/ram1234598766-dotcom/Heart)
