# Heart model attribution

The 3D anatomy model displayed by Cardio Atlas is the curated BodyParts3D 4.0 subset distributed by OrganUI in its public `organui/heart-3d` project.

**Required credit:** BodyParts3D, © The Database Center for Life Science (DBCLS), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

**Model source:** [OrganUI Heart, pinned source revision](https://github.com/organui/heart-3d/tree/c72ce6654ff8e282942f97750d3104f55ef4fc3d/public/models).

**Model dataset:** BodyParts3D 4.0, retrieved by OrganUI from the official DBCLS archive on 22 September 2026. Runtime GLB size: 2,524,400 bytes. SHA-256: `b80a727d022a4ab07cccf15caccc228eaccb6d69ec0e72923324946ac35a946`.

**Changes made by OrganUI:** selected and grouped source meshes by anatomical concept, triangulated faces, recentered and uniformly scaled the geometry, converted axes from Z-up to Y-up, recomputed smooth normals, applied illustrative colours, and converted OBJ geometry to GLB. This Cardio Atlas implementation loads that published GLB from the pinned source revision; it does not alter the underlying mesh geometry.

The model is a simplified educational reference, not a complete or patient-specific heart. In particular, valves, pulmonary veins, the inferior vena cava, most smaller vessel branches, and conduction tissues are not included as separately selectable meshes. The ventricular wall is one combined mesh. The model and its mappings have not been clinically validated for diagnosis, treatment, measurement, or medical decisions.

The source model's licence is separate from the Cardio Atlas application code. DBCLS does not endorse this project.
