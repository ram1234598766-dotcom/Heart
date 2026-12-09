# Whole-body anatomy assets and licensing

This project is expanding from the existing interactive heart viewer into a whole-body anatomy learning site. Keep source models and app code licensing distinct.

## Candidate anatomical datasets

- **BodyParts3D — The Database Center for Life Science (DBCLS)**. The provider's current license page states CC BY 4.0 and requires this attribution: “BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International.” License/source: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- **Z-Anatomy — The libre 3D atlas of anatomy**. The project states CC BY-SA 4.0, requires attribution, and requires adaptations of its content to be shared under the same license. Source/license: https://github.com/Z-Anatomy/Models-of-human-anatomy

## Integration requirements

- Record exact source, version/revision, original author/attribution, license, modifications, and source URL for every model asset.
- Do not apply the app's code license to anatomy data. Preserve each asset's own license.
- Prefer independently sourced male and female reference models; do not imply that one model represents all bodies.
- Optimize models for web delivery, but retain source files and a reproducible conversion workflow outside the Git history when assets are large.
- Keep model loading optional and lazy; provide a text-based anatomy index if a model cannot load.
- Present the viewer as educational reference material, not diagnostic or patient-specific anatomy.

## Current implementation status

The repository currently includes the heart-focused GLB viewer and heart structure catalog. Whole-body male/female model assets have not yet been imported or wired into the viewer. Do not label the whole-body viewer as complete until licensed model files, their manifest, and functional model selection are present.

## License references

- BodyParts3D license: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- Z-Anatomy license and attribution: https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/License.txt
- Creative Commons Attribution 4.0: https://creativecommons.org/licenses/by/4.0/
- Creative Commons Attribution-ShareAlike 4.0: https://creativecommons.org/licenses/by-sa/4.0/
