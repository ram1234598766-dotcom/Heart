# Pinned body-atlas manifest inventory

This inventory was read directly from the upstream JSON manifests at Anatria3D commit `7830e3eb02851a94fb310ed523e3966cb2aab833`. The first male skeletal GLB has now been vendored byte-for-byte; it is not yet connected to the viewer. The remaining atlas files are not vendored.

## Male atlas

- Manifest: `public/anatomy/manifest.json`
- Profile: male whole-body atlas
- Manifest licence: CC BY-SA 4.0
- Structures: 3,478
- System groups: 12
- GLB files referenced by the manifest: 13

| Manifest system | Structures |
|---|---:|
| Articular | 353 |
| Cardiovascular | 640 |
| Digestive | 47 |
| Endocrine | 10 |
| Lymphatic | 142 |
| Muscular | 1,110 |
| Nervous | 525 |
| Regional | 256 |
| Renal | 8 |
| Reproductive | 14 |
| Respiratory | 38 |
| Skeletal | 335 |

Exact referenced file names:

- `articular_male.glb`
- `cardiovascular_male.glb`
- `digestive_male.glb`
- `endocrine_male.glb`
- `lymphatic_male.glb`
- `muscular_male.glb`
- `nervous_male.glb`
- `regional_male.glb`
- `renal_male.glb`
- `reproductive_male.glb`
- `respiratory_male.glb`
- `skeletal_male.glb`
- `visceral_male.glb`

The manifest groups 3,478 structures into 12 systems while referencing 13 mesh files; do not assume a one-to-one mapping between those counts. Validate each organ's `mesh_file` and `node` against the actual GLB before enabling selection.

## Female atlas

- Manifest: `public/anatomy/manifest_female.json`
- Profile: trunk only (spine, abdominal organs, pelvis and breast)
- Manifest licence: CC BY 4.0
- Structures: 264
- System groups: 7
- GLB files referenced: 7

| Manifest system | Structures |
|---|---:|
| Cardiovascular | 60 |
| Digestive | 50 |
| Integumentary | 16 |
| Lymphatic | 5 |
| Renal | 58 |
| Reproductive | 36 |
| Skeletal | 39 |

Exact referenced file names:

- `cardiovascular_female.glb`
- `digestive_female.glb`
- `integumentary_female.glb`
- `lymphatic_female.glb`
- `renal_female.glb`
- `reproductive_female.glb`
- `skeletal_female.glb`

This is not a complete female body atlas. It has no female head or limb model. The app must not present those regions as available 3D anatomy or substitute male geometry.

## Import progress

| Asset | State |
|---|---|
| `skeletal_male.glb` | Vendored; 2,823,900 bytes; 335 manifest-linked nodes; upstream Git blob SHA `97085e2979cfe6fabc8d0b864d7e94b05f314e60`. |
| `respiratory_male.glb` | Vendored; 585,232 bytes; 34 manifest-linked structures and one additional unindexed GLB node; upstream Git blob SHA `ad5205652b415af92bd05b805781039d82dceebc`. |
| `endocrine_male.glb` | Vendored; 39,824 bytes; 6 manifest-linked nodes; upstream Git blob SHA `7c45c35e90ac49f2224725f186bbb57616a46fd5`. |
| `renal_male.glb` | Vendored; 59,040 bytes; 8 manifest-linked nodes; upstream Git blob SHA `6cfb98a5caae58094b7010159a74b1b3fefbbded`. |
| Male manifest | Vendored unchanged at `public/anatomy/anatria3d/male/manifest.json`. |
| Male asset notice and licence | Vendored at `public/anatomy/anatria3d/male/NOTICE` and `LICENSE`. |
| Other male and all female GLBs | Not yet vendored. |
| Runtime model loading / selection | Implemented for the four imported male systems; models load on demand and only manifest-indexed structures are selectable. |

The four imported meshes are separate system assets, not a complete body scene. The respiratory GLB includes one extra node that is not indexed by the source manifest; it is not exposed as a selectable structure. The manifest is preserved unchanged; mesh filenames resolve relative to the atlas asset directory in this repository.

## Integration constraints

1. Keep male and female manifests, mesh files, attribution and licence records separate.
2. Load a system's GLB only when requested; do not fetch all 37 MB at initial page load.
3. Before import, record source byte length and SHA-256 for every file at the pinned revision.
4. Parse the GLB node hierarchy and assert every manifest `mesh_file` + `node` reference exists. Fail closed on missing nodes.
5. Build a small metadata index from the selected profile and system; do not eagerly decode all mesh geometry to populate a list.
6. On profile/system changes, cancel stale requests and dispose evicted geometries, materials and textures.
7. Measure network bytes, parse time, decoded geometry counts, GPU resource use and frame time on a constrained Android device.
8. Keep the existing heart viewer as the initial experience until the body-model import passes asset, licence, memory and usability checks.

## Source references

- [Pinned upstream revision](https://github.com/Nurkan1/Anatria-3D/tree/7830e3eb02851a94fb310ed523e3966cb2aab833)
- [Male manifest](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/manifest.json)
- [Female manifest](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/manifest_female.json)
- [Asset NOTICE](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/NOTICE)

**Verification status:** both upstream manifests were retrieved and parsed. The male skeletal GLB was transferred into the repository and its Git blob SHA matches upstream; its GLB v2 header and declared byte length were checked. Other GLBs, manifest-to-node references, runtime rendering, and performance have not yet been verified.
