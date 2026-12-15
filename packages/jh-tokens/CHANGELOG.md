# @jack-henry/jh-tokens

## 3.0.0-beta.0

### Major Changes

- [#294](https://github.com/Banno/jack-henry-design-system/pull/294) [`2bc5539`](https://github.com/Banno/jack-henry-design-system/commit/2bc553931361ce22ff18b91644d47ef2fdda27fe) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Bumps all packages to v3.0.0 for the initial V3 beta release.

### Minor Changes

- [#290](https://github.com/Banno/jack-henry-design-system/pull/290) [`59f2f69`](https://github.com/Banno/jack-henry-design-system/commit/59f2f692c742c966fa150e94716a698bbff35f36) Thanks [@abissier](https://github.com/abissier)! - Adds typography utility classes and related fonts.
# @jack-henry/jh-tokens

## 2.2.0

### Minor Changes

- [#395](https://github.com/Banno/jack-henry-design-system/pull/395) [`243d092`](https://github.com/Banno/jack-henry-design-system/commit/243d09243d15022a418ee8cf2e7dec1287eb5192) Thanks [@stephhubka](https://github.com/stephhubka)! - Add breakpoint tokens (sm/md/lg/xl)

- [#345](https://github.com/Banno/jack-henry-design-system/pull/345) [`805e876`](https://github.com/Banno/jack-henry-design-system/commit/805e876cf2a90c0bf05860c08082176fa96bed57) Thanks [@stephhubka](https://github.com/stephhubka)! - [tokens] Update the gray primitive ramp to match the Figma v2 Forge Kit. Adds two grays: `color.gray.0` (`#ffffff`) and `color.gray.1000` (`#000000`). Makes four dark grays one step darker: `gray.800` is `[#343434](https://github.com/Banno/jack-henry-design-system/issues/343434)` (was `#3e3e3e`), `gray.850` is `#2c2c2c` (was `[#343434](https://github.com/Banno/jack-henry-design-system/issues/343434)`), `gray.900` is `[#202020](https://github.com/Banno/jack-henry-design-system/issues/202020)` (was `#2c2c2c`), and `gray.950` is `[#161616](https://github.com/Banno/jack-henry-design-system/issues/161616)` (was `[#202020](https://github.com/Banno/jack-henry-design-system/issues/202020)`). Dark mode surfaces (page, containers, dividers) and light mode primary text change visually as a result. No token is renamed or removed.

- [#401](https://github.com/Banno/jack-henry-design-system/pull/401) [`0b891fb`](https://github.com/Banno/jack-henry-design-system/commit/0b891fb7988d3a9598bd1fdc280a7de8c97502e4) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Updates Style Dictionary scripts and token files to primitive/semantic verbiage.

## 2.1.0

### Minor Changes

- [#340](https://github.com/Banno/jack-henry-design-system/pull/340) [`265d0cc`](https://github.com/Banno/jack-henry-design-system/commit/265d0cc42f374fc890440c68e674b88f7420b199) Thanks [@stephhubka](https://github.com/stephhubka)! - [tokens] `font.family.sans` now leads with Figtree: `Figtree, 'Roboto Flex', Roboto, Helvetica, Arial, sans-serif`. Matches the stack Anvil libraries already ship. Roboto Flex stays as the next fallback, so apps that don't load Figtree render as before. Figtree is added to `assets/fonts` for self-hosting.
