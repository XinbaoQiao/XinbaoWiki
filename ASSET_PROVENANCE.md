# Asset provenance register

Last reviewed: 2026-10-24

This register records the evidence currently available for non-code assets in
Xinbaopedia. It is an audit surface, not a license grant. The governing reuse
terms remain [LICENSING.md](LICENSING.md) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Status meanings

- **Documented upstream terms:** the component has an identified upstream
  license; comply with that license and its notices.
- **Project mark reserved:** the file is treated as a Xinbaopedia brand asset;
  no trademark or endorsement permission is granted.
- **Unresolved:** creator, source, permission, or generation provenance is
  incomplete. The repository does not authorize downstream reuse, and the
  current distribution basis still requires owner or legal confirmation.

## CV and fonts

| Path | Evidence | Status |
| --- | --- | --- |
| `CV.tex` | Legacy reference-matched layout; no upstream template record is stored in the repository. | **Unresolved.** No open-content grant. |
| `public/files/XinbaoQiao_CV.pdf` | Rendered CV containing embedded Roboto, Source Sans Pro, Font Awesome, and Latin Modern Math subsets. | **Unresolved** as a document. Font licenses do not open the CV text or layout. |
| `assets/cv-fonts/Roboto-Bold.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/Roboto-BoldItalic.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/Roboto-Italic.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/Roboto-Light.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/Roboto-LightItalic.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/Roboto-Medium.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/Roboto-Regular.ttf` | Roboto 2.137; Google; Apache-2.0. | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-Bold.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-BoldIt.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-It.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-Light.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-LightIt.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-Regular.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-Semibold.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/SourceSansPro-SemiboldIt.otf` | Source Sans Pro 3.006; Adobe; OFL-1.1 with Reserved Font Name "Source". | **Documented upstream terms.** |
| `assets/cv-fonts/fa-brands-400.ttf` | Font Awesome 5 Free 5.15.4; Fonticons, Inc.; font binary under OFL-1.1. | **Documented upstream terms.** |
| `assets/cv-fonts/fa-solid-900.ttf` | Font Awesome 5 Free 5.15.4; Fonticons, Inc.; font binary under OFL-1.1. | **Documented upstream terms.** |
| `app/fonts/AlexBrush-Regular.woff2` | Alex Brush Regular; The Alex Brush Project Authors; OFL-1.1; WOFF2 converted from the official google/fonts TTF. | **Documented upstream terms.** |
| `app/fonts/OFL.txt` | Upstream SIL OFL 1.1 text shipped with Alex Brush. | **Documented upstream terms.** |

The component notices and full local license texts are linked from
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Portraits and likenesses

| Path | Evidence | Status |
| --- | --- | --- |
| `public/images/Portrait.webp` | An embedded C2PA claim names OpenAI Media Service, gpt-image 2.0, creation date 2026-07-15, and trained algorithmic media. The claim has not been signature-verified with a C2PA validator; prompt, human creator or transformation history, output-terms review, and likeness consent are not recorded. | **Unresolved.** No downstream reuse permission. |
| `public/images/Portrait-Singapore-ICLR-2025.webp` | Event photograph. Photographer, original source, license or permission, and subject-consent record are not stored here. | **Unresolved.** No downstream reuse permission. |
| `public/images/Portrait-Seoul-ICML-2026.webp` | An embedded C2PA claim names OpenAI Media Service, gpt-image 2.0, creation date 2026-07-15, and trained algorithmic media. Older repository notes named another provider, so current public copy is provider-neutral. The C2PA claim has not been signature-verified; prompt, human creator or transformation history, output-terms review, and likeness consent are not recorded. | **Unresolved.** No downstream reuse permission. |

## Institutional insignia

| Path | Evidence | Status |
| --- | --- | --- |
| `public/institutions/cuhk-emblem.svg` | Binary identity matches the Wikimedia Commons CUHK emblem file; the source page marks it as public-domain material and warns about official-insignia restrictions. | **Unresolved for downstream brand use.** Follow the upstream page and CUHK policy. |
| `public/institutions/nusri-cq-logo.svg` | Used as an NUS/NUSRI identifier; no source-specific license or permission record is stored here. | **Unresolved.** No downstream reuse permission. |
| `public/institutions/shandong-university-logo.webp` | Official identifier; no source-specific license or permission record is stored here. | **Unresolved.** No downstream reuse permission. |
| `public/institutions/zhejiang-university-logo.webp` | Official identifier; no source-specific license or permission record is stored here. | **Unresolved.** No downstream reuse permission. |

Official names and insignia may remain restricted even when an image file is
in the public domain.

## Visitor activity map geometry

| Path | Evidence | Status |
| --- | --- | --- |
| `public/maps/world-land-dots.svg` | Generated on 2026-08-09 by `scripts/generate-site-activity-map.mjs` from the pinned `world-atlas` 2.0.2 `countries-110m.json` source, which redistributes Natural Earth 4.1.0 geometry. The project script merges the land geometry, applies a fixed projection and samples it into a dotted silhouette without internal political borders. SHA-256: `464d4d0ee4c209779f4b47135c66254839286754dd6f6a47fe83f9cebbb41225`. | **Documented upstream terms.** `world-atlas` 2.0.2 is ISC licensed; its copyright and permission notice are retained in `LICENSES/ISC-world-atlas.txt`. Natural Earth states that its raster and vector data are public domain. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). This provenance record does not represent Chinese official-map approval or a map-review number. |

## Paper figures and posters

The following files have no per-file source, co-author approval, publisher
license, or generation manifest recorded in the repository. They are all
**unresolved** and receive no downstream reuse permission:

- `public/papers/dynfrs/lazy-tags.webp`
- `public/papers/dynfrs/poster.webp`
- `public/papers/hessian-free/poster.webp`
- `public/papers/model-collapse/poster.webp`
- `public/papers/model-collapse/teaser.webp`
- `public/papers/soft-weighted/framework.png`
- `public/papers/soft-weighted/framework.webp`


## Withdrawn paper media

The former Soft-Weighted poster and its preview were withdrawn at the author’s request on 2026-10-19 because they were not the original poster. They are no longer public assets and must not be restored from historical copies. The author-selected framework is the current leading visual; this selection does not grant downstream reuse rights. A newly created poster requires explicit author approval and provenance before replacing it.

## Related external paper figures

| Path | Evidence | Status |
| --- | --- | --- |
| `public/related/rwefm/mccann-interpolant.webp` | Adapted for site display (WebP, 819×956, quality 82) from an author-provided screenshot of Figure 1 in Doron Haviv, Edward De Brouwer, Rishabh Anand, Rex Ying, Aïcha Bentaieb, Gabriele Scalia, and Hector Corrada Bravo, "When Riemann flows with Wasserstein: Generative Modeling of Probability Distributions on Manifolds", [arXiv:2609.25659](https://arxiv.org/abs/2609.25659) (2026). Source PNG retained at `.cache/related-rwefm/mccann-interpolant-source.png` (SHA-256 `662ace80c9d5de4e3abf24b92b5f5ea6b9ded7510bfab0e7cdd4b926af7919a9`). Public WebP SHA-256 `c16f8cef536f408195e6699842984985c66aaa5921375a5e2e75b631775d23fe`. Added to the wiki on 2026-10-24 with inline attribution and footnote citation on [[Wasserstein_Geometry]]. | **Unresolved for downstream reuse.** Academic illustration with attribution only; no publisher license or author redistribution grant is recorded here. Do not treat site hosting as permission to reuse outside Xinbaopedia. |

## Generated research-topic illustrations

The 2026-12-26 set consists of eleven original editorial illustrations for the
bilingual research topics. The site owner supplied a reference
collection for art direction. The built-in image generation tool produced
each illustration from text alone. The exact model version was unavailable.
See the [prompts and interpretation notes](docs/research-topic-image-prompts.md).
All eleven depict concepts. The publication figures and experimental evidence
remain separate. No downstream reuse permission is granted by this record.

The earlier 2026-10-20 series used landscape diagrams. Two local revisions on
2026-11-12 explored square particle plots for AI and Networks and Data Centric
ML. The current set uses a square format for all eleven entries. The first five
1254 × 1254 PNGs were downsampled to 1000 × 1000 and encoded as WebP with
Sharp, quality 87, effort 5 and smart chroma subsampling. The next five
used Sharp at quality 88 and effort 5 with the complete square composition
retained at 1000 × 1000. The fairness and robustness illustration uses the complete square composition, resized to 1000 × 1000 with Sharp at WebP quality 90.

| Asset under `public/topics/` | Source PNG SHA-256 | Delivered WebP SHA-256 |
| --- | --- | --- |
| `ai-and-networks.webp` | `e48a377172f8084390c7f3946d37c538a1b75c681056e0a4cf23ba41a50a9ef6` | `58ebd4a2992fb7871a9415fd61fe911088a02a51a45aa11f16b38dca32be3c55` |
| `data-centric-ml.webp` | `461e4debc86fffdee7e216693b22cbdf82c47ea4302ad01ff97319eae99b9f4f` | `5763eb4c7aaac64fa98f73d1fa5cf0c74f1722d5ed78bd555acbef68a63328b4` |
| `machine-unlearning.webp` | `b7fc422abd9d112d2d342aea95f109fe5b6a71b99903aa68ae8daec0078fc78f` | `ab6869c13b2b6bd19caaafab38bfa7ed69cae194925c4e1b34b0409bb6f9b52e` |
| `synthetic-data.webp` | `ee841935f7e894fb0bff57a6b2363a7440334398af254df3436985c23461e3f3` | `22b15c45b3c847d99433a9b20d06058f9f5231d23647a05bc12686093fc55394` |
| `trustworthy-ai.webp` | `51774c989ba30168f4d746e91e9029b65d05c03bfa14770e5146d9a9632cb603` | `b961b5591406616e2f4fc223880f29886d54ac738e180dffe8d857ec5ef50494` |
| `transport-reference.webp` | `e0858c86abf2216bf9333a0feb5dfe1af40ae178898ff02044cc547dde02932f` | `66691e76f23720f0daeca1037bfad65d3f04536e716544be2f82c82cc8819e21` |
| `data-selection.webp` | `bc4618888418a0eecee4991689c9ec3d0f3d42e15d988bc76da37772325c95c9` | `303cb53fb8774c5e013743a2272b2584c0cf5d596a4edefbcd5bedf0b087cf90` |
| `llm-reliability.webp` | `41fb48f5d65e9461b8840b923698085760794b8837b44fa16ec8cc2449ff5e75` | `f33461eb7a0a7e28c95a607443eda78b50560ad7176905f737d23c82de738977` |
| `fairness-robustness.webp` | `b405b85cd2512df219586d9be063cb0e74531967b9407529a8b8fc53f2a62304` | `7b42d91fd5aa085297d034bc16fc195717c184e15a12e2cdc98f494362d93aaf` |
| `distributed-learning.webp` | `261a5a12cd752d2b0213d19077bab2032887c12fd9ae59d8396e31ebcc521367` | `7c257b8025a1c057cc04fde01dbb419106afd2eacbde956030a33ea87f38bcb0` |
| `collaborative-evaluation.webp` | `3c03b82b48f8dbba0986048467ee575c1477c33912a1fbc6b42b5900dd5c973f` | `63fa3f52f42a101a247da982340f8b817c8f8fabb9d2d5a67df37a983150bf85` |

## Xinbaopedia brand assets

The following files are **project marks reserved**. Their inclusion does not
grant trademark rights or permission to imply an official fork, affiliation,
or endorsement:

- `public/site-icons/xinbaopedia-blue.png`
- `public/site-icons/xinbaopedia-blue.webp`
- `public/site-icons/xinbaopedia-charcoal.png`
- `public/site-icons/xinbaopedia-charcoal.webp`
- `public/site-icons/xinbaopedia-gold.png`
- `public/site-icons/xinbaopedia-gold.webp`
- `public/site-icons/xinbaopedia-green.png`
- `public/site-icons/xinbaopedia-green.webp`
- `public/site-logos/wordmark/xinbao-qiao-blue.png`
- `public/site-logos/wordmark/xinbao-qiao-charcoal.png`
- `public/site-logos/wordmark/xinbao-qiao-gold.png`
- `public/site-logos/wordmark/xinbao-qiao-green.png`
- `public/xinbaopedia-icon.png`
- `public/xinbaopedia-icon.webp`

## Closing an unresolved record

A provenance update should identify the exact path and checksum, creator or
source, creation or download date, version or generation model when relevant,
prompt or transformation history when relevant, license or written permission,
required attribution, likeness consent when applicable, and reviewer/date.
Only then should [LICENSING.md](LICENSING.md) or
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) be broadened.

This register is an engineering compliance record, not legal advice.
