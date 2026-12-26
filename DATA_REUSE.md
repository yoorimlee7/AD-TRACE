# AD-TRACE — Data reuse and attribution

**Project:** AD-TRACE Project: From Pathogenesis to Therapeutic Exploration (BCSC Term 2)  
**Purpose:** Noncommercial academic research, education and reproducibility.  
**Terms checked:** 26 December 2026.

## Source and permission

The Allen Institute's published Terms of Use expressly allow noncommercial research copying, distribution, public display and derivative works, subject to the terms and citation requirements. The SEA-AD public data portal provides the donor metadata, quantitative neuropathology, processed single-nucleus profiles and spatial resources used in this package. The prepared data here are reorganizations, subsets and secondary analyses of those public releases. They are not presented as original biological measurements acquired by the AD-TRACE team.

- [Allen Institute Terms of Use](https://alleninstitute.org/legal/terms-of-use), License and Freedom to Innovate sections (updated 23 October 2026)
- [Allen Institute Citation Policy](https://alleninstitute.org/legal/citation-policy)
- [SEA-AD public data and downloads](https://brain-map.org/consortia/sea-ad/our-data) (accessed 24 December 2026)
- [SEA-AD public AWS registry and source license](https://registry.opendata.aws/allen-sea-ad-atlas/)
- [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), User-generated content: public repositories may be viewed and forked.

This release identifies the source rights and the general permission for noncommercial reuse. SEA-AD also specifies applicable external partner terms; this document does not certify every possible partner agreement or grant additional rights. No controlled-access raw sequencing, private records, or unpublished data obtained through a separate restricted-access agreement are included. If separately supplied restrictions apply to any source, they continue to govern the corresponding material. Source rights remain with their providers. Do not imply that making a derived dataset transfers ownership of the original material, and do not apply a conflicting blanket license to all content. Publicly released research donor codes are retained for reproducibility; do not attempt to identify donors or add identifying information.

## Citation

Cite both the original publication and the specific SEA-AD datasets listed in [DATA_SOURCE_CATALOG.csv](DATA_SOURCE_CATALOG.csv), including release and access dates where available.

- Gabitto, M. I., Travaglini, K. J., Rachleff, V. M., et al. (2024). Integrated multimodal cell atlas of Alzheimer's disease. *Nature Neuroscience, 27*, 2366–2383. https://doi.org/10.1038/s41593-024-01774-5
- Multiregional single-cell profiling reveals shared and specialized cellular vulnerability in Alzheimer's disease (2026, bioRxiv preprint). https://doi.org/10.64898/2026.07.01.734821
- AD-TRACE Project (2026). Curated secondary dataset and exploratory atlas data, Public Data Package v0.2. Cite the original source in addition to this project.

For methods and limitations, see [ANALYSIS_METHODS.md](ANALYSIS_METHODS.md) and [DATA_SOURCES.md](DATA_SOURCES.md).

## Release scope

The release contains the prepared public Master workbook, field definitions, coverage, the already constructed Level 3A research input, Level 3B selected spatial inputs (not complete original AnnData files), and the data currently displayed by website v12. The outputs are exploratory; final team-integrated analysis results and additional team notebooks are not included. The larger MTG prepared cell input is split into five ordinary Parquet files; every retained row and column are preserved. The Level 3A cohort table excludes the internal owner field. No new analysis or biological imputation was performed.
