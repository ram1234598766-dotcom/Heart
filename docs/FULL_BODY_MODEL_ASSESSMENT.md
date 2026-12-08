# Full-body anatomy asset assessment

## Decision

**Candidate selected for a future integration spike:** the anatomical mesh exports in [Anatria3D](https://github.com/Nurkan1/Anatria-3D), pinned to source revision [7830e3eb02851a94fb310ed523e3966cb2aab833](https://github.com/Nurkan1/Anatria-3D/tree/7830e3eb02851a94fb310ed523e3966cb2aab833).

This is a source assessment, not an integration. No Anatria3D body meshes or manifest files have been copied into Cardio Atlas, and the current body panel remains a schematic.

## What the pinned source actually provides

The source README and notices describe two separate anatomical datasets:

| Dataset | Coverage | Structures | Reported geometry size | Asset licence |
|---|---|---:|---:|---|
| Male atlas | Whole body, across anatomical systems | 3,478 | 8.6 million polygons; 37 MB across thirteen per-system GLBs | CC BY-SA 4.0 |
| Female atlas | Trunk only: spine, abdominal organs, pelvis and breast | 264 | 5.3 MB across seven per-system GLBs | CC BY 4.0 |

**Important coverage limitation:** the female dataset is not a whole-body female model. The source project explicitly states that an open female whole-body dataset is not available in its current asset collection. The application must not label this female trunk as a complete female body or silently substitute the male limbs/head.

The reported asset sizes are source-project figures, not a measurement of Cardio Atlas downloads, decoded memory, GPU memory or mobile frame time. Those must be measured in our own integration spike.

## Licence and attribution boundary

The two datasets must remain separately identified and separately attributed:

- **Male:** Z-Anatomy meshes derived from BodyParts3D / DBCLS. The Anatria3D source describes its adapted male atlas as CC BY-SA 4.0. Preserve the upstream attribution chain, source revision, licence link and a notice describing Cardio Atlas changes.
- **Female trunk:** NIH Human Reference Atlas-derived material, described by the source project as CC BY 4.0. Preserve its distinct attribution and licence.
- **Application code:** Anatria3D's application code has a separate Business Source License 1.1. This assessment concerns the separately licensed anatomy assets only. Do not copy Anatria3D application source code into Cardio Atlas as part of an asset integration.

Do not merge the male CC BY-SA geometry and female CC BY geometry into one derived model or one combined licensed manifest. Keep their files, metadata, notices and provenance separate. A UI may present a common anatomical browser, but the underlying asset records and attribution must retain their distinct licences.

Required upstream references:

- [Pinned Anatria3D source revision](https://github.com/Nurkan1/Anatria-3D/tree/7830e3eb02851a94fb310ed523e3966cb2aab833)
- [Anatria3D README at the pinned revision](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/README.md)
- [Anatomy asset NOTICE](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/NOTICE)
- [Third-party notices](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/THIRD-PARTY-NOTICES.txt)
- [Male anatomy manifest](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/manifest.json)
- [Female anatomy manifest](https://github.com/Nurkan1/Anatria-3D/blob/7830e3eb02851a94fb310ed523e3966cb2aab833/public/anatomy/manifest_female.json)

## Integration architecture

The source's per-system GLB split is a strong fit for the low-memory requirement. Do not download or decode the entire atlas on initial page load.

1. **Lazy-load by system.** Fetch only the selected system's GLB after the user opens that system. Keep the heart-only viewer as the default initial experience.
2. **Keep the two atlases separate.** Select male whole-body or female trunk as distinct model profiles. Do not create a fictional complete female body.
3. **Preserve per-structure identity.** Use the upstream manifest's stable organ IDs and node names as the source of selectable mesh metadata. Validate every manifest node against its GLB before shipping.
4. **Dispose on mode changes.** When the user leaves body mode or switches atlas/system, dispose unused geometries, materials and textures. Avoid retaining both full atlases in GPU memory.
5. **Use a bounded cache.** Retain only a small number of recently used system assets; evict and dispose least-recently-used assets when the memory budget is reached.
6. **Respect reduced motion and low-power devices.** Keep demand-based rendering where practical, cap device pixel ratio, avoid real-time shadows and environment maps, and provide a non-WebGL explanatory fallback.
7. **Measure before broad release.** Record download bytes, decoded mesh count, triangle count, parse time, first-visible time, JS heap where available, GPU resource counts where available, and frame-time samples on desktop and constrained Android hardware.
8. **Never imply clinical completeness.** Show profile coverage accurately, identify missing regions, and retain the educational / non-diagnostic disclaimer.

## Acceptance gates before importing assets

- [ ] Verify the pinned source commit and retrieve the actual asset files from that revision.
- [ ] Verify checksums and file sizes against source reports; retain the source notices verbatim where required.
- [ ] Parse both manifests and validate every referenced GLB and node name.
- [ ] Build a Cardio Atlas asset inventory with per-file bytes, structures, meshes, vertices and triangles.
- [ ] Confirm no female head or limb model is presented as available.
- [ ] Confirm the CC BY-SA male and CC BY female assets remain separate in files and attribution.
- [ ] Test lazy loading, cancellation, cache eviction and GPU disposal.
- [ ] Measure performance on a low-memory Android device before enabling the model by default.
- [ ] Add selectable structure details only when the source metadata supports them; do not infer anatomy from mesh names alone.

## Current Cardio Atlas status

- The 3D heart viewer remains the only connected 3D anatomy viewer.
- The full-body panel remains an illustrative SVG region selector with system and region explanations.
- No full-body model has been imported, bundled, or deployed.
- This assessment does not establish that any integration or runtime performance test has passed.
