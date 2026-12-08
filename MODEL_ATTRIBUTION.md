# Heart model attribution and licences

## React explorer model — `public/models/heart-detailed.glb`

This is a curated 39-mesh subset of the male cardiovascular atlas published by Anatria3D at the pinned source revision below. It contains selected chambers, valve leaflets, papillary muscles, proximal great vessels, coronary branches, cardiac veins, and pulmonary veins.

**Required attribution chain**

1. **BodyParts3D** — “BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.” Source: [DBCLS licence page](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html). The current DBCLS archive licence is CC BY 4.0.
2. **Z-Anatomy** — Z-Anatomy EI, derived from BodyParts3D; 3D models and anatomy by Kousaku Okubo, Gauthier Kervyn, Colline Brassard, and Christophe Céleste. [Z-Anatomy](https://www.z-anatomy.com/) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
3. **Anatria3D adaptation** — Nurdzhan Kerimov / Digital Rose. The source cardiovascular model is an adaptation of the Z-Anatomy model, exported as Draco-compressed glTF with stable anatomy identifiers. [Pinned source model](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/cardiovascular_male.glb) · [source asset notice](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/NOTICE).
4. **Cardio Atlas adaptation** — selected 39 heart and proximal-vessel meshes, repacked the existing Draco buffer views, preserved mesh geometry and node transforms, and attached stable structure IDs and anatomy labels. This selected model and its derived structure catalogue remain under **CC BY-SA 4.0**.

**Model licence:** [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). You may share and adapt the model under those terms, provide attribution and indicate changes, and distribute adaptations under the same licence. The licence applies to this model asset and model-derived anatomy data, not automatically to the unrelated application source code.

**Source revision:** `7830e3eb02851a94fb310ed523e3966cb2aab833`  
**Source file:** `public/anatomy/cardiovascular_male.glb` (7,217,588 bytes)  
**Cardio Atlas file:** `public/models/heart-detailed.glb` (605,152 bytes)  
**Cardio Atlas selection:** 39 mesh nodes, 133,762 vertices, 264,494 triangles, 39 Draco buffer views.

The GLB geometry was not reshaped or simplified by Cardio Atlas; the file was filtered to the selected nodes, and metadata was added to support stable picking. Its colours are illustrative and are applied by the viewer.

## Self-hosted Draco decoder — `public/draco/`

The compressed GLB is decoded locally using the Draco decoder files distributed with [Three.js r160](https://github.com/mrdoob/three.js/tree/r160/examples/jsm/libs/draco), from the [Google Draco](https://github.com/google/draco) project. The decoder implementation is under the Apache License 2.0; the Three.js distribution is under the MIT License. The corresponding notices are retained as `public/draco/LICENSE-APACHE-2.0.txt` and `public/draco/LICENSE-THREE-MIT.txt`. These decoder licences are independent of the CC BY-SA 4.0 anatomy model licence.

## What is and is not represented

The subset includes both atria and ventricles; all three aortic and all three pulmonary valve leaflets; two tricuspid leaflets and the posterior mitral leaflet; four selected papillary muscles; the aorta and arch; pulmonary trunk and proximal pulmonary arteries; superior vena cava and thoracic inferior vena cava; four pulmonary veins; selected coronary artery branches; and selected cardiac veins.

It is not a complete heart model. The anterior tricuspid leaflet and anterior mitral leaflet are absent, papillary muscles and vessel branches are selectively represented, the abdominal IVC is omitted, and the conduction system and a complete interventricular septum are not selectable in this asset. It is a simplified adult male anatomical reference, not a patient-specific model, and has not been clinically validated for diagnosis, treatment, or measurement.

## Legacy homepage model — `index.html`

The existing non-React homepage still references the separate OrganUI Heart model at [pinned revision c72ce6654ff8e282942f97750d3104f55ef4fc3d](https://github.com/organui/heart-3d/tree/c72ce6654ff8e282942f97750d3104f55ef4fc3d/public/models). That asset is a BodyParts3D 4.0 subset distributed under CC BY 4.0 and must retain its separate DBCLS attribution. The React preview uses the heart-only CC BY-SA 4.0 asset above.

DBCLS and the Z-Anatomy authors do not endorse Cardio Atlas. The project is for education and is not a medical device.
