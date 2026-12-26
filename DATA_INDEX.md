# AD-TRACE public data release v0.2

**From Pathogenesis to Therapeutic Exploration**  
26 December 2026 · Website v12 · Prepared research inputs and exploratory results.

This archive collects the public-source data that have already been curated for the project. It includes research inputs as well as the already displayed aggregate results. It does not claim to be the final team-integrated analysis. The original controlled-access sequencing data and redundant raw source downloads are not included; the specific public source links are provided separately. Use, distribution and adaptation for noncommercial research are permitted under the general Allen Institute terms, subject to applicable partner conditions and citation requirements (see [DATA_REUSE.md](DATA_REUSE.md)).

## File index

| File | Type | Description |
| --- | --- | --- |
| [AD-TRACE_Master_Dataset_v0.1_Public.xlsx](AD-TRACE_Master_Dataset_v0.1_Public.xlsx) | curated research input | AD-TRACE curated donor-linked pathology workbook from openly released SEA-AD donor metadata and quantitative neuropathology. All research variables retained, including APOE; internal responsibility column excluded in this existing public version. |
| [AD-TRACE_Data_Dictionary_v0.1_Public.csv](AD-TRACE_Data_Dictionary_v0.1_Public.csv) | metadata / aggregate coverage | 55 field definitions of the public workbook, including research variables and provenance fields. |
| [AD-TRACE_Level1_Level2_Coverage_v0.1.csv](AD-TRACE_Level1_Level2_Coverage_v0.1.csv) | metadata / aggregate coverage | Measurement availability and group-level valid/missing counts in Grey matter and Fine ROI. |
| [AD-TRACE_Integrated_Atlas_Data_v12.json](AD-TRACE_Integrated_Atlas_Data_v12.json) | published-view snapshot | Regional median, IQR, valid n and rank-biserial effect values used by the integrated Pathology Atlas. |
| [AD-TRACE_Integrated_Atlas_Summary_v12.csv](AD-TRACE_Integrated_Atlas_Summary_v12.csv) | published-view aggregate | 35 region-marker combinations and six group summaries; clinical groups and ADNC stages are distinct. |
| [AD-TRACE_Integrated_Atlas_Effect_Size_v12.csv](AD-TRACE_Integrated_Atlas_Effect_Size_v12.csv) | published-view aggregate | AD vs Control descriptive effect sizes, not inferential p-values. |
| [AD-TRACE_HIP_Atlas_Data_v12.json](AD-TRACE_HIP_Atlas_Data_v12.json) | published-view snapshot | Exact exploratory HIP dashboard payload, including aggregate tables, histogram data and the existing sampled spatial display payload (not full source). |
| [AD-TRACE_HIP_Pathology_Results_v12.csv](AD-TRACE_HIP_Pathology_Results_v12.csv) | published-view exploratory aggregate | Exploratory HIP pathology statistics for Grey matter and 14 ROI, including confidence intervals and multiple-testing outputs as shown on the current page. |
| [AD-TRACE_HIP_Cell_Composition_v12.csv](AD-TRACE_HIP_Cell_Composition_v12.csv) | published-view exploratory aggregate | Exploratory donor-level pseudobulk group summaries of class and subclass composition; not individual-donor rows. |
| [AD-TRACE_HIP_Gene_Expression_v12.csv](AD-TRACE_HIP_Gene_Expression_v12.csv) | published-view exploratory aggregate | Exploratory HIP candidate gene expression comparisons, group medians and test outputs; not individual-donor expression. |
| [AD-TRACE_HIP_Pathology_Expression_Associations_v12.csv](AD-TRACE_HIP_Pathology_Expression_Associations_v12.csv) | published-view exploratory aggregate | Exploratory same-donor same-region associations summarized by group; no donor identifiers. |
| [AD-TRACE_HIP_Spatial_Summary_v12.csv](AD-TRACE_HIP_Spatial_Summary_v12.csv) | published-view exploratory aggregate | HIP reference map cell-type/gene source-X summaries; no clinical grouping or patient-specific coordinates. |
| [AD-TRACE_Level3A_Coverage_v1.0.csv](AD-TRACE_Level3A_Coverage_v1.0.csv) | aggregate coverage | Available region, library preparation and clinical-group cohort counts; not final analysis results. |
| [AD-TRACE_Level3B_Coverage_v1.0.csv](AD-TRACE_Level3B_Coverage_v1.0.csv) | aggregate coverage | Spatial transcriptomics inventory and QC counts for HIP, MEC and MTG; not final group comparisons. |
| [AD-TRACE_Level3A_Master_v1.0_Public.zip](AD-TRACE_Level3A_Master_v1.0_Public.zip) | curated research input | Public-source donor-level pseudobulk cohort, composition and expression for 6 regions and 20 candidate genes. Only the internal owner field was removed; no biological values changed. |
| [AD-TRACE_Level3B_HIP_v1.0.zip](AD-TRACE_Level3B_HIP_v1.0.zip) | curated spatial reference input | HIP selected spatial coordinates, cell labels and six genes, with source/QC manifest. No donor IDs supplied; reference-only, not Control/AD comparison. |
| [AD-TRACE_Level3B_MEC_v1.0.zip](AD-TRACE_Level3B_MEC_v1.0.zip) | curated spatial reference input | MEC selected spatial coordinates, cell labels and six genes, with source/QC manifest. No donor IDs supplied; reference-only, not Control/AD comparison. |
| [AD-TRACE_Level3B_MTG_Manifest_v1.0.json](AD-TRACE_Level3B_MTG_Manifest_v1.0.json) | curated spatial input metadata | Existing MTG QC, source provenance or public-source donor metadata; retained without changes. |
| [AD-TRACE_Level3B_MTG_Map_QC_v1.0.csv](AD-TRACE_Level3B_MTG_Map_QC_v1.0.csv) | curated spatial input metadata | Existing MTG QC, source provenance or public-source donor metadata; retained without changes. |
| [AD-TRACE_Level3B_MTG_Donor_Metadata_v1.0.csv](AD-TRACE_Level3B_MTG_Donor_Metadata_v1.0.csv) | curated spatial input metadata | Existing MTG QC, source provenance or public-source donor metadata; retained without changes. |
| [AD-TRACE_Level3B_MTG_Cells_v1.0_Part01.parquet](AD-TRACE_Level3B_MTG_Cells_v1.0_Part01.parquet) | curated spatial input | QC-retained spatial cells, part 1, 300,000 rows; source measurement scale preserved. |
| [AD-TRACE_Level3B_MTG_Cells_v1.0_Part02.parquet](AD-TRACE_Level3B_MTG_Cells_v1.0_Part02.parquet) | curated spatial input | QC-retained spatial cells, part 2, 300,000 rows; source measurement scale preserved. |
| [AD-TRACE_Level3B_MTG_Cells_v1.0_Part03.parquet](AD-TRACE_Level3B_MTG_Cells_v1.0_Part03.parquet) | curated spatial input | QC-retained spatial cells, part 3, 300,000 rows; source measurement scale preserved. |
| [AD-TRACE_Level3B_MTG_Cells_v1.0_Part04.parquet](AD-TRACE_Level3B_MTG_Cells_v1.0_Part04.parquet) | curated spatial input | QC-retained spatial cells, part 4, 300,000 rows; source measurement scale preserved. |
| [AD-TRACE_Level3B_MTG_Cells_v1.0_Part05.parquet](AD-TRACE_Level3B_MTG_Cells_v1.0_Part05.parquet) | curated spatial input | QC-retained spatial cells, part 5, 218,255 rows; source measurement scale preserved. |
| [AD-TRACE_Level3B_MTG_Parts_Index.json](AD-TRACE_Level3B_MTG_Parts_Index.json) | part index | Reassembly instructions for MTG spatial inputs, split to satisfy browser upload limit. |
| [DATA_SOURCE_CATALOG.csv](DATA_SOURCE_CATALOG.csv) | provenance | Download paths for the original public datasets used to reconstruct the research inputs. Source data access is distinct from unrestricted licensing. |
| [DATA_REUSE.md](DATA_REUSE.md) | reuse documentation | Attribution, noncommercial permission, continuing partner terms and release scope. |
| [ANALYSIS_METHODS.md](ANALYSIS_METHODS.md) | method documentation | Existing v12 analysis method, assumptions and limitations. |
| [DATA_SOURCES.md](DATA_SOURCES.md) | source documentation | Attribution and technical provenance for the website and data. |


## How to upload and use

- Extract this outer ZIP once. Upload its contents to the AD-TRACE repository root, keeping the individual Level 3A and Level 3B ZIPs zipped. The already-uploaded unchanged Master workbook need not be uploaded again.
- Each enclosed file fits GitHub's browser upload limit of 25 MiB. The five MTG Parquet parts are independent readable files; concatenate as described in the parts index for analysis.
- Keep the current website HTML, CSS, JS and brain assets. These data files do not change the website's existing navigation or automatically add new download links.
- Clinical groups and ADNC categories are different. HIP/MEC spatial coordinates are reference-only, not clinical-group or patient-specific 3D maps. MTG QC and group limitations remain documented. Missing data remain missing, not zero.
- All data values were retained from the prepared inputs. The Level 3A owner column alone was removed, and MTG rows were partitioned without modifying values. Do not treat exploratory statistics as final or assume cross-sectional data represent individual longitudinal progression.
- [DATA_MANIFEST.json](DATA_MANIFEST.json) records SHA-256 checksums.
