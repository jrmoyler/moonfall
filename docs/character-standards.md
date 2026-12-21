# Character standards

Numeric limits for every shipped character GLB. `character-audit.mjs` measures them and `character-standards-test.js` asserts them. Primary means the vendor or standards body published the number. A project choice is our own number, with the reason stated.

| # | Criterion | Limit | Basis |
|---|---|---|---|
| 1 | LOD0 triangles, dressed mage (body, hat, mantle) or Warden body | 30,000 or fewer | Secondary: [Overwatch hero budget](https://www.gosugamers.net/overwatch/news/35188-interesting-insight-into-overwatch-tech-art). Below the primary [Khronos 3D Commerce](https://github.com/mlimper/3DC-Asset-Creation/blob/main/asset-creation-guidelines/full-version/sec99_PublishingTargets/PublishingTargets.md) multi-item web target of 40,000 |
| 2 | LOD1 and LOD2 size | 55% and 30% of LOD0 or fewer | Primary: [Windows Mixed Reality](https://learn.microsoft.com/en-us/windows/mixed-reality/distribute/creating-3d-models-for-use-in-the-windows-mixed-reality-home) halves each step (10,000, 5,000, 2,500). [Dota 2](https://www.dota2.com/workshop/requirements/invoker) asks for 40% at LOD1. The 5 point tolerance is a project choice |
| 3 | Materials per GLB | 2 or fewer | Primary: [Unity character guide](https://docs.unity3d.com/2020.2/Documentation/Manual/ModelingOptimizedCharacters.html), two to three per character |
| 4 | Draw calls per dressed mage body, one LOD | 4 or fewer | Primary: Khronos 3D Commerce multi-item web target, under 5 |
| 5 | Texture side | 2,048 or fewer | Primary: Khronos 3D Commerce single-item target |
| 6 | Influences per vertex; weight sum | 4 or fewer; exactly 1 | Primary: [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) and Unity character guide |
| 7 | Degenerate triangles | 0 | Primary: glTF 2.0 (should not contain them) |
| 8 | Normals off unit length by over 3% | 0 | glTF 2.0 requires unit normals. The tolerance covers 8-bit storage and is a project choice |
| 9 | Non-metal reflectance under 30 sRGB | 1% of area or less | Primary limit: [Adobe PBR guide](https://www.adobe.com/learn/substance-3d-designer/web/the-pbr-guide-part-2), darks not under 30 to 50. The 1% is a project choice |
| 10 | Non-metal reflectance over 243 sRGB | 0.1% of area or less | Primary limit: [Unity Material Validator](https://docs.unity3d.com/2020.1/Documentation/Manual/MaterialValidator.html). The 0.1% is a project choice |
| 11 | Metal reflectance under 180 sRGB | 5% of metal area or less | Primary limit: Adobe PBR guide, metals 180 to 255. The 5% leaves room for baked grime and is a project choice |
| 12 | Median texel density, mages and outfits | 256 px/m or more | Primary: [Maxon](https://help.maxon.net/c4d/en-us/Content/html/Texel_Density.html), 2.56 px/cm for top-down games |
| 13 | Median texel density, Wardens | 88 px/m or more | Project choice: the camera draws 88 px per world unit at 1080p, so this is one texel per pixel |
| 14 | UV stretch, 95th percentile | 4 or less | Project choice. No published limit found |
| 15 | Area without UVs or texture; missing base, normal or ORM map | 1% or less; none | Project choice, from the complete PBR set in the Khronos guide |
| 16 | Value above the waist over value near the feet | 1.15 or more | Rule: [Valve character art guide](https://support.steampowered.com/kb/8700-SJKN-4322), dark feet to light head. The number is a project choice |
| 17 | Silhouette overlap of any two mages at game camera | 0.90 or less | Rule: [Valve](https://support.steampowered.com/kb/9334-YDXV-8590), identify by silhouette from above. The number is a project choice |
| 18 | Edges shared by three or more faces | 1.5% or less | Project choice |
| 19 | Total character payload | 23,514,634 bytes or less | Project budget: 15% over the original 20,447,508 |

## Known gaps

- `mage02` has a 95th percentile UV stretch near 11 against a limit of 4. Its source sculpt uses narrow hair and cloth cards. The test caps it at 12 so it cannot get worse.
- Wardens reach 148, 270 and 165 px/m. Drake and wraith miss the 256 px/m Maxon figure and meet only the project floor in row 13.
- The mage head and arm atlases come from 512 px sources with 97 to 182 px/m of native detail. The larger median comes from the tiling trim sheet.
- Joint loop counts are not measured. The commonly quoted three loops per joint has only [forum support](https://polycount.com/discussion/comment/827815).
- The Valve pages could not be opened in full during this work, so rows 16 and 17 rest on a summary of them.
