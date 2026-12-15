# @jack-henry/jh-icons

## 3.0.0-beta.0

### Major Changes

- [#294](https://github.com/Banno/jack-henry-design-system/pull/294) [`2bc5539`](https://github.com/Banno/jack-henry-design-system/commit/2bc553931361ce22ff18b91644d47ef2fdda27fe) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Bumps all packages to v3.0.0 for the initial V3 beta release.

## 2.2.1

### Patch Changes

- [#408](https://github.com/Banno/jack-henry-design-system/pull/408) [`24c1de0`](https://github.com/Banno/jack-henry-design-system/commit/24c1de0704af2a21582c0403e187e5e70ea5cfb5) Thanks [@abissier](https://github.com/abissier)! - `generate-wc.js` now renders icon components with a node template instead of hygen.

## 2.2.0

### Minor Changes

- [#329](https://github.com/Banno/jack-henry-design-system/pull/329) [`a9ebb17`](https://github.com/Banno/jack-henry-design-system/commit/a9ebb17914447e25893ad73655bfa9e215ae3728) Thanks [@abissier](https://github.com/abissier)! - Adds arrow-rotate-left and ellipsis-vertical icons.

- [#330](https://github.com/Banno/jack-henry-design-system/pull/330) [`aec4f73`](https://github.com/Banno/jack-henry-design-system/commit/aec4f736781bac427d20d5459bdf2b1513ba289a) Thanks [@abissier](https://github.com/abissier)! - Generates icons with new size fallback styles.

### Patch Changes

- [#303](https://github.com/Banno/jack-henry-design-system/pull/303) [`efbec00`](https://github.com/Banno/jack-henry-design-system/commit/efbec00e22ee28d6450b6c2030edf1a97de6f579) Thanks [@stephhubka](https://github.com/stephhubka)! - `generate-wc.js` now resolves its hygen template relative to the script instead of the current working directory, so it works from any cwd. Repeated identical failures are grouped into a single line with a count, and a missing-template failure names the path where the template was expected.

## 2.1.2

### Patch Changes

- [#238](https://github.com/Banno/jack-henry-design-system/pull/238) [`b945c11`](https://github.com/Banno/jack-henry-design-system/commit/b945c11b5b3c760d206322a77dae3d1e7ef3e5fa) Thanks [@stephhubka](https://github.com/stephhubka)! - [icons] bug fix - generate-wc.js now reports generation failures and exits non-zero instead of always reporting success.

## 2.1.1

### Patch Changes

- [#276](https://github.com/Banno/jack-henry-design-system/pull/276) [`1c3374a`](https://github.com/Banno/jack-henry-design-system/commit/1c3374a30735e945844b4f3cab403da5c3eb5343) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [icons] updates icon generation script and corrects robot-sparkles icon class name.

## 2.1.0

### Minor Changes

- [#213](https://github.com/Banno/jack-henry-design-system/pull/213) [`134c663`](https://github.com/Banno/jack-henry-design-system/commit/134c663512bb066b0d0e6cf9faf83095a049f63c) Thanks [@abissier](https://github.com/abissier)! - [robot sparkles] adds robot sparkles icon.

### Patch Changes

- [#225](https://github.com/Banno/jack-henry-design-system/pull/225) [`3270bdd`](https://github.com/Banno/jack-henry-design-system/commit/3270bdd2813dec23908a498d1034b63d9e7698f1) Thanks [@mayabuserde](https://github.com/mayabuserde)! - It fixes a bug in the icon generation template and regenerates the wc-icons.
