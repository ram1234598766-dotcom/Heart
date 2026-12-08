# Cardio Atlas — Interactive Human Anatomy Lab

Cardio Atlas is an educational anatomy web application with a detailed, selectable 3D heart viewer and a separate full-body learning panel.

> **Current scope:** the heart viewer uses a licensed, compressed 3D model. The full-body panel is currently an illustrative SVG navigation schematic with system and region explanations; it is **not** a realistic 3D human-body model. Do not interpret schematic highlights as complete anatomical representations.

## Current learning features

### 3D heart explorer

- Selectable heart chambers, valve leaflets, papillary muscles, proximal great vessels, coronary branches and cardiac veins.
- Anatomy catalogue with common, source and Latin labels where available.
- System filtering, text search, visibility controls, isolate/reset actions and guided tour.
- Camera presets and a cutaway-oriented learning view.
- Locally hosted Draco decoder assets for the compressed GLB.

The heart asset is a curated 39-mesh subset. It is intentionally described as incomplete: some valve leaflets, papillary muscles, peripheral vessel branches, conduction tissue and full septal detail are absent.

### Full-body anatomy learning panel

- Switch between heart and body learning modes. The heart WebGL canvas is unmounted in body mode to reduce graphics memory use.
- Browse 11 system categories: cardiovascular, respiratory, digestive, urinary, nervous, skeletal, muscular, endocrine, reproductive, lymphatic and integumentary.
- Browse seven body regions: whole body, head and neck, thorax, abdomen, pelvis, upper limbs and lower limbs.
- Select schematic regions with a pointer or keyboard (Enter/Space).
- Read regional and system-level anatomy explanations.
- The current male/female profile control changes the schematic profile selection only; it does not load distinct sex-specific 3D models or detailed reproductive anatomy.

Five systems have simplified illustrative highlights in the schematic. The remaining system categories are text-only catalogue entries. No system highlight currently represents every organ, vessel, nerve or tissue in that system.

## Performance and accessibility

- Heart rendering uses React Three Fiber / Three.js with demand-based rendering, conservative pixel-ratio settings and a low-power GPU preference.
- The heart viewer is unmounted while the body panel is active to release its rendering resources.
- Devices with unknown memory capacity remain on the conservative graphics tier; compact viewports also use that tier.
- The animation loop respects reduced-motion preferences.
- Region targets support keyboard activation and expose their selected state to assistive technology.
- Loading progress and schematic limitations are announced or described accessibly.
- The body schematic is a lightweight fallback/navigation aid, not a substitute for the 3D heart model or a complete full-body model.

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
npm run build
npm run preview
```

The `verify:model` script checks the bundled heart model's expected integrity. A successful build does not replace browser testing on desktop and low-memory mobile devices.

## Model licensing and attribution

See [MODEL_ATTRIBUTION.md](./MODEL_ATTRIBUTION.md) before redistributing or adapting model assets.

- The React heart GLB is a selected adaptation of Anatria3D's cardiovascular atlas, derived through Z-Anatomy and BodyParts3D. The model and model-derived anatomy data are distributed under **CC BY-SA 4.0** with the required attribution chain and change notice.
- The locally hosted Draco decoder has separate Apache 2.0 / Three.js MIT notices.
- The legacy `index.html` page references a separate OrganUI / BodyParts3D heart asset with its own attribution. It is not the same asset as the React viewer's GLB.

No full-body 3D model is currently included. A future body asset must be evaluated independently for anatomical coverage, source provenance, redistribution and adaptation rights, file size, mesh complexity, and mobile rendering cost. The heart-only GLB must not be presented as a full-body model.

## Educational use

Cardio Atlas is an educational reference, not a medical device. Its models and explanations are simplified learning materials and are not intended for diagnosis, treatment, patient-specific measurement or clinical decision-making.

## Repository

[ram1234598766-dotcom/Heart](https://github.com/ram1234598766-dotcom/Heart)
