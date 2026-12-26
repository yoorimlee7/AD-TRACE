# AD-TRACE Project — Data sources and attribution

**From Pathogenesis to Therapeutic Exploration** · BCSC Term 2

This educational, noncommercial research project provides an exploratory visualization of publicly released human brain research data. Results are independent secondary analyses, not clinical guidance or a validation of treatment effects.

## SEA-AD data

Seattle Alzheimer's Disease Brain Cell Atlas (SEA-AD), Allen Institute, University of Washington, and collaborating institutions.

- [SEA-AD data and downloads](https://brain-map.org/consortia/sea-ad/our-data)
- [SEA-AD public datasets on AWS](https://registry.opendata.aws/allen-sea-ad-atlas/) (accessed December 24, 2026).
- Levels 1–2: SEA-AD Quantitative Neuropathology Summary Data — All Regions and Donor Metadata (2026 release).
- Level 3A: SEA-AD Multiregion 2026 processed RNA-seq data (2026-06-22 release), donor-level pseudobulk analysis.
- Level 3B: [hippocampal spatial reference, 1444211893_HPF_mapped.h5ad](https://sea-ad-spatial-transcriptomics.s3.amazonaws.com/hippocampus/combined_anndata_object/1444211893_HPF_mapped.h5ad). The display contains a subset of the released spatial records (six genes; coordinates quantized for visualization), not a registered 3D patient reconstruction.
- Data use is subject to the [Allen Institute Terms of Use](https://alleninstitute.org/legal/terms-of-use), [Citation Policy](https://alleninstitute.org/legal/citation-policy), and any applicable external partner terms. Rights in the source datasets remain with their respective providers. No controlled-access raw sequencing data is included.

### Primary research references

- Gabitto, M. I., et al. (2024). Integrated multimodal cell atlas of Alzheimer's disease. *Nature Neuroscience, 27*, 2366–2383. https://doi.org/10.1038/s41593-024-01774-5
- Travaglini, K. J., Gabitto, M. I., Ding, Y., et al. (2026). Multiregional single-cell profiling reveals shared and specialized cellular vulnerability in Alzheimer's disease. *bioRxiv* (preprint). https://doi.org/10.64898/2026.07.01.734821

These publications document the SEA-AD research resource; they do not establish the validity of the independent AD-TRACE analyses.

## AD-TRACE curated dataset and integrated map

The AD-TRACE Master Dataset joins the publicly released SEA-AD Donor Metadata and Quantitative Neuropathology Summary Data by Donor ID. It preserves the research fields (including APOE genotype); the team assignment column is excluded. The workbook includes 587 Grey matter records across 7 regions and 2,160 fine-ROI records. Empty cells remain missing. The integrated map uses valid per-region, per-group medians (IQR and donor count) for the five quantitative markers. Clinical groups and ADNC categories are distinct. Rank-biserial r is calculated as the difference in the proportions of AD–Control pairs with AD greater versus less; ties contribute zero. The map is descriptive and has no inferential p-value claims. The schematic surface overlay uses the same uploaded Nevit Dilmen STL as the decorative homepage brain (cropped, reoriented, centered and normalized). Five approximate display zones (DFC, STG, MTG, V1C and ESOC) receive vertex colors from the regional summaries. The visual edges are feathered; these interpolated colors are not interpolated biological measurements or anatomical parcel boundaries. No FreeSurfer segmentation is used in this display. HIP and MEC are fixed-size internal reference symbols, not reconstructed structures. The geometry of these colored areas is illustrative, does not encode the measured extent or boundary of pathology, and uses no registered atlas segmentation. Identical values are mirrored for display because regional summaries are not hemisphere-specific. For median displays, the fixed per-marker color scale is an inverse-hyperbolic-sine (asinh) transformation with a fixed 0–maximum domain across all groups; numeric values and observed medians are unchanged. At fractional slider positions, only the colors of the two bounding ADNC groups are blended; the displayed numeric values are the two observed group medians and counts, not interpolated measurements. Unmapped mesh is translucent cyan-teal context and does not indicate absence of pathology. The glass-like physically based rendering, neutral rear-facing reference surface and region opacity are visual styling, not measured transparency, reconstructed internal anatomy or pathology extent. The color represents the selected metric only; a high value does not imply greater disease severity for every marker. It does not contain donor-level records. The Allen Institute terms allow noncommercial research distribution and derivative works. Public-source research data are retained in the curated workbook; applicable external partner terms continue to govern reuse. See [DATA_REUSE.md](DATA_REUSE.md) for the permission and citation basis.

## Anatomical reference geometry

- BigBrain project, [BigBrain Hippocampus Segmentation, version 1.0](https://portal.conp.ca/dataset?id=projects%2FBigBrain_Hippocampus_Segmentation). The hippocampal reference surface is derived from the [2015 BigBrain release](https://bigbrain-ftp.loris.ca/bigbrain-ftp/BigBrainRelease.2015/Hippocampus_Segmentation/gii/). The surface has been decimated, reoriented, and colored for AD-TRACE; the anatomical geometry is not reconstructed from SEA-AD participants. The adapted BigBrain geometry is distributed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- DeKraker, J., et al. (2020). Hippocampal subfields revealed through unfolding and unsupervised clustering of laminar and morphological features in 3D BigBrain. *NeuroImage*. https://doi.org/10.1016/j.neuroimage.2019.116328
- Amunts, K., et al. (2013). BigBrain: An ultrahigh-resolution 3D human brain model. *Science, 340*, 1472–1475. https://doi.org/10.1126/science.1235381
- Homepage decorative brain and integrated map anatomical reference (region markers are approximate; not segmented anatomy or subject-specific reconstruction): [3DPX-003765 3DModel of Brain by Nevit Dilmen](https://commons.wikimedia.org/wiki/File:3DPX-003765_3DModel_of_Brain_Nevit_Dilmen.stl), adapted for display under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Software

Three.js — copyright three.js authors, [MIT License](https://github.com/mrdoob/three.js/blob/dev/LICENSE).

The website's source and results are not offered under a single blanket license that supersedes the original providers' terms.

## Static reference images

The compatibility images (brain-home-reference.png and brain-atlas-reference.png) are rendered from the same adapted Nevit Dilmen STL, cropped and shaded in Blender; they are distributed under CC BY-SA 3.0. The hip-reference.png image is rendered from the same adapted BigBrain hippocampal geometry under CC BY-NC-SA 4.0. Their lighting, viewpoints and neutral shading are illustrative, not measured tissue properties. The integrated 2D fallback projects the same approximate reference positions and uses live regional summary colors for point markers only; it does not map or infer anatomical parcel boundaries. The HIP static image does not encode pathology values.

For the current analysis workflow and interpretation limits, see [ANALYSIS_METHODS.md](ANALYSIS_METHODS.md). The final code release is planned after the regional analyses have been integrated and verified.
