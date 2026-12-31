# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.2.0](https://github.com/nativescript-community/ui-chart/compare/v2.1.1...v2.2.0) (2026-12-31)

### Features

* **charts:** lazy fill shaders, one shared customRenderer type, release on dispose ([6b00d3f](https://github.com/nativescript-community/ui-chart/commit/6b00d3f754a9eb4678596bfebf772bfc6ce327ad))

### Bug Fixes

* **charts:** release the radar y axis custom renderer on dispose ([21e1bed](https://github.com/nativescript-community/ui-chart/commit/21e1bed0b8afb3691828af36e267ff55d1b1a401))

## [2.1.1](https://github.com/nativescript-community/ui-chart/compare/v2.1.0...v2.1.1) (2026-12-20)

### Bug Fixes

* **svelte5:** type the chart events with the chart as `object` and add the `on<event>` forms ([9a50274](https://github.com/nativescript-community/ui-chart/commit/9a50274885978215dcf686a99c10e88c631a853c))

## [2.1.0](https://github.com/nativescript-community/ui-chart/compare/v2.0.33...v2.1.0) (2026-12-17)

### Features

* **svelte5:** declare the typed JSX attributes of the chart elements ([c990632](https://github.com/nativescript-community/ui-chart/commit/c9906327069427cd00424ad2516cf9d6e0047af8))
* **svelte5:** register the chart elements and export their attribute types ([02de0d0](https://github.com/nativescript-community/ui-chart/commit/02de0d095ff3063eb865478999b8810313d70189))

## [2.0.33](https://github.com/nativescript-community/ui-chart/compare/v2.0.32...v2.0.33) (2026-11-12)

### Features

* **axis:** ensureLastLabel also works with a forced interval ([5707f60](https://github.com/nativescript-community/ui-chart/commit/5707f607420501463f91ab3d8049e625f11d3b8f))

## [2.0.32](https://github.com/nativescript-community/ui-chart/compare/v2.0.31...v2.0.32) (2026-11-02)

### Bug Fixes

* **line:** keep dashes in place while panning ([4ad44c6](https://github.com/nativescript-community/ui-chart/commit/4ad44c6da5bc034759e057085443b182b36b97bf))

## [2.0.31](https://github.com/nativescript-community/ui-chart/compare/v2.0.30...v2.0.31) (2026-11-02)

### Features

* **ios:** scroll the chart with the mouse wheel on Mac Catalyst ([e6abedd](https://github.com/nativescript-community/ui-chart/commit/e6abedd5ee281b77bca13b407cbc7a75f338246f))

### Bug Fixes

* **pan:** keep zoom when a pinch ends with one finger still down ([da52434](https://github.com/nativescript-community/ui-chart/commit/da52434c35cdb926a6b4450a8cb49db4dab31122))

## [2.0.30](https://github.com/nativescript-community/ui-chart/compare/v2.0.29...v2.0.30) (2026-08-13)

### Bug Fixes

* correct multi-color fill shader stops ([57c7112](https://github.com/nativescript-community/ui-chart/commit/57c7112fd820a5ec423a41e25203175311df3588))

## [2.0.29](https://github.com/nativescript-community/ui-chart/compare/v2.0.28...v2.0.29) (2026-05-13)

### Bug Fixes

* prevent error on CombinedChart changed data ([69c5e4a](https://github.com/nativescript-community/ui-chart/commit/69c5e4a9502977ac4c6422f0504a000a2ce25924))

## [2.0.28](https://github.com/nativescript-community/ui-chart/compare/v2.0.27...v2.0.28) (2026-04-24)

### Bug Fixes

* dataSet ignoreForMinMax ([a00b5d0](https://github.com/nativescript-community/ui-chart/commit/a00b5d0be1b0091da656e073d926ce0c9ae4f848))
* new customRenderer methods ([b89048e](https://github.com/nativescript-community/ui-chart/commit/b89048e36b16afc94d5ce6d460c1996750abb837))
* typings fix ([d111ff4](https://github.com/nativescript-community/ui-chart/commit/d111ff48b781aa984e61e69fc401c61f30d1722e))

## [2.0.27](https://github.com/nativescript-community/ui-chart/compare/v2.0.26...v2.0.27) (2025-09-03)

### Bug Fixes

* revert limitline change as the issue was not there ([c7d4f67](https://github.com/nativescript-community/ui-chart/commit/c7d4f67090f03dbda2a5a05dde99b56d6972a162))

## [2.0.26](https://github.com/nativescript-community/ui-chart/compare/v2.0.25...v2.0.26) (2025-07-02)

### Bug Fixes

* should fix limit lines text size breaking all texts size in chart ([87d9498](https://github.com/nativescript-community/ui-chart/commit/87d9498e213de147ea2f0cdc2c940ce722e76375))

## [2.0.25](https://github.com/nativescript-community/ui-chart/compare/v2.0.24...v2.0.25) (2025-05-29)

### Bug Fixes

* allow custom drawLabel for limitLines ([b2367ea](https://github.com/nativescript-community/ui-chart/commit/b2367eab0cd656111054afb1486b40548754f75e))

## [2.0.24](https://github.com/nativescript-community/ui-chart/compare/v2.0.23...v2.0.24) (2025-05-20)

### Bug Fixes

* LimitLine labelPosition fix ([f9f87ce](https://github.com/nativescript-community/ui-chart/commit/f9f87cef63c1d53000edbd13e0edcb33c4ca456a))

## [2.0.23](https://github.com/nativescript-community/ui-chart/compare/v2.0.22...v2.0.23) (2025-02-22)

### Bug Fixes

* autoScaleMinMaxEnabled default to false as it induce wrong layout when using pan ([63124d4](https://github.com/nativescript-community/ui-chart/commit/63124d483260517941d63ff2d73eef949bc15f6b))

## [2.0.22](https://github.com/nativescript-community/ui-chart/compare/v2.0.21...v2.0.22) (2024-12-11)

### Bug Fixes

* bar chart fix for stack bars ([504714f](https://github.com/nativescript-community/ui-chart/commit/504714faf0dda43cd067864b029d42a52f359180))

## [2.0.21](https://github.com/Akylas/nativescript-chart/compare/v2.0.20...v2.0.21) (2024-06-06)

**Note:** Version bump only for package ui-chart

## [2.0.20](https://github.com/Akylas/nativescript-chart/compare/v2.0.19...v2.0.20) (2024-06-06)

### Bug Fixes

* `firstOffsetsCalculated` event practical to compute gradients for example ([b56a333](https://github.com/Akylas/nativescript-chart/commit/b56a333bf6a2dbe782fac83a39fadee544021a53))

## [2.0.19](https://github.com/nativescript-community/ui-chart/compare/v2.0.18...v2.0.19) (2024-05-23)

**Note:** Version bump only for package ui-chart

## [2.0.18](https://github.com/nativescript-community/ui-chart/compare/v2.0.17...v2.0.18) (2024-05-23)

### Bug Fixes

* filtering fix ([2d091de](https://github.com/nativescript-community/ui-chart/commit/2d091de9491aab30f278f9d4f841056037d144dc))

## [2.0.17](https://github.com/nativescript-community/ui-chart/compare/v2.0.16...v2.0.17) (2024-05-21)

### Features

* **android:** `disableScrollEnabled` chart property ([56650c1](https://github.com/nativescript-community/ui-chart/commit/56650c17c89ac56ef90122039d393d1135336ad3))

## [2.0.16](https://github.com/nativescript-community/ui-chart/compare/v2.0.15...v2.0.16) (2024-05-21)

### Features

* spaceTop/spaceBottom for data sets ([0750bf6](https://github.com/nativescript-community/ui-chart/commit/0750bf641ade2d6fde2f18e6a70d088a8bc48326))

## [2.0.15](https://github.com/nativescript-community/ui-chart/compare/v2.0.14...v2.0.15) (2024-05-21)

**Note:** Version bump only for package ui-chart

## [2.0.14](https://github.com/nativescript-community/ui-chart/compare/v2.0.13...v2.0.14) (2024-05-21)

### Bug Fixes

* multiple regression fixes after big rewrite ([0613dc3](https://github.com/nativescript-community/ui-chart/commit/0613dc3ad8a13f461b45a4b6dc466388fbee04e9))

## [2.0.13](https://github.com/nativescript-community/ui-chart/compare/v2.0.12...v2.0.13) (2024-05-03)

### Bug Fixes

* bar chart custom rendering fix ([d5596c8](https://github.com/nativescript-community/ui-chart/commit/d5596c85597813e2ace481cd8ace44d47eb1896c))

## [2.0.12](https://github.com/Akylas/nativescript-chart/compare/v2.0.11...v2.0.12) (2024-04-30)

### Bug Fixes

* expose renderers ([aebb8c2](https://github.com/Akylas/nativescript-chart/commit/aebb8c2387d36d4f3962b740cf32e57e8fcce9d0))

## [2.0.11](https://github.com/Akylas/nativescript-chart/compare/v2.0.10...v2.0.11) (2024-04-30)

### Bug Fixes

* `groupBars` fix for with centered:true and groupCondensed:false ([d0150ec](https://github.com/Akylas/nativescript-chart/commit/d0150ec7c72be4ed8122b2b56f9af8d133eb839a))

## [2.0.10](https://github.com/Akylas/nativescript-chart/compare/v2.0.9...v2.0.10) (2024-04-29)

**Note:** Version bump only for package ui-chart

## [2.0.9](https://github.com/Akylas/nativescript-chart/compare/v2.0.8...v2.0.9) (2024-04-29)

### Bug Fixes

* rollback change to fix groupBars ([ae6200b](https://github.com/Akylas/nativescript-chart/commit/ae6200bc0feb05a00f9be46e98b61dbb1862293f))

## [2.0.8](https://github.com/Akylas/nativescript-chart/compare/v2.0.7...v2.0.8) (2024-04-29)

**Note:** Version bump only for package ui-chart

## [2.0.7](https://github.com/Akylas/nativescript-chart/compare/v2.0.6...v2.0.7) (2024-04-29)

**Note:** Version bump only for package ui-chart

## [2.0.6](https://github.com/Akylas/nativescript-chart/compare/v2.0.5...v2.0.6) (2024-04-29)

### Features

* customRenderer `drawZeroLine` ([2277cd3](https://github.com/Akylas/nativescript-chart/commit/2277cd3705fa98316feb9fefcbef256136ba1bf6))

### Bug Fixes

* dont calculate offsets if graph is not layed out yet ([f81a8a6](https://github.com/Akylas/nativescript-chart/commit/f81a8a6dcf8fa91c6a63a7c5b4326a92425976b1))
* ensure entryCount is >=0 ([24d3a78](https://github.com/Akylas/nativescript-chart/commit/24d3a78e0792dd105a605ee1bba826c021cda4e7))
* groupBars improvements ([59c2ecf](https://github.com/Akylas/nativescript-chart/commit/59c2ecfd027f7325434b539ba0e5769794313c6d))
* typings fix for groupBars ([03f2983](https://github.com/Akylas/nativescript-chart/commit/03f2983278446c5f97cd5d98b4e13f7064bd834b))

## [2.0.5](https://github.com/nativescript-community/ui-chart/compare/v2.0.4...v2.0.5) (2024-04-26)

### Bug Fixes

* `DataSet.getColor` fix ([34b3419](https://github.com/nativescript-community/ui-chart/commit/34b34192b4a6d0ffb3b516f1813ff918295fa603))

## [2.0.4](https://github.com/nativescript-community/ui-chart/compare/v2.0.3...v2.0.4) (2024-04-26)

### Bug Fixes

* regressions fix ([e7879e8](https://github.com/nativescript-community/ui-chart/commit/e7879e821277246dbe8124ef99222403f0c36f7c))

## [2.0.3](https://github.com/nativescript-community/ui-chart/compare/v2.0.2...v2.0.3) (2024-04-25)

### Bug Fixes

* prevent error with highlighter when no data is set ([1c0bca2](https://github.com/nativescript-community/ui-chart/commit/1c0bca2b78f2ff99961c474fae726d1252aaec1a))

## [2.0.2](https://github.com/nativescript-community/ui-chart/compare/v2.0.1...v2.0.2) (2024-04-25)

### Bug Fixes

* regression fix with barel import ([b56a87a](https://github.com/nativescript-community/ui-chart/commit/b56a87abf7a287d98bf7597bba6ec28f7ea88f19))

## [2.0.1](https://github.com/nativescript-community/ui-chart/compare/v2.0.0...v2.0.1) (2024-04-24)

### Bug Fixes

* custom shader support for `LineDataSet` ([32ff06f](https://github.com/nativescript-community/ui-chart/commit/32ff06fb49ac0ec499a9568b831ee612690ca53f))

## [2.0.0](https://github.com/nativescript-community/ui-chart/compare/v1.2.36...v2.0.0) (2024-04-24)

### ⚠ BREAKING CHANGES

* The API change is breaking (for the better!). Use Typescript typings to find out the new property names (mostly same as what was used in method name).

### Features

* new API. All methods used as getter/setter (setData,setColor,getData...) are now properties (color, data...) ([27a47ea](https://github.com/nativescript-community/ui-chart/commit/27a47ea0f23fe02a89f1e16c97b46b5ca03aef54))

## [1.2.36](https://github.com/nativescript-community/ui-chart/compare/v1.2.35...v1.2.36) (2024-04-14)

### Bug Fixes

-   **ios:** use different gesture tags ([6fb3b5d](https://github.com/nativescript-community/ui-chart/commit/6fb3b5d0c18384016765e7f669d6f36fd564b7ac))

## [1.2.35](https://github.com/Akylas/nativescript-chart/compare/v1.2.34...v1.2.35) (2024-01-09)

### Bug Fixes

-   ensure we dont use interval if it is <= 0 ([1a54b45](https://github.com/Akylas/nativescript-chart/commit/1a54b453c57fceeab9e76bf9b332667fb65eebee))
-   prevent rounding issue when computing if item is in bounds ([e997894](https://github.com/Akylas/nativescript-chart/commit/e99789445f52459efc6f01e662675f029c53f41b))

## [1.2.34](https://github.com/Akylas/nativescript-chart/compare/v1.2.33...v1.2.34) (2024-01-09)

### Bug Fixes

-   updated dependencies ([47a5927](https://github.com/Akylas/nativescript-chart/commit/47a5927df98f010c4891b92bf86b84506a2ce969))

## [1.2.33](https://github.com/Akylas/nativescript-chart/compare/v1.2.32...v1.2.33) (2023-11-13)

### Bug Fixes

-   bumped dependencies ([162f474](https://github.com/Akylas/nativescript-chart/commit/162f474affd3e676adf78f665ab7d46ab543eb6f))

## [1.2.32](https://github.com/nativescript-community/ui-chart/compare/v1.2.31...v1.2.32) (2023-10-10)

### Bug Fixes

-   **ios:** gradient not working ([db87108](https://github.com/nativescript-community/ui-chart/commit/db87108fb9c9c1f673611e580f27848823583982))

## [1.2.31](https://github.com/nativescript-community/ui-chart/compare/v1.2.30...v1.2.31) (2023-10-04)

### Bug Fixes

-   missing typings ([bdc7a4c](https://github.com/nativescript-community/ui-chart/commit/bdc7a4cbecb540a05c8ed8e5a4c935fb9dc7163f))

## [1.2.30](https://github.com/nativescript-community/ui-chart/compare/v1.2.29...v1.2.30) (2023-08-13)

### Bug Fixes

-   deps update ([9812c11](https://github.com/nativescript-community/ui-chart/commit/9812c11846b1eeafdec27b06b95cdd11fdd5694e))

## [1.2.29](https://github.com/nativescript-community/ui-chart/compare/v1.2.28...v1.2.29) (2023-07-21)

### Bug Fixes

-   getDataSetByHighlight in CombinedData ([fe49d9e](https://github.com/nativescript-community/ui-chart/commit/fe49d9ea9892ca6eeeaf175e87ce09076ce84e83))

## [1.2.28](https://github.com/nativescript-community/ui-chart/compare/v1.2.27...v1.2.28) (2023-04-04)

### Bug Fixes

-   better render when axis force labels count is not round ([8b6984c](https://github.com/nativescript-community/ui-chart/commit/8b6984c9a64bb818f2fd81b891a442211241dd73))
-   limit line text render fix ([5060321](https://github.com/nativescript-community/ui-chart/commit/5060321c4544019e8b1b6f650ccb7cb1351785e9))

## [1.2.27](https://github.com/nativescript-community/ui-chart/compare/v1.2.26...v1.2.27) (2023-03-23)

### Bug Fixes

-   prevent error on double tap on empty chart ([0c811e3](https://github.com/nativescript-community/ui-chart/commit/0c811e31899d0a3c36320509638ac75f31b43cbf))

## [1.2.26](https://github.com/nativescript-community/ui-chart/compare/v1.2.25...v1.2.26) (2023-01-24)

### Bug Fixes

-   **android:** improved native-api-usage ([1894ed2](https://github.com/nativescript-community/ui-chart/commit/1894ed2e58bac9d754ac4380d51323f7ca91a6c0))

## [1.2.25](https://github.com/Akylas/nativescript-chart/compare/v1.2.24...v1.2.25) (2022-12-06)

### Bug Fixes

-   **android:** chart disallow intercept touch on gestures ([7a8b9dc](https://github.com/Akylas/nativescript-chart/commit/7a8b9dcdd4a5a69faa70deaf0c78bc828a5e2a69))

## [1.2.24](https://github.com/Akylas/nativescript-chart/compare/v1.2.23...v1.2.24) (2022-12-01)

### Bug Fixes

-   rollback changes because of fixed runtime ([bdaebec](https://github.com/Akylas/nativescript-chart/commit/bdaebec710c5253bda606e3455ce38e149b825dd))

## [1.2.23](https://github.com/nativescript-community/ui-chart/compare/v1.2.22...v1.2.23) (2022-11-14)

### Bug Fixes

-   `setMaxFilterNumber` still allows to highlight non filtered points ([f02e692](https://github.com/nativescript-community/ui-chart/commit/f02e69253e27d785978ea91452a061938c086b0b))
-   axis new custom renderers ([42085e6](https://github.com/nativescript-community/ui-chart/commit/42085e61870f59f8adf67617e7a1e7c1aa05708a))
-   axis render default to avoid labels clipping ([0db8ec6](https://github.com/nativescript-community/ui-chart/commit/0db8ec64114975624acd96775680afb1c71b04dd))
-   chart notifies on zoom/pan ... ([031f55a](https://github.com/nativescript-community/ui-chart/commit/031f55aea8b26eb8e01a792d5bf6ee7d5aea9d4e))
-   correctly draw first/last label ([3567a2a](https://github.com/nativescript-community/ui-chart/commit/3567a2a9ab0c0120625a7c8961310fa124cc831e))
-   ensure we have listeners ([024a66a](https://github.com/nativescript-community/ui-chart/commit/024a66af84f52c8c623da4471c0d2f0b937d82ac))
-   ensureLastLabel fixes ([22fb4e9](https://github.com/nativescript-community/ui-chart/commit/22fb4e9ba65840278f8609e8d836f42dcf63886e))
-   refactor to expose `getCurrentMinMax` ([7eec038](https://github.com/nativescript-community/ui-chart/commit/7eec03876527596cc9e85e0a97102eaebb0efadf))

### Features

-   `zoomedPanWith2Pointers` chart property ([d7f5b94](https://github.com/nativescript-community/ui-chart/commit/d7f5b9450272fadd27b7a59bacb48f663c0e2a8b))

## [1.2.22](https://github.com/nativescript-community/ui-chart/compare/v1.2.21...v1.2.22) (2022-11-13)

### Bug Fixes

-   **android:** rollback last change as runtime is fixed ([62f5225](https://github.com/nativescript-community/ui-chart/commit/62f5225d978add0241905c1892276337a78d104f))

## [1.2.21](https://github.com/Akylas/nativescript-chart/compare/v1.2.20...v1.2.21) (2022-10-26)

### Bug Fixes

-   **android:** more fixes ([ecb03be](https://github.com/Akylas/nativescript-chart/commit/ecb03be2677b2e500f7ea1997c261c9e8d4fd941))

## [1.2.20](https://github.com/Akylas/nativescript-chart/compare/v1.2.19...v1.2.20) (2022-10-26)

### Bug Fixes

-   **android:** fix for latest runtimes ([104d821](https://github.com/Akylas/nativescript-chart/commit/104d821ff58e7e163c0f1c0cef24dc18cb7e0185))

## [1.2.19](https://github.com/Akylas/nativescript-chart/compare/v1.2.18...v1.2.19) (2022-07-17)

### Bug Fixes

-   fix for latest canvas plugin ([f418d10](https://github.com/Akylas/nativescript-chart/commit/f418d10486ad40e3da4397ce2881c4bd4cd84116))

## [1.2.18](https://github.com/Akylas/nativescript-chart/compare/v1.2.17...v1.2.18) (2022-04-11)

### Features

-   ensureVisible option for Axis and LimitLine ([8142a04](https://github.com/Akylas/nativescript-chart/commit/8142a044c7232fdc57a803b8eeebead91f6ef616))

## [1.2.17](https://github.com/Akylas/nativescript-chart/compare/v1.2.16...v1.2.17) (2022-04-09)

### Features

-   allow to change LimitLine `limit` ([5432e9d](https://github.com/Akylas/nativescript-chart/commit/5432e9d14e2ffcd9ce4adadb805c0ce5b168139f))

## [1.2.16](https://github.com/Akylas/nativescript-chart/compare/v1.2.15...v1.2.16) (2022-04-08)

### Bug Fixes

-   color templates fix ([110c802](https://github.com/Akylas/nativescript-chart/commit/110c8020fdabf3b001af36dcb48208d3a4e7524c))

## [1.2.15](https://github.com/Akylas/nativescript-chart/compare/v1.2.14...v1.2.15) (2022-04-07)

### Bug Fixes

-   bring back colors templates ([8bd61af](https://github.com/Akylas/nativescript-chart/commit/8bd61afb06574601c53b4111e9b147b7f6381ef1))
-   line chart custom renderer fix ([f63073b](https://github.com/Akylas/nativescript-chart/commit/f63073b0bc10573cd6ed7a1b6759e2c61b3e806e))
-   **android:** candleStick chart fix ([b140ce9](https://github.com/Akylas/nativescript-chart/commit/b140ce95766b571c72c364a744014a9ffe9b0b05))

## [1.2.14](https://github.com/Akylas/nativescript-chart/compare/v1.2.13...v1.2.14) (2021-11-30)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [1.2.13](https://github.com/Akylas/nativescript-chart/compare/v1.2.12...v1.2.13) (2021-11-25)

### Bug Fixes

-   prevent paints from sharing settings ([86dd931](https://github.com/Akylas/nativescript-chart/commit/86dd931fe06b7961f06afe9df4ed893767c99b47))

## [1.2.12](https://github.com/Akylas/nativescript-chart/compare/v1.2.11...v1.2.12) (2021-11-23)

### Bug Fixes

-   circle drawing fix. new `circleHighRes` set property ([0b2a94f](https://github.com/Akylas/nativescript-chart/commit/0b2a94f0e161ec975ffc8d8e39cc1d6cbdfbbb3f))

## [1.2.11](https://github.com/Akylas/nativescript-chart/compare/v1.2.10...v1.2.11) (2021-11-17)

### Bug Fixes

-   zeroLinePaint init error ([3e96d5a](https://github.com/Akylas/nativescript-chart/commit/3e96d5a8235745d3706f896da635edb9f9a63013))

## [1.2.10](https://github.com/Akylas/nativescript-chart/compare/v1.2.9...v1.2.10) (2021-11-16)

### Bug Fixes

-   error on getDataSetByLabel ([5bca0d1](https://github.com/Akylas/nativescript-chart/commit/5bca0d11e49737cf5838cb53c3d781b893c0e7ae))

## [1.2.9](https://github.com/Akylas/nativescript-chart/compare/v1.2.8...v1.2.9) (2021-11-04)

### Bug Fixes

-   bar chart fix in combined chart ([d8bee1a](https://github.com/Akylas/nativescript-chart/commit/d8bee1a5cf00b8558ce4d73064cc350e266ee727))
-   **android:** bar chart fix ([b33b7eb](https://github.com/Akylas/nativescript-chart/commit/b33b7eb9b1085357b0b33f1071f299e01efa5f27))

## [1.2.8](https://github.com/Akylas/nativescript-chart/compare/v1.2.7...v1.2.8) (2021-10-19)

### Bug Fixes

-   axis should draw above grid lines ([4463982](https://github.com/Akylas/nativescript-chart/commit/4463982606a5d9135c6ed4fbe158c39d3f8d490e))

## [1.2.7](https://github.com/Akylas/nativescript-chart/compare/v1.2.6...v1.2.7) (2021-10-19)

### Bug Fixes

-   gradient colors support 1 color ([1e9aa18](https://github.com/Akylas/nativescript-chart/commit/1e9aa188d91ce9a1a89130bee68e7cae51d42f7c))

## [1.2.6](https://github.com/Akylas/nativescript-chart/compare/v1.2.5...v1.2.6) (2021-10-19)

### Bug Fixes

-   allow to user color and colors ([046e501](https://github.com/Akylas/nativescript-chart/commit/046e5014b342b103ef7d41159b5c69cde1149f6a))

## [1.2.5](https://github.com/Akylas/nativescript-chart/compare/v1.2.4...v1.2.5) (2021-10-19)

### Bug Fixes

-   added `useColorsForLine` for `LineChartDataSet` ([3545e53](https://github.com/Akylas/nativescript-chart/commit/3545e53f457182ad967c5a027cac68feb09735e6))

## [1.2.4](https://github.com/Akylas/nativescript-chart/compare/v1.2.3...v1.2.4) (2021-10-18)

### Bug Fixes

-   tween init fix ([ce3171c](https://github.com/Akylas/nativescript-chart/commit/ce3171c18f5530d55ab7e696e81b50b12153e099))

## [1.2.3](https://github.com/Akylas/nativescript-chart/compare/v1.2.2...v1.2.3) (2021-10-16)

### Bug Fixes

-   legend drawing “bold” (stroke) ([fa5d7e3](https://github.com/Akylas/nativescript-chart/commit/fa5d7e3a318581933f22b026d6d06e6bc29321d5))

## [1.2.2](https://github.com/Akylas/nativescript-chart/compare/v1.2.1...v1.2.2) (2021-10-12)

### Bug Fixes

-   drawFrameRate property name fix ([77c1eaa](https://github.com/Akylas/nativescript-chart/commit/77c1eaa882be9016fddea6508e6347430eb38fb4))
-   move to new tween library. Smaller bundle for same result ([b41fdde](https://github.com/Akylas/nativescript-chart/commit/b41fddee7ecdc33982baac5ee7f7213fc836937a))

## [1.2.1](https://github.com/Akylas/nativescript-chart/compare/v1.2.0...v1.2.1) (2021-10-11)

### Bug Fixes

-   dont draw circles if null / undefined value ([1f01659](https://github.com/Akylas/nativescript-chart/commit/1f01659cf89762676463102271200167d62f7799))
-   **android:** PathDashEffect fix ([dd2354a](https://github.com/Akylas/nativescript-chart/commit/dd2354a7033a448b40d2f538b342e0dbc2918228))

# [1.2.0](https://github.com/Akylas/nativescript-chart/compare/v1.1.43...v1.2.0) (2021-10-11)

### Bug Fixes

-   full refactoring using latest canvas plugin. Should be faster and use less memory ([cb6b298](https://github.com/Akylas/nativescript-chart/commit/cb6b2982e3d7108bb5e54c89612f66b7c89f8757))

### Features

-   native-api-usage support ([a4eae25](https://github.com/Akylas/nativescript-chart/commit/a4eae255561b9032c29f6f8fc47fbcf871f7801d))

## [1.1.43](https://github.com/Akylas/nativescript-chart/compare/v1.1.42...v1.1.43) (2021-10-06)

### Bug Fixes

-   crash fix when no axis labels ([5aca350](https://github.com/Akylas/nativescript-chart/commit/5aca35093fa993b7116146178d673b8d79501e10))

## [1.1.42](https://github.com/Akylas/nativescript-chart/compare/v1.1.41...v1.1.42) (2021-09-29)

### Bug Fixes

-   improved performances for big data ([5837a60](https://github.com/Akylas/nativescript-chart/commit/5837a608cc29f437624383706071dba6edfb0e77))

## [1.1.41](https://github.com/Akylas/nativescript-chart/compare/v1.1.40...v1.1.41) (2021-08-09)

### Bug Fixes

-   cubic bezier mode fix ([9c03d93](https://github.com/Akylas/nativescript-chart/commit/9c03d937256cc354650ece1bea2eee2bbda102b9))

## [1.1.40](https://github.com/Akylas/nativescript-chart/compare/v1.1.39...v1.1.40) (2021-08-08)

### Bug Fixes

-   horizontal bezier fix ([0b1bf97](https://github.com/Akylas/nativescript-chart/commit/0b1bf972ab8d6ba1515f10043fe1f276fb883196))

## [1.1.39](https://github.com/Akylas/nativescript-chart/compare/v1.1.38...v1.1.39) (2021-07-14)

### Bug Fixes

-   getAxisLabel has viewPortHandler as parameter for user to use ([dd50c42](https://github.com/Akylas/nativescript-chart/commit/dd50c423176ce83009f7f21da04fc021851abde7))
-   line chart clear filter on setValues ([2851f94](https://github.com/Akylas/nativescript-chart/commit/2851f948bf4dca3458cbc74464b975cce0b39aa4))
-   line chart colors fix while zoomed in ([57a81ef](https://github.com/Akylas/nativescript-chart/commit/57a81ef93b8e01cd1772272808f01b96b10821f0))

## [1.1.38](https://github.com/Akylas/nativescript-chart/compare/v1.1.37...v1.1.38) (2021-06-11)

### Bug Fixes

-   ensure we return the closest value if only one ([ce341a7](https://github.com/Akylas/nativescript-chart/commit/ce341a730f75ea1c16a4a3bf7d0c6ad7250a629e))
-   line chart multi colors fixes and perf improvements ([2f5d171](https://github.com/Akylas/nativescript-chart/commit/2f5d171c06def78447042cbed4d92dcc1f9b8c96))

## [1.1.37](https://github.com/Akylas/nativescript-chart/compare/v1.1.36...v1.1.37) (2021-05-25)

### Bug Fixes

-   prevent undefined errors ([e456f10](https://github.com/Akylas/nativescript-chart/commit/e456f10dcb1fda62748ff5e541bdb7a9b3ddee98))

## [1.1.36](https://github.com/Akylas/nativescript-chart/compare/v1.1.35...v1.1.36) (2021-05-19)

### Bug Fixes

-   prevent error on 1 length data ([0f7693a](https://github.com/Akylas/nativescript-chart/commit/0f7693a1badf147ab510f0839e33fb18f730d863))

## [1.1.35](https://github.com/Akylas/nativescript-chart/compare/v1.1.34...v1.1.35) (2021-05-17)

### Bug Fixes

-   another circular fix ([258cb6a](https://github.com/Akylas/nativescript-chart/commit/258cb6ad6f341a5024376b9230cf490d8eb8b2c1))

## [1.1.34](https://github.com/Akylas/nativescript-chart/compare/v1.1.33...v1.1.34) (2021-05-17)

### Bug Fixes

-   prevent circular issue with terser ([ceb95e6](https://github.com/Akylas/nativescript-chart/commit/ceb95e6a936377a89874a212207d624187c56112))

## [1.1.33](https://github.com/Akylas/nativescript-chart/compare/v1.1.32...v1.1.33) (2021-04-12)

### Bug Fixes

-   crash with PieChart and value rendering ([39c027b](https://github.com/Akylas/nativescript-chart/commit/39c027bb7adfd620d00c05fd07fb0f4609d61708))

## [1.1.32](https://github.com/Akylas/nativescript-chart/compare/v1.1.31...v1.1.32) (2021-04-12)

### Bug Fixes

-   CombinedChart supports custom renderer ([9392d3a](https://github.com/Akylas/nativescript-chart/commit/9392d3a6801c4cbda79045992fbaa0e87c0006ce))

### Features

-   LimitLine custom renderer and more options ([b2c0e2a](https://github.com/Akylas/nativescript-chart/commit/b2c0e2a61ad44da72e658f9057f40849fe6b39a8))

## [1.1.31](https://github.com/Akylas/nativescript-chart/compare/v1.1.30...v1.1.31) (2021-04-05)

### Bug Fixes

-   pie chart renderer crash ([078294e](https://github.com/Akylas/nativescript-chart/commit/078294e1191be25b51a73e9cc6692be24112a2c7))

## [1.1.30](https://github.com/Akylas/nativescript-chart/compare/v1.1.29...v1.1.30) (2021-03-23)

### Features

-   clipHighlightToContent chart option ([8dde83f](https://github.com/Akylas/nativescript-chart/commit/8dde83fdb1d2ec7c90abaaa15048993e562143b5))

## [1.1.29](https://github.com/Akylas/nativescript-chart/compare/v1.1.28...v1.1.29) (2021-03-22)

### Bug Fixes

-   applyValueTextStyle fix ([80c1ca4](https://github.com/Akylas/nativescript-chart/commit/80c1ca431d5b74fb7b32e8f69d719ea827bcae5d))
-   clip default fixes ([fcbbe69](https://github.com/Akylas/nativescript-chart/commit/fcbbe69580b328d97f23f59483f84a9d43b11851))
-   limitlines fix ([56bd451](https://github.com/Akylas/nativescript-chart/commit/56bd451d021cb03df04496de068f49b09d21ab46))
-   pinch/pan gestures fix + allow to customize everything about gestures ([5aab748](https://github.com/Akylas/nativescript-chart/commit/5aab74855f0921f5eac2833134de054fec251b14))

## [1.1.28](https://github.com/Akylas/nativescript-chart/compare/v1.1.27...v1.1.28) (2021-03-19)

### Bug Fixes

-   wrong value text size ([b6d64f7](https://github.com/Akylas/nativescript-chart/commit/b6d64f7820eea8365231052f16d48928d1474fab))

## [1.1.27](https://github.com/Akylas/nativescript-chart/compare/v1.1.26...v1.1.27) (2021-03-18)

### Bug Fixes

-   customRenderer methods are optional ([4163f68](https://github.com/Akylas/nativescript-chart/commit/4163f680e33cf64a3ffdc4258520995b748ff02c))

## [1.1.26](https://github.com/Akylas/nativescript-chart/compare/v1.1.25...v1.1.26) (2021-03-18)

### Bug Fixes

-   barchart values offst ([4e6e46b](https://github.com/Akylas/nativescript-chart/commit/4e6e46b551b2918db12f428a349f1febedba6aee))
-   support DataSet “setFillShader” for all charts ([90591f9](https://github.com/Akylas/nativescript-chart/commit/90591f9225d98954ddd1127337777ebe63bb0070))
-   valuesOffset support for all charts ([8fb538f](https://github.com/Akylas/nativescript-chart/commit/8fb538fd256ae12c630b9a357d806cca201ff958))

## [1.1.25](https://github.com/Akylas/nativescript-chart/compare/v1.1.24...v1.1.25) (2021-03-16)

### Bug Fixes

-   broken pan gestures ([800eab8](https://github.com/Akylas/nativescript-chart/commit/800eab8e55c2261d7a1a589fe10852d5e073b858))
-   ensure we create objects in the right order ([c80dc0c](https://github.com/Akylas/nativescript-chart/commit/c80dc0ccf14c754b9ec52da1059b4c4cafa3424c))

## [1.1.24](https://github.com/Akylas/nativescript-chart/compare/v1.1.23...v1.1.24) (2021-03-15)

### Bug Fixes

-   allow negative dragOffset ([a48db74](https://github.com/Akylas/nativescript-chart/commit/a48db74784e5de515c94a0c9f801462344347f4c))
-   wrong paint object used ([045f5cd](https://github.com/Akylas/nativescript-chart/commit/045f5cdcf2896db335ebb49d17e4db0d385842b0))

## [1.1.23](https://github.com/Akylas/nativescript-chart/compare/v1.1.22...v1.1.23) (2021-03-14)

### Bug Fixes

-   Paint , Path … are now created only on demand ([7cc68f9](https://github.com/Akylas/nativescript-chart/commit/7cc68f9d4f5abd83a2574b95dbdac9234d4f86c1))

### Features

-   allow custom gesture params ([1d3d945](https://github.com/Akylas/nativescript-chart/commit/1d3d9453a4885787ab77a8b562d282e2a39ce3f8))

## [1.1.22](https://github.com/Akylas/nativescript-chart/compare/v1.1.21...v1.1.22) (2021-02-26)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [1.1.21](https://github.com/Akylas/nativescript-chart/compare/v1.1.20...v1.1.21) (2021-02-26)

### Bug Fixes

-   a lot of fixes and improvements ([5bbea78](https://github.com/Akylas/nativescript-chart/commit/5bbea78b1c58fa4249708a530e8a6fd141fe4a56))

## [1.1.20](https://github.com/Akylas/nativescript-chart/compare/v1.1.19...v1.1.20) (2021-02-23)

### Bug Fixes

-   prevent crash with Trace enabled ([93839a6](https://github.com/Akylas/nativescript-chart/commit/93839a6aaef4b02ee83a46272d1aaa14d3c245bb))

## [1.1.19](https://github.com/Akylas/nativescript-chart/compare/v1.1.18...v1.1.19) (2021-01-15)

### Features

-   added axis.ensureLastLabel and axis.allowLastLabelAboveMax for custom rendering ([c320127](https://github.com/Akylas/nativescript-chart/commit/c320127cadf2986dec38013aea241453cb5a95da))

## [1.1.18](https://github.com/Akylas/nativescript-chart/compare/v1.1.17...v1.1.18) (2020-11-27)

### Bug Fixes

-   ensure non infinite values ([85cce94](https://github.com/Akylas/nativescript-chart/commit/85cce94aa53c704819e425e1088cc09617f7a684))
-   refactoring for better axis computation ([da5de39](https://github.com/Akylas/nativescript-chart/commit/da5de3950c864174cf6a94582af46df93843b0b4))

## [1.1.17](https://github.com/Akylas/nativescript-chart/compare/v1.1.16...v1.1.17) (2020-11-26)

### Bug Fixes

-   handling extra space was “decaling” axis lines ([20e2322](https://github.com/Akylas/nativescript-chart/commit/20e2322b1f96cdd986465ac4601970b6979ad04f))
-   new log system using Trace so that it can removed in production ([713abda](https://github.com/Akylas/nativescript-chart/commit/713abdaa21e5cb70caaae5b7a1914474b4f60341))
-   no need to compute axis on highlight ([c2b59f3](https://github.com/Akylas/nativescript-chart/commit/c2b59f3432c19665ffdcf16a04319425310c087d))

## [1.1.16](https://github.com/Akylas/nativescript-chart/compare/v1.1.15...v1.1.16) (2020-11-25)

### Bug Fixes

-   correct bar animations when “bottom” is > 0 ([95a3664](https://github.com/Akylas/nativescript-chart/commit/95a3664dc56ff30b13fbeff5cf93a26b03bdf2a3))

## [1.1.15](https://github.com/Akylas/nativescript-chart/compare/v1.1.14...v1.1.15) (2020-11-24)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [1.1.14](https://github.com/Akylas/nativescript-chart/compare/v1.1.13...v1.1.14) (2020-11-23)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [1.1.13](https://github.com/nativescript-community/ui-chart/compare/v1.1.12...v1.1.13) (2020-11-22)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [1.1.12](https://github.com/Akylas/nativescript-chart/compare/v1.1.11...v1.1.12) (2020-11-06)

### Bug Fixes

-   Bar chart highlight rectangles had inaccurate starting y position. ([0d8c546](https://github.com/Akylas/nativescript-chart/commit/0d8c546e474775f0aaa206cdebe1acb64aad246b))
-   dont calculate axis when not enabled ([1ff487d](https://github.com/Akylas/nativescript-chart/commit/1ff487dbd3d246e24f6ccc2a02a04a7473d718b5))
-   draw axis lines anti aliased ([334c8cb](https://github.com/Akylas/nativescript-chart/commit/334c8cbeeb645277af6b42f8fabf28625a5b560c))
-   round chart sizes ([6baa035](https://github.com/Akylas/nativescript-chart/commit/6baa0352b856be715f00cb00a4f58d09ddfd1bca))

### Features

-   Added support for Nativescript ObservableArray. ([eeb52e7](https://github.com/Akylas/nativescript-chart/commit/eeb52e76779ac03d15079f37f26e73ac57f109e8))

## [1.1.11](https://github.com/Akylas/nativescript-chart/compare/v1.1.10...v1.1.11) (2020-11-03)

### Bug Fixes

-   wrong y offset for x labels in some cases ([94ac8e0](https://github.com/Akylas/nativescript-chart/commit/94ac8e0a2a87e258b13ed95fbeca772249efb430))

## [1.1.10](https://github.com/Akylas/nativescript-chart/compare/v1.1.9...v1.1.10) (2020-11-03)

### Bug Fixes

-   dont calculate height if not necessary ([d811bab](https://github.com/Akylas/nativescript-chart/commit/d811babf0c0eb63c83ca3b63eacbb6be0d91c9e6))
-   no recompute lables on animations ([d4faaeb](https://github.com/Akylas/nativescript-chart/commit/d4faaeb538d77cab1eaa89b08c82ab5d831cf276))

## [1.1.9](https://github.com/Akylas/nativescript-chart/compare/v1.1.8...v1.1.9) (2020-11-02)

### Bug Fixes

-   correct high index with filtered data ([c0b93ff](https://github.com/Akylas/nativescript-chart/commit/c0b93ff4b5f35899a739cf82e9adba4eef5c817a))
-   legendrender fix ([439ffa6](https://github.com/Akylas/nativescript-chart/commit/439ffa62c9d7cc93893cf8f97e3675385dc97723))
-   multi colors line chart with custom x key ([240946d](https://github.com/Akylas/nativescript-chart/commit/240946d7b70627c4de284a20c16632804eefb5e2))

## [1.1.8](https://github.com/Akylas/nativescript-chart/compare/v1.1.7...v1.1.8) (2020-10-30)

### Bug Fixes

-   colors per x access ([311f6dc](https://github.com/Akylas/nativescript-chart/commit/311f6dc64587b5e6d50ab38c958c7ff3837f5e15))
-   correctly draw fill per x ([57e8a9b](https://github.com/Akylas/nativescript-chart/commit/57e8a9bb97dc2c40d156b288fc9968267f3db54e))
-   crash when using colors per x ([537a7c0](https://github.com/Akylas/nativescript-chart/commit/537a7c09ae7cf7a9770c649a09a56774ac2d52be))

## [1.1.7](https://github.com/Akylas/nativescript-chart/compare/v1.1.6...v1.1.7) (2020-10-28)

### Bug Fixes

-   Corrected bottom position for x axis line. ([6677152](https://github.com/Akylas/nativescript-chart/commit/66771525bd91911335dd43068f64cca4ed1db8a8))

## [1.1.6](https://github.com/Akylas/nativescript-chart/compare/v1.1.5...v1.1.6) (2020-10-26)

### Bug Fixes

-   Format was breaking if number was non-decimal zero. ([33d0a7a](https://github.com/Akylas/nativescript-chart/commit/33d0a7a9f34e0febc72713c270c330e7eb2ed478))
-   no need to set textSize everytime. Done in component ([5f1dcdc](https://github.com/Akylas/nativescript-chart/commit/5f1dcdc70743e33c0dbf18bc482f55a2933bcbcf))

## [1.1.5](https://github.com/Akylas/nativescript-chart/compare/v1.1.4...v1.1.5) (2020-10-23)

### Bug Fixes

-   axis label were being truncated ([0355070](https://github.com/Akylas/nativescript-chart/commit/035507096825e8ba3b43fa93af6f4284cef55945))

## [1.1.4](https://github.com/Akylas/nativescript-chart/compare/v1.1.3...v1.1.4) (2020-10-22)

### Bug Fixes

-   offset computation fix ([1c440c2](https://github.com/Akylas/nativescript-chart/commit/1c440c2bf3d7918ad5d4f04b32ef68f7aeb782d0))
-   some optimisations ([b15fe42](https://github.com/Akylas/nativescript-chart/commit/b15fe42ea6b56c3c57f156a345ae6b96c5a414da))

### Features

-   setDrawLabelsBehindData ([d2e8bdd](https://github.com/Akylas/nativescript-chart/commit/d2e8bddfcb4e8d3aaeacc08b7ae0b7f43c98eb07))
-   setSuggestedAxisMinimum and setSuggestedAxisMaximum ([aead8af](https://github.com/Akylas/nativescript-chart/commit/aead8afafdb9e9826de0edc7e5755cf1797934c7))

## [1.1.3](https://github.com/Akylas/nativescript-chart/compare/v1.1.2...v1.1.3) (2020-10-21)

### Bug Fixes

-   logging fix ([18b928a](https://github.com/Akylas/nativescript-chart/commit/18b928adf47f3280fc90e830e0bb1b62e760a550))

### Features

-   setClipDataToContent ([922ea80](https://github.com/Akylas/nativescript-chart/commit/922ea801feba3f79bd7b3f8efe3601a371ffdcdf))

## [1.1.2](https://github.com/Akylas/nativescript-chart/compare/v1.1.1...v1.1.2) (2020-10-20)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [1.1.1](https://github.com/Akylas/nativescript-chart/compare/v1.1.0...v1.1.1) (2020-10-20)

### Bug Fixes

-   fix for charts using only right axis ([e6ce46c](https://github.com/Akylas/nativescript-chart/commit/e6ce46c5c56bf526d8195648c2ac3273e70dbfe0))
-   gesture handling rewrite and bug fixes ([2b7c92a](https://github.com/Akylas/nativescript-chart/commit/2b7c92a1e805374878171610296d8e6dbc5d2570))
-   HighlightEventData ([aa046be](https://github.com/Akylas/nativescript-chart/commit/aa046be6e5459a76ea4385aaca37da6f3a6d2829))
-   rename event to highlight ([7c1f4af](https://github.com/Akylas/nativescript-chart/commit/7c1f4afce098fbec148198eafeeddd656e10a2f0))
-   use custom install for coherence ([46d27b1](https://github.com/Akylas/nativescript-chart/commit/46d27b171cc926eca01fb596347adf6e91b259c8))

# [1.1.0](https://github.com/Akylas/nativescript-chart/compare/v1.0.4...v1.1.0) (2020-10-19)

### Features

-   you can now use shapes as icon ([c07575b](https://github.com/Akylas/nativescript-chart/commit/c07575b8c7f58acf6ebd7682a712fb1d92d59ea7))

## [1.0.4](https://github.com/Akylas/nativescript-chart/compare/v1.0.3...v1.0.4) (2020-10-16)

### Bug Fixes

-   broken axis rendereing ([10f97c1](https://github.com/Akylas/nativescript-chart/commit/10f97c12d584430955a6197fd75b0efbfbf179c1))
-   fix for isIgnoringOffsets ([1114a12](https://github.com/Akylas/nativescript-chart/commit/1114a121ce0d278075a3bd32f53e7dc57bad92f4))
-   icons not drawing ([b321e57](https://github.com/Akylas/nativescript-chart/commit/b321e573a088866eabd9b34df0e8acf563d25789))
-   rewrote HWA handling ([3716a84](https://github.com/Akylas/nativescript-chart/commit/3716a845b3a862620fbb45b96a1be99e21866065))
-   speed improvements ([b55f796](https://github.com/Akylas/nativescript-chart/commit/b55f79627d60675eaf7fcc3c2ff4868a25757ce4))

### Features

-   first draft of full custom renderer ([cc43215](https://github.com/Akylas/nativescript-chart/commit/cc43215bb13f52656707f427ec9bb037e70b4fe4))

## [1.0.3](https://github.com/Akylas/nativescript-chart/compare/v1.0.2...v1.0.3) (2020-10-15)

### Bug Fixes

-   missing export ([0adb5e0](https://github.com/Akylas/nativescript-chart/commit/0adb5e003dc5c11cf5ff44384456314fc2c1e87e))

### Features

-   axis iggnoreOffsets and barchart custom renderer ([2f9c169](https://github.com/Akylas/nativescript-chart/commit/2f9c16929e78cd4b676c3ead00343315cbb64339))

## [1.0.2](https://github.com/Akylas/nativescript-chart/compare/v1.0.1...v1.0.2) (2020-09-30)

### Bug Fixes

-   trying to ensure it does not fail on install ([b45d340](https://github.com/Akylas/nativescript-chart/commit/b45d3404a584ec4dda5c833c589f2f82c1cf7e22))

## [1.0.1](https://github.com/nativescript-community/ui-chart/compare/v1.0.0...v1.0.1) (2020-09-30)

### Bug Fixes

-   Highlighting got a bit broken for some charts during 'getEntryXValue' update. ([f3a1515](https://github.com/nativescript-community/ui-chart/commit/f3a15155fcb10fc8d5407146818f8491b3fbf493))

### Features

-   **demo:** First work on plain ts demo ([dacb20c](https://github.com/nativescript-community/ui-chart/commit/dacb20c6f425719fa76432f810f4c03a5cc24c46))

# [1.0.0](https://github.com/Akylas/nativescript-chart/compare/v0.0.37...v1.0.0) (2020-09-29)

### Bug Fixes

-   allow no dataset ([d4c67cf](https://github.com/Akylas/nativescript-chart/commit/d4c67cffc25bc8664d9e6cfd9414430cb63595d8))
-   almost everything is working! ([241ec78](https://github.com/Akylas/nativescript-chart/commit/241ec7839a9a7672e8e2c831ee44fe692af99860))
-   broken readme list ([e74bb1f](https://github.com/Akylas/nativescript-chart/commit/e74bb1fc20f124282ead9d2c9088ca77295ee387))
-   Corrected paths ([f16c93b](https://github.com/Akylas/nativescript-chart/commit/f16c93b1562f399da084c37053fc96bf1ae3944d))
-   fixed all transformers ([f912f6f](https://github.com/Akylas/nativescript-chart/commit/f912f6f5308ee0e42fc8e701d2d90048de9d235b))
-   github repos and stars not working ([968ea94](https://github.com/Akylas/nativescript-chart/commit/968ea94b44528236eb4e10792ec6ce215f5094f3))
-   more transformer fixes ([f9f0bb9](https://github.com/Akylas/nativescript-chart/commit/f9f0bb9705259b83d9d9af431f255a4a2366d13e))
-   nativeView 'undefined' error caused by scheduled interval. ([3307b6b](https://github.com/Akylas/nativescript-chart/commit/3307b6b55014d859b26668c86cc1ab2fa24cc4a3))
-   RadarChart to LineChart renaming ([121afdc](https://github.com/Akylas/nativescript-chart/commit/121afdce66d6962afe8748fb8590199ce153f038))
-   square shape drawing fix ([ea3cd68](https://github.com/Akylas/nativescript-chart/commit/ea3cd68e6c658c73dfb715a9266c7aaba833789c))

### Features

-   missing charts ([24243fd](https://github.com/Akylas/nativescript-chart/commit/24243fdd7b518880c3c94f6e26854e2a69619339))

## [0.0.37](https://github.com/Akylas/nativescript-chart/compare/v0.0.36...v0.0.37) (2020-09-28)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.36](https://github.com/Akylas/nativescript-chart/compare/v0.0.35...v0.0.36) (2020-09-27)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.35](https://github.com/Akylas/nativescript-chart/compare/v0.0.34...v0.0.35) (2020-09-27)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.34](https://github.com/Akylas/nativescript-chart/compare/v0.0.33...v0.0.34) (2020-09-27)

### Bug Fixes

-   dont render axis line if not necessary ([9977223](https://github.com/Akylas/nativescript-chart/commit/997722396bb71b63db85d852868adf66b2c7cfaf))
-   removed unecessary computeAxis ([d916ee8](https://github.com/Akylas/nativescript-chart/commit/d916ee8531c6761969371a6d938f02890281b166))
-   reset minmax if values cleared ([3234332](https://github.com/Akylas/nativescript-chart/commit/3234332a925545ad5b0e5675c69ac6e51d285664))

## [0.0.33](https://github.com/Akylas/nativescript-chart/compare/v0.0.32...v0.0.33) (2020-09-27)

### Bug Fixes

-   allow string colors ([6f3317e](https://github.com/Akylas/nativescript-chart/commit/6f3317e890c034876d4682efdcd0f6251f1bd3a3))
-   check for axis enabled ([d3782d4](https://github.com/Akylas/nativescript-chart/commit/d3782d40957b3354cd4f6c6b1a4ff28e04c8d725))
-   default parameters ([895fb05](https://github.com/Akylas/nativescript-chart/commit/895fb056fce57649acb7ca0b7d6144a1161f2747))
-   defaut system font ([b27b1cb](https://github.com/Akylas/nativescript-chart/commit/b27b1cbf5c7b1ab73957d7ec0d5bddad6e8fdc97))
-   some radar chart fixes ([2171052](https://github.com/Akylas/nativescript-chart/commit/217105294dae63ee9e3d19eb5728da605dd90038))

## [0.0.32](https://github.com/Akylas/nativescript-chart/compare/v0.0.31...v0.0.32) (2020-09-22)

### Bug Fixes

-   **ios:** dont use bitmap canvas ([d279a97](https://github.com/Akylas/nativescript-chart/commit/d279a97d363f88c05dc1e7b3fa4ec5559000085f))

### Features

-   **demo:** Generate random colors for Pie Chart. ([af02e06](https://github.com/Akylas/nativescript-chart/commit/af02e0698090a93b50dbf88f855f02d1240d988f))
-   Primary implementation for Pie Chart. ([fd7602a](https://github.com/Akylas/nativescript-chart/commit/fd7602a97457d7d9948ec7629853301ad8e490bb))

## [0.0.31](https://github.com/Akylas/nativescript-chart/compare/v0.0.30...v0.0.31) (2020-09-18)

### Bug Fixes

-   HorizontalBarChart X bounds check was incorrect. ([b26e2c7](https://github.com/Akylas/nativescript-chart/commit/b26e2c70f26f8a7e5ed49a7bf6e1462495905997))

### Features

-   Proper visualization of negative Y values for bar charts. ([82389a2](https://github.com/Akylas/nativescript-chart/commit/82389a2628da04e9c278c623a6f7002ee4283509))

## [0.0.30](https://github.com/nativescript-community/nativescript-chart/compare/v0.0.29...v0.0.30) (2020-09-07)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.29](https://github.com/nativescript-community/nativescript-chart/compare/v0.0.28...v0.0.29) (2020-09-07)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.28](https://github.com/nativescript-community/nativescript-chart/compare/v0.0.27...v0.0.28) (2020-09-06)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.27](https://github.com/nativescript-community/nativescript-chart/compare/v0.0.26...v0.0.27) (2020-09-05)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.26](https://github.com/nativescript-community/ui-chart/compare/v0.0.25...v0.0.26) (2020-08-26)

### Bug Fixes

-   Defined barWidth not applying to chart. ([42febf2](https://github.com/nativescript-community/ui-chart/commit/42febf26363400574ae4ad065f3f59ade201089e))

## [0.0.25](https://github.com/nativescript-community/ui-chart/compare/v0.0.24...v0.0.25) (2020-06-19)

### Bug Fixes

-   a little bigger grid line for better rendering ([2b1481f](https://github.com/nativescript-community/ui-chart/commit/2b1481fa28f30d95704c4bf618c4125da08df700))

## [0.0.24](https://github.com/nativescript-community/ui-chart/compare/v0.0.23...v0.0.24) (2020-06-18)

### Bug Fixes

-   correctly handle resetZoom ([5ebd1b9](https://github.com/nativescript-community/ui-chart/commit/5ebd1b97c1e3a29e15a67313721cbfe4e60bb28a))
-   custom highlight set high entry ([cf85b61](https://github.com/nativescript-community/ui-chart/commit/cf85b61aedf0d6fd4fb88d671123988d4a521663))
-   filter too small lines for better/faster rendering ([d5e7b09](https://github.com/nativescript-community/ui-chart/commit/d5e7b0908330d4bd4f4d1526c468ddc6721ef03b))
-   use highlight draw flag ([301eaaa](https://github.com/nativescript-community/ui-chart/commit/301eaaae87cff6521f29845b6c5800c90de1fc57))

### Features

-   flag to disable highlight lines ([9b1dda4](https://github.com/nativescript-community/ui-chart/commit/9b1dda4749c1b7c074741b9d2f0ee2cb793400ba))

## [0.0.23](https://github.com/nativescript-community/ui-chart/compare/v0.0.22...v0.0.23) (2020-06-17)

### Bug Fixes

-   applying filtering when necessary ([ad99dc6](https://github.com/nativescript-community/ui-chart/commit/ad99dc6d95021907098af42403b79b16e39a7282))
-   missing from drawValues changes ([82adf4b](https://github.com/nativescript-community/ui-chart/commit/82adf4b9393ea833380cfc04800a40cd67a43e91))
-   more flexible drawValues and value formatter ([7c1fbac](https://github.com/nativescript-community/ui-chart/commit/7c1fbac8c8e3530e8f2bfa0e7c6019294dff9df5))
-   rollback because of crash with circles ([423b79a](https://github.com/nativescript-community/ui-chart/commit/423b79a83c26814cc0152197d1f37ff9b0969f5e))
-   signature fixes ([c0abe7b](https://github.com/nativescript-community/ui-chart/commit/c0abe7b403ec82d47861570995d7aeae1a3b3ec3))

### Features

-   filtering support! ([11e26e3](https://github.com/nativescript-community/ui-chart/commit/11e26e33c99aeb10c8afabbb010e0d6528a6c887))
-   working multicolors line ([341ba6d](https://github.com/nativescript-community/ui-chart/commit/341ba6d5993850b870774c68123558d39b370dd4))

## [0.0.22](https://github.com/nativescript-community/ui-chart/compare/v0.0.21...v0.0.22) (2020-06-16)

### Bug Fixes

-   cubic line rendering ([adafd84](https://github.com/nativescript-community/ui-chart/commit/adafd84d48043161d7735a9e27acb990dbd89aa5))

## [0.0.21](https://github.com/nativescript-community/ui-chart/compare/v0.0.20...v0.0.21) (2020-06-15)

### Bug Fixes

-   support latest Canvas plugin. working on multiple colors per dataset ([95a33a5](https://github.com/nativescript-community/ui-chart/commit/95a33a56e8936b574c0eea3f89c8897a2a52b78b))

## [0.0.20](https://github.com/nativescript-community/ui-chart/compare/v0.0.19...v0.0.20) (2020-05-21)

### Bug Fixes

-   sideEffects for tree shacking ([ec1aa9a](https://github.com/nativescript-community/ui-chart/commit/ec1aa9a808ebfcd0e2a1027d74fb5fff9d5dc018))

## [0.0.19](https://github.com/nativescript-community/ui-chart/compare/v0.0.18...v0.0.19) (2020-05-21)

### Bug Fixes

-   esm using import for tree shaking ([e493fc6](https://github.com/nativescript-community/ui-chart/commit/e493fc6c62f276a5be6fa1bb03974da03999cccc))

## [0.0.18](https://github.com/nativescript-community/ui-chart/compare/v0.0.17...v0.0.18) (2020-05-21)

### Bug Fixes

-   full esm support ([c12ff77](https://github.com/nativescript-community/ui-chart/commit/c12ff7783cee70ccb5c3d517687e5b5a3ad1512b))

## [0.0.17](https://github.com/nativescript-community/ui-chart/compare/v0.0.16...v0.0.17) (2020-05-20)

### Features

-   axis option to not draw limitlines ([b22d641](https://github.com/nativescript-community/ui-chart/commit/b22d641f374c8371d6090dc6b32534202ecdfbfd))

## [0.0.16](https://github.com/nativescript-community/ui-chart/compare/v0.0.15...v0.0.16) (2020-05-02)

**Note:** Version bump only for package @nativescript-community/ui-chart

## [0.0.15](https://github.com/nativescript-community/ui-chart/compare/v0.0.14...v0.0.15) (2020-05-02)

### Bug Fixes

-   a few fixes ([663ea99](https://github.com/nativescript-community/ui-chart/commit/663ea995718a4b20f1bb9a309963868ba805ba61))

## [0.0.14](https://github.com/nativescript-community/ui-chart/compare/v0.0.13...v0.0.14) (2020-02-07)

### Bug Fixes

-   disable icons by default ([392ae00](https://github.com/nativescript-community/ui-chart/commit/392ae00031e8c58605d41ab17588e9d2e0d14938))
-   dont convert extra offset ([115935f](https://github.com/nativescript-community/ui-chart/commit/115935f06e9afd53d96e671c9279f9043f1b42a2))
-   reset values colors ([9767ebf](https://github.com/nativescript-community/ui-chart/commit/9767ebf2ff53d6cda371eecf9744afdec2225869))

### Features

-   fill shader support ([58ff562](https://github.com/nativescript-community/ui-chart/commit/58ff5622e57586ca596d22b997ad4d2c0868bdd8))
-   values label offset ([354bf64](https://github.com/nativescript-community/ui-chart/commit/354bf64cef124f60feccca50eb1e08a807e734bb))

## [0.0.13](https://github.com/nativescript-community/ui-chart/compare/v0.0.12...v0.0.13) (2020-01-20)

### Bug Fixes

-   handle empty set or null values ([b1eef1e](https://github.com/nativescript-community/ui-chart/commit/b1eef1e50c58a6127de30d9730eeea904f45b69b))

## [0.0.12](https://github.com/nativescript-community/ui-chart/compare/v0.0.11...v0.0.12) (2020-01-17)

### Bug Fixes

-   alawys use drawPath for now ([f5c0d6d](https://github.com/nativescript-community/ui-chart/commit/f5c0d6d5091c8fee12252f3a071e8d8fd0b43cf7))
-   correctly ignore undefined points ([9ae2b61](https://github.com/nativescript-community/ui-chart/commit/9ae2b61138d904e421b12f66b37e4e2490b3808c))
-   fixed fill transparency ([5f8e917](https://github.com/nativescript-community/ui-chart/commit/5f8e917172a60c0556cf78b94ce06d6e3f10771d))
-   no need to enable pinch ([fbf36bf](https://github.com/nativescript-community/ui-chart/commit/fbf36bfb5a7f881481542ddbcd51f1c81c310b9b))
-   only call refresh when necessary ([ece31f0](https://github.com/nativescript-community/ui-chart/commit/ece31f066fd6c62b97d02d9ee63e84ebc2a28ea2))
-   smaller grid line by default ([a96d512](https://github.com/nativescript-community/ui-chart/commit/a96d512f4905560d0b8297d15fa8e1e7235ecc2f))
-   values size fix ([dd3c736](https://github.com/nativescript-community/ui-chart/commit/dd3c73685af17cbd0de3c5859c29ff3f4fe008ae))

## [0.0.11](https://github.com/nativescript-community/ui-chart/compare/v0.0.10...v0.0.11) (2020-01-17)

### Bug Fixes

-   correctly enable gestures for pinch ([6214f05](https://github.com/nativescript-community/ui-chart/commit/6214f05c45fa0ae6921eac84a3d4e3db85f19f7d))

## [0.0.10](https://github.com/nativescript-community/ui-chart/compare/v0.0.9...v0.0.10) (2020-01-16)

### Bug Fixes

-   a few fixes ([471d73b](https://github.com/nativescript-community/ui-chart/commit/471d73bfc74c98c81b30f4fb6ff53b014f791492))
-   prevent infinite loop ([c0c1f8b](https://github.com/nativescript-community/ui-chart/commit/c0c1f8bacce665ffdf5d6c0021a76fa527d578b4))

## [0.0.9](https://github.com/nativescript-community/ui-chart/compare/v0.0.8...v0.0.9) (2020-01-16)

### Bug Fixes

-   dont calcuate min/max for hidden sets ([5cb3c01](https://github.com/nativescript-community/ui-chart/commit/5cb3c01b9e68fad7d0f855fecf9635aec4655f60))
-   invalidate on notifyDataChanged ([4dae12d](https://github.com/nativescript-community/ui-chart/commit/4dae12d80c0d8a72dfc25e57d2e97f8dd0d62332))

## [0.0.8](https://github.com/nativescript-community/ui-chart/compare/v0.0.7...v0.0.8) (2020-01-14)

### Bug Fixes

-   more fixes ([052a6f7](https://github.com/nativescript-community/ui-chart/commit/052a6f74867977a9a21e80a94ddb413cde4fc5b2))

## [0.0.7](https://github.com/nativescript-community/ui-chart/compare/v0.0.6...v0.0.7) (2020-01-14)

### Bug Fixes

-   bunch of fixes. Changed default values ([c749909](https://github.com/nativescript-community/ui-chart/commit/c749909203f370eb57d883f154104f9e91691388))

## [0.0.6](https://github.com/nativescript-community/ui-chart/compare/v0.0.5...v0.0.6) (2020-01-14)

### Bug Fixes

-   some fixes ([cfb43ec](https://github.com/nativescript-community/ui-chart/commit/cfb43ec5147fb77926574ff27728da9ceb185684))

## [0.0.5](https://github.com/nativescript-community/ui-chart/compare/v0.0.4...v0.0.5) (2020-01-14)

### Bug Fixes

-   removed logs ([534a1a3](https://github.com/nativescript-community/ui-chart/commit/534a1a31566e13c9a91677d21e697208ea85ab1e))

## [0.0.4](https://github.com/nativescript-community/ui-chart/compare/v0.0.3...v0.0.4) (2020-01-14)

### Bug Fixes

-   demo fix ([7deba56](https://github.com/nativescript-community/ui-chart/commit/7deba56a7a48e71e2015cb85d97120a735f6117c))
-   ticks disabled by default ([234973d](https://github.com/nativescript-community/ui-chart/commit/234973dd3acc9c23d2aa6fad7940bbd3663b7c66))

## [0.0.3](https://github.com/nativescript-community/ui-chart/compare/v0.0.2...v0.0.3) (2020-01-13)

### Bug Fixes

-   bring anti alias to ios ([54b9751](https://github.com/nativescript-community/ui-chart/commit/54b97517354a5d5f5f7e2172d25637781def2f5d))
-   cleanup ([7895cd6](https://github.com/nativescript-community/ui-chart/commit/7895cd640ac63e41f9067dd065fd394adb2452dc))
-   dash lines not rendered correctly on ios ([d234a88](https://github.com/nativescript-community/ui-chart/commit/d234a882d467166998c4da33336c9ea564c5cb3a))

### Features

-   disable gesture by default, improved gestures handling ([f32b625](https://github.com/nativescript-community/ui-chart/commit/f32b62571d4883c014d96c90b0dcbf73da113cb5))

## [0.0.2](https://github.com/nativescript-community/ui-chart/compare/v0.0.1...v0.0.2) (2020-01-11)

**Note:** Version bump only for package @nativescript-community/ui-chart

## 0.0.1 (2020-01-11)

### Bug Fixes

-   dont set entries if undefined ([1b3d1f8](https://github.com/nativescript-community/ui-chart/commit/1b3d1f8479f46fa1f5948d47c0a7efaad32f0148))

### Features

-   improved ([e260f0a](https://github.com/nativescript-community/ui-chart/commit/e260f0a289faed36dd574afbaeebde385675e878))
