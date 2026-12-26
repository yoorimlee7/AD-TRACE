# AD-TRACE Project — Analysis Protocol & Methods

*From Pathogenesis to Therapeutic Exploration*  
Public methods summary · 26 December 2026 · exploratory analysis

본 문서는 AD-TRACE의 공통 분석 원칙과 현재 공개된 통합·HIP Atlas에서 사용한 자료 및 해석 범위를 설명한다. 영역별 최종 통합 통계와 분석 코드의 최종본은 전체 지역 분석 수합 및 검토 이후 공개할 예정이다. 별도의 실험을 수행하거나 환자별 3D 뇌를 재구성한 연구가 아니다.

## 1. Data acquisition and curation

- Source: Seattle Alzheimer's Disease Brain Cell Atlas (SEA-AD), 공개 Donor Metadata 및 Quantitative Neuropathology Summary Data — All Regions (2026 release).
- 원본 Donor ID를 기준으로 임상·병리 메타데이터와 정량 병리 기록을 연결하고 Grey matter 및 Fine ROI를 구분하였다. 중복·결측·단위를 점검하고 원본 측정값과 연구 변수를 보존하였다. 결측은 미측정 또는 제공되지 않은 값으로 유지하며 관측된 0과 구분한다.
- Master Dataset v0.1: 84명의 고유 기증자, 7개 영역, Grey matter 587개 및 Fine ROI 2,160개 기록. 동일 기증자가 여러 영역에 포함될 수 있으므로 기록 수와 기증자 수는 동일하지 않다.
- Workbook 구조: START (자료의 사용·개요), Master (Grey matter), Fine_ROI (세부 영역), Coverage (자료 확보 범위), Dictionary (변수 정의 및 단위).
- 임상 원본 분류를 기반으로 Control 32명과 AD 23명을 비교한다. 기타/제외 29명은 임상군 비교에는 포함하지 않되 ADNC 기술통계에는 측정값이 있는 경우 포함한다. 유효 n은 영역 및 지표별로 다를 수 있다.
- ADNC의 Not AD, Low, Intermediate, High는 사후 신경병리학적 분류이며 임상 진단과 구분한다. Control은 무병리를 보증하는 분류가 아니다.

## 2. Levels 1–2 — Quantitative neuropathology

| Marker | Measurement |
| --- | --- |
| Aβ (6E10) | Positive area (%) |
| pTau (AT8) | Positive area (%) |
| IBA1 | Positive area (%) |
| GFAP | Positive area (%) |
| NeuN | Positive cells / area (original source unit) |

- Level 1: 기증자 × 뇌 영역 (Grey matter). Level 2: 기증자 × 뇌 영역 × 세부 ROI. 같은 기증자의 여러 영역 또는 ROI를 독립 표본처럼 합산하지 않는다.
- 각 집단의 중앙값, Q1, Q3, IQR 및 범위와 유효 n을 산출한다. 값이 없는 경우 해당 지표에서 제외한다. 해당 집단 중 하나라도 유효 n < 10이면 주 검정은 시행하지 않는다.
- 양측 Mann–Whitney U 검정(점근법, 동점 및 연속성 보정)을 사용한다. 효과크기 rank-biserial r = 2U(AD 기준)/(n_AD × n_Control) − 1로 계산한다. 양수는 AD에서 상대적으로 높은 분포 방향, 음수는 Control에서 상대적으로 높은 방향을 나타낸다.
- 집단 내 기증자를 2,000회 재표집하는 percentile bootstrap으로 점별 95% 신뢰구간을 계산한다. 이 신뢰구간은 동시 신뢰구간이 아니다.
- 민감도 분석: 완전 사례에서 지표별 평균 순위 백분위(0–100)를 종속변수로 하여 AD 지표, 사망 연령, 성별 및 PMI를 포함한 OLS 모형을 적합한다. HC3 강건 표준오차와 t 근사를 사용한다. 조정된 계수는 원자료의 단위가 아닌 순위 점수 차이이다.
- 주 분석 및 조정 민감도 분석은 각각 별도의 family에서 Benjamini–Yekutieli(BY) FDR 0.05로 보정한다. 전체 영역 수합 시 Level 1의 35개, Level 2의 130개 예정 가설을 각각 별도 family로 처리한다. 검정 불가 항목은 NA로 남긴다. 현재 HIP에 표시된 보정값은 탐색적 분석에 해당하며, 최종 전체 영역 통합 보정값과 구분한다.
- ADNC 단계별 비교는 기술통계로 제시한다. ADNC는 Aβ 및 Tau 병리와 개념적으로 관련된 분류이며 독립적인 인과적 검증이나 개인의 시간적 진행을 뜻하지 않는다.

## 3. Level 3A — Donor-level pseudobulk analysis

SEA-AD Multiregion 2026 processed RNA-seq (2026-06-22 release)를 사용한다. 동일한 Donor ID와 뇌 영역의 병리 데이터와 연계하되 동일 조직 절편이나 동일 세포에서 측정되었다고 가정하지 않는다.

- 각 뇌 영역에서 가장 많은 기증자를 포함하는 library preparation을 주 분석으로 선정하며, 추가 prep은 별도 보조 분석으로 유지한다.
- Cell class/subclass 구성비: 해당 기증자·영역·prep에서 각 유형의 annotated nuclei 수를 전체 annotated nuclei 수로 나눈다. 이는 표집된 핵의 상대 구성비로, 조직 내 절대 밀도나 세포 소실의 직접적인 지표가 아니다.
- 후보 유전자 발현: 동일 기증자·영역·prep·cell type의 gene counts 및 total counts를 합산한 뒤 CPM = 10^6 × summed_counts / total_counts, log2(CPM + 1)을 산출한다. 관측된 세포 유형 안의 0은 유지한다. 미관측 세포 유형의 발현을 0으로 대체하지 않는다.
- 후보 패널: APP, BACE1, PSEN1, PSEN2, MAPT, APOE, TREM2, AIF1, P2RY12, GFAP, AQP4, RBFOX3, SNAP25, SYP, GAD1, SLC17A7, C1QA, C3, OLIG2, MBP. RNA 발현량은 단백질 병리량이나 단백질 활성의 대체 지표가 아니다.
- 구성비 및 발현의 양측 Mann–Whitney U 검정은 각 집단 유효 n ≥ 5에서 수행한다. 발현 분석은 해당 type의 nuclei ≥ 20 조건을 추가한다. Cell level, region, prep, outcome별 BY q를 산출하며 프로젝트 전체를 포괄하는 전역 FDR은 아니다.
- 연령·성별·PMI 보정 민감도 분석은 인구학적 정보 불일치 또는 결측을 제외한 자료에서 전체 n ≥ 20, 집단별 n ≥ 5 및 회귀설계 조건이 충족될 때 수행한다. 조정 p는 추가 보정 없는 탐색적 참고값이다.
- 병리–RNA 연관성: 같은 Donor ID와 동일 영역에서 APP–Aβ, MAPT–pTau, AIF1–IBA1, GFAP–GFAP, RBFOX3–NeuN 등의 사전 지정 세포 맥락을 Spearman 상관으로 탐색한다. 비교 범위별 n ≥ 8 및 양 변수의 변동이 있을 때 검정을 시행하며 region/prep/scope별 BY 보정을 적용한다.
- HIP 주 분석의 prep은 10xMultiome;GEX이며 Control 19명, AD 12명이다. 실제 지표별 유효 n은 달라질 수 있다.

## 4. Level 3B — Spatial transcriptomics

| Region | Available source | Analysis boundary |
| --- | --- | --- |
| HIP | 132,120 cells × 433 features; mapped reference | 원본 XY, 세포 유형, 후보 유전자 source X. Donor ID 미제공. |
| MEC | 130,345 cells × 433 features; mapped reference | 원본 XY, 세포 유형, 후보 유전자 source X. Donor ID 미제공. |
| MTG | 1,887,729 cells × 180 features; donor and section annotated | 절편별 2D 분포 및 기증자 단위 기술 비교; QC 적용. |

- HIP·MEC는 위치 참조 지도이며 Control/AD 환자군의 직접적인 공간 비교를 수행할 수 없다. HIP 화면은 실제 원본 XY에서 최대 60,000점을 시각화한 표집(대표 표시용)이며 전체 기록을 새 3D 좌표로 변환하지 않는다.
- HIP·MEC의 후보: GFAP, AQP4, RBFOX3, GAD1, SLC17A7, C3. MTG 패널은 다르며 절대 발현값을 직접 비교하지 않는다.
- MTG 원본 27명, 69절편에서 중복·불일치가 확인된 7절편을 제외하는 QC 절차를 사용한다. 보존 자료는 25명, 62절편이며 Control 12명, AD 2명, 기타 11명이다. 작은 AD 표본과 자료 특성을 고려하여 임상군 통계 검정 및 상관 검정을 시행하지 않고 기술적 분석에 제한한다.
- 원본 X의 정규화 의미가 확정되지 않은 MTG 자료를 임의로 count 또는 CPM으로 재명명하지 않는다. 절편별·유전자별 source-scale 분포를 제시한다. 제공된 층 정보만 사용하고 미측정 층 또는 세포의 좌표를 만들지 않는다.
- 좌표는 실제 2D 단위로 표시한다. 조직 절편 간 등록, 동일 세포의 단백질–RNA 공위치, 환자별 3D 재구성 또는 영역 간 절대 발현량 비교를 의미하지 않는다.

## 5. Atlas mapping and interpretation

통합 Pathology Atlas는 Level 1 영역별 집단 중앙값, IQR, 유효 n 및 signed rank-biserial r을 표시한다. 색상은 지표별 고정 척도(asinh transformation)를 적용하며, ADNC 슬라이더의 중간 위치에서는 인접 두 집단의 표식 색상만 전환한다. 수치는 관측한 각 집단의 중앙값이며 연속적인 개인별 병리 진행을 추정하지 않는다. AD − Control 색상은 효과크기의 방향과 크기이지 통계적 유의성 또는 모든 지표에서의 병리 중증도가 아니다.

뇌 표면은 기존 Nevit Dilmen STL의 참조 형상이다. 영역 색상은 근사적인 표면 표시이며 해부학적으로 정합된 세그멘테이션이 아니다. HIP 및 MEC 표식은 내부 참조 위치를 제시한다. HIP의 BigBrain 참조 표면은 환자 특이적 재구성이 아니다. 실측 공간전사체 분포는 별도 2D 패널에서 확인한다. WebGL 사용이 어려운 환경에서는 동일 참조 형상의 정적 이미지와 통합 영역별 색상 표식을 제공한다.

관찰 데이터에서 도출한 차이와 연관성은 기존 치료 표적의 맥락 및 후속 검증 가설을 제안하기 위한 근거이다. 이러한 결과만으로 인과 관계나 치료 효과를 주장할 수 없다.

## 6. Coverage and reproducibility

- Level 1: HIP, MTG, MEC, STG, DFC, V1C, ESOC.
- Level 2: HIP, MTG, MEC, DFC.
- Level 3A: HIP, MTG, MEC, STG, DFC, V1C.
- Level 3B: HIP, MEC, MTG.

위 범위는 프로젝트에서 확보한 자료의 범위이며 해당 영역의 다른 공개 자료가 존재하지 않는다는 뜻은 아니다. 현재 전체 영역 Level 1 기술통계 및 HIP 탐색적 분석을 게시하였다. 최종 통합 분석 및 분석 코드 공개 이후에는 결과 버전과 데이터 출처를 연결해서 제공할 예정이다.

## 7. Data sources & reuse

- [SEA-AD Our Data](https://brain-map.org/consortia/sea-ad/our-data)
- [SEA-AD AWS public dataset registry](https://registry.opendata.aws/allen-sea-ad-atlas/)
- [Allen Institute Terms of Use](https://alleninstitute.org/legal/terms-of-use)
- [Allen Institute Citation Policy](https://alleninstitute.org/legal/citation-policy)
- [Data Sources & Attribution](DATA_SOURCES.md)
- [Master Dataset v0.1 and Dictionary worksheet](AD-TRACE_Master_Dataset_v0.1_Public.xlsx)

재사용 시 원본 자료의 이용 조건과 인용 정책, 공동 제공기관의 별도 조건을 확인해야 한다. 본 자료는 비상업적 교육·연구 목적의 독립적인 이차 분석이며 치료 효능이나 임상적 권고를 제시하지 않는다.
