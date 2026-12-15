# @jack-henry/jh-elements

## 3.0.0-beta.0

### Major Changes

- [#294](https://github.com/Banno/jack-henry-design-system/pull/294) [`2bc5539`](https://github.com/Banno/jack-henry-design-system/commit/2bc553931361ce22ff18b91644d47ef2fdda27fe) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Bumps all packages to v3.0.0 for the initial V3 beta release.

### Minor Changes

- [#283](https://github.com/Banno/jack-henry-design-system/pull/283) [`de1241c`](https://github.com/Banno/jack-henry-design-system/commit/de1241caf30af5cbe1991cd073868b9582ee4895) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Adds layout primitives hstack and vstack

- [#284](https://github.com/Banno/jack-henry-design-system/pull/284) [`77c843d`](https://github.com/Banno/jack-henry-design-system/commit/77c843dc4379d97e8d8f1ba2b069c1142235f8c4) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Adds layout primitive z-stack

### Patch Changes

- Updated dependencies [[`59f2f69`](https://github.com/Banno/jack-henry-design-system/commit/59f2f692c742c966fa150e94716a698bbff35f36), [`2bc5539`](https://github.com/Banno/jack-henry-design-system/commit/2bc553931361ce22ff18b91644d47ef2fdda27fe)]:
  - @jack-henry/jh-tokens@3.0.0-beta.0
  - @jack-henry/jh-icons@3.0.0-beta.0

## 2.7.0

### Minor Changes

- [#337](https://github.com/Banno/jack-henry-design-system/pull/337) [`b832eb3`](https://github.com/Banno/jack-henry-design-system/commit/b832eb340faa03eff9185d6547c20b1db7adb3ed) Thanks [@stephhubka](https://github.com/stephhubka)! - [badge] adds `appearance` (negative | neutral). Neutral is not customizable. The existing `--jh-badge-color-background-enabled` and `--jh-badge-color-text-enabled` hooks apply to the negative (default) appearance only. Docs clarify that `count="0"` renders "0".

- [#417](https://github.com/Banno/jack-henry-design-system/pull/417) [`501b8ab`](https://github.com/Banno/jack-henry-design-system/commit/501b8ab7fea0c2fa0b91d462cc6cefbdc5606618) Thanks [@abissier](https://github.com/abissier)! - Reflects the input label.

- [#424](https://github.com/Banno/jack-henry-design-system/pull/424) [`2b6e423`](https://github.com/Banno/jack-henry-design-system/commit/2b6e42381c555944e31d27f514716d788d00e4b6) Thanks [@abissier](https://github.com/abissier)! - Adds a `novalidate` attribute to the validation controller, `jh-input`, `jh-checkbox`, `jh-checkbox-group`, and `jh-radio-group` so consumers providing their own validation can opt out of the built-in `ValidationController`.

- [#428](https://github.com/Banno/jack-henry-design-system/pull/428) [`89c11ef`](https://github.com/Banno/jack-henry-design-system/commit/89c11effdef1b229342ca5be776bc95c852aeda3) Thanks [@abissier](https://github.com/abissier)! - jh-dialog: adds padding to dialog body when header and footer are not present. Vertically centers the first line of the header with the small dismiss button.

- [#425](https://github.com/Banno/jack-henry-design-system/pull/425) [`71aa4c9`](https://github.com/Banno/jack-henry-design-system/commit/71aa4c9358e9b0737e3e29671fe8d919bb1b7ea7) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Select] move to native popover API.

- [#418](https://github.com/Banno/jack-henry-design-system/pull/418) [`28f0ad2`](https://github.com/Banno/jack-henry-design-system/commit/28f0ad275f4e4cf6bbc1d25e64e2ee211e82069f) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Add tab component

- [#420](https://github.com/Banno/jack-henry-design-system/pull/420) [`1868faa`](https://github.com/Banno/jack-henry-design-system/commit/1868faa7d00392e4e56c74543385ba5accde8ac8) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Add tab group component

- [#419](https://github.com/Banno/jack-henry-design-system/pull/419) [`a8264de`](https://github.com/Banno/jack-henry-design-system/commit/a8264def8d4e74dc28b4ce94e0b37737b88cca45) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Add tab panel component

- [#427](https://github.com/Banno/jack-henry-design-system/pull/427) [`f7bfaa1`](https://github.com/Banno/jack-henry-design-system/commit/f7bfaa1bab79d8ea49044c3d5f7a41666de262f2) Thanks [@abissier](https://github.com/abissier)! - Event API: e.detail.state.value now preserves falsy values (0, '', false) instead of returning null.

### Patch Changes

- [#430](https://github.com/Banno/jack-henry-design-system/pull/430) [`4ff00f6`](https://github.com/Banno/jack-henry-design-system/commit/4ff00f62f79739c014f9b1f1fed89fab544375d5) Thanks [@stephhubka](https://github.com/stephhubka)! - Fix five @cssprop names with a trailing dash in tag and radio, use the same readonly description on jh-input, jh-select, and jh-textarea, and remove the Tag truncation section from the tag group docs.

- [#423](https://github.com/Banno/jack-henry-design-system/pull/423) [`d0ff529`](https://github.com/Banno/jack-henry-design-system/commit/d0ff52933fc9185f6774ccabbe576a1160eaa47a) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Select] Correct styling hooks that were not working.

- [#432](https://github.com/Banno/jack-henry-design-system/pull/432) [`40931da`](https://github.com/Banno/jack-henry-design-system/commit/40931da128b24b38e9a2779f0372f0254d01c832) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Bump dev dependencies and apply overrides to clear vulnerabilities.

- [#404](https://github.com/Banno/jack-henry-design-system/pull/404) [`6ebdb63`](https://github.com/Banno/jack-henry-design-system/commit/6ebdb6387ff44e7b67cfeb630feca50284e5dc4b) Thanks [@stephhubka](https://github.com/stephhubka)! - jh-select: 4px offset between input and menu (visual change)

## 2.6.0

### Minor Changes

- [#355](https://github.com/Banno/jack-henry-design-system/pull/355) [`c3c15fc`](https://github.com/Banno/jack-henry-design-system/commit/c3c15fc3602c04b919b6d3304cf5e17aea56bc67) Thanks [@stephhubka](https://github.com/stephhubka)! - Card adds tokens for elevation and border width.

- [#408](https://github.com/Banno/jack-henry-design-system/pull/408) [`7d4876a`](https://github.com/Banno/jack-henry-design-system/commit/7d4876a639251b616b64838a754e2ab79d373b3d) Thanks [@abissier](https://github.com/abissier)! - Moves component templates to node script from hygen.

- [#402](https://github.com/Banno/jack-henry-design-system/pull/402) [`509d333`](https://github.com/Banno/jack-henry-design-system/commit/509d333c281575b309d4099ebf728ecc8a04cf9f) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Tooltip] refactors tooltip to use the Popover API and anchor() and other improvements.

- [#400](https://github.com/Banno/jack-henry-design-system/pull/400) [`0bb4b06`](https://github.com/Banno/jack-henry-design-system/commit/0bb4b06488c0f0abc8959b6dd87a0cd785deada9) Thanks [@abissier](https://github.com/abissier)! - Replaces global and alias token references with primitive and semantic namespace.

- [#398](https://github.com/Banno/jack-henry-design-system/pull/398) [`b8eb97a`](https://github.com/Banno/jack-henry-design-system/commit/b8eb97a7b2992807475c4efd1f9c88849cfb76d7) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Radio] Move aria-checked and aria-disabled to ElementInternals.

- [#407](https://github.com/Banno/jack-henry-design-system/pull/407) [`1dabc59`](https://github.com/Banno/jack-henry-design-system/commit/1dabc59772c1650f719fccf35f3ee07a0844ada8) Thanks [@abissier](https://github.com/abissier)! - Add dialog component.

### Patch Changes

- [#353](https://github.com/Banno/jack-henry-design-system/pull/353) [`9eca4a4`](https://github.com/Banno/jack-henry-design-system/commit/9eca4a4a435dfd5cd5d8871291c4693729dcefe9) Thanks [@stephhubka](https://github.com/stephhubka)! - Card keeps `header-divider-inset="0"` and `footer-divider-inset="0"`, and the media slot follows `--jh-card-border-radius`. Docs for padding, the header slot, and the media radius are corrected.

- Updated dependencies [[`243d092`](https://github.com/Banno/jack-henry-design-system/commit/243d09243d15022a418ee8cf2e7dec1287eb5192), [`805e876`](https://github.com/Banno/jack-henry-design-system/commit/805e876cf2a90c0bf05860c08082176fa96bed57), [`24c1de0`](https://github.com/Banno/jack-henry-design-system/commit/24c1de0704af2a21582c0403e187e5e70ea5cfb5), [`0b891fb`](https://github.com/Banno/jack-henry-design-system/commit/0b891fb7988d3a9598bd1fdc280a7de8c97502e4)]:
  - @jack-henry/jh-tokens@2.2.0
  - @jack-henry/jh-icons@2.2.1

## 2.5.0

### Minor Changes

- [#358](https://github.com/Banno/jack-henry-design-system/pull/358) [`dacb9c2`](https://github.com/Banno/jack-henry-design-system/commit/dacb9c24c018534b7f1c953cd60cf62cee9b2ab6) Thanks [@stephhubka](https://github.com/stephhubka)! - Secondary and tertiary buttons tint on hover, focus, and active instead of filling solid brand blue. Only a primary button is a solid brand block.

- [#357](https://github.com/Banno/jack-henry-design-system/pull/357) [`d29df3c`](https://github.com/Banno/jack-henry-design-system/commit/d29df3c656ce8b2228df8aae4cf672d0d6aa802a) Thanks [@stephhubka](https://github.com/stephhubka)! - Add a neutral appearance to jh-button for actions that should not draw attention. Neutral is outlined with a `--jh-border-control-color` border.

- [#374](https://github.com/Banno/jack-henry-design-system/pull/374) [`11209a9`](https://github.com/Banno/jack-henry-design-system/commit/11209a91e085e8d6cb54c2f2930a140112d01d73) Thanks [@abissier](https://github.com/abissier)! - Adds validation controller.

- [#381](https://github.com/Banno/jack-henry-design-system/pull/381) [`3907418`](https://github.com/Banno/jack-henry-design-system/commit/39074189f40b6bb70d0163fed1e035c3e58b0d52) Thanks [@abissier](https://github.com/abissier)! - Wraps text at word boundaries instead of splitting words mid-word in notification default slot.

- [#375](https://github.com/Banno/jack-henry-design-system/pull/375) [`0ddfecd`](https://github.com/Banno/jack-henry-design-system/commit/0ddfecd4000cacfe3625823a0dbad7dd3e6b237f) Thanks [@abissier](https://github.com/abissier)! - Implements validation controller in input, checkbox group, and radio group.

- [#391](https://github.com/Banno/jack-henry-design-system/pull/391) [`5ae5e1d`](https://github.com/Banno/jack-henry-design-system/commit/5ae5e1d61ca5831b3f4e5f90fc9d42a760a1be33) Thanks [@abissier](https://github.com/abissier)! - Adds validation support for single checkbox control.

- [#377](https://github.com/Banno/jack-henry-design-system/pull/377) [`9ff3149`](https://github.com/Banno/jack-henry-design-system/commit/9ff3149c0757b612b1b5c85f86b881bc76102b47) Thanks [@abissier](https://github.com/abissier)! - Adds min and max required properties to checkbox group.

- [#382](https://github.com/Banno/jack-henry-design-system/pull/382) [`34c57a1`](https://github.com/Banno/jack-henry-design-system/commit/34c57a16c2fbcd62cc3f5446fdd94a9f9ee94996) Thanks [@abissier](https://github.com/abissier)! - Radio: prevents page scroll when selected via space key

- [#391](https://github.com/Banno/jack-henry-design-system/pull/391) [`6654cad`](https://github.com/Banno/jack-henry-design-system/commit/6654cadf0bffb1f84dc96f3fcabb754d2aa51424) Thanks [@abissier](https://github.com/abissier)! - Updates component documentation relating to validation.

### Patch Changes

- [#383](https://github.com/Banno/jack-henry-design-system/pull/383) [`c0bf384`](https://github.com/Banno/jack-henry-design-system/commit/c0bf38482d0dc5c928ce7fa3df137a4f8a55adfe) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Input and Select] clicking icons or other non-interactive content inside the input field now focuses the input, so `focusin` and `focusout` fire as expected.

- [#356](https://github.com/Banno/jack-henry-design-system/pull/356) [`5428b3e`](https://github.com/Banno/jack-henry-design-system/commit/5428b3e60c1fd6cb32648a4bb03615f0a4c9692e) Thanks [@stephhubka](https://github.com/stephhubka)! - [Divider] uses logical margins so the horizontal inset starts from the inline-start edge in right-to-left layouts.

## 2.4.0

### Minor Changes

- [#256](https://github.com/Banno/jack-henry-design-system/pull/256) [`dd7df61`](https://github.com/Banno/jack-henry-design-system/commit/dd7df6110e44c6c57529e25ac96dbdcf20ba05a8) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Select] adds searchable filtering, custom values (allow-custom), and screen-reader announcements; updates docs and stories.

- [#348](https://github.com/Banno/jack-henry-design-system/pull/348) [`6710f3c`](https://github.com/Banno/jack-henry-design-system/commit/6710f3c57b3421f42de80dd7bbf2507114b73a5e) Thanks [@abissier](https://github.com/abissier)! - Sets type email on input element so component can be validated against type mismatch.

### Patch Changes

- [#328](https://github.com/Banno/jack-henry-design-system/pull/328) [`31d557a`](https://github.com/Banno/jack-henry-design-system/commit/31d557aa9aa9c63c14174c6997e64748a497c738) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Input and Select] removes unused active styles and related styling hooks.

- Updated dependencies [[`265d0cc`](https://github.com/Banno/jack-henry-design-system/commit/265d0cc42f374fc890440c68e674b88f7420b199), [`a9ebb17`](https://github.com/Banno/jack-henry-design-system/commit/a9ebb17914447e25893ad73655bfa9e215ae3728), [`efbec00`](https://github.com/Banno/jack-henry-design-system/commit/efbec00e22ee28d6450b6c2030edf1a97de6f579), [`aec4f73`](https://github.com/Banno/jack-henry-design-system/commit/aec4f736781bac427d20d5459bdf2b1513ba289a)]:
  - @jack-henry/jh-tokens@2.1.0
  - @jack-henry/jh-icons@2.2.0

## 2.3.0

### Minor Changes

- [#222](https://github.com/Banno/jack-henry-design-system/pull/222) [`3ddf1d0`](https://github.com/Banno/jack-henry-design-system/commit/3ddf1d058a65c4adc0f8b0988e373b1c14de206d) Thanks [@abissier](https://github.com/abissier)! - [input] adds prefix, suffix, and horizontal-align properties"

- [#49](https://github.com/Banno/jack-henry-design-system/pull/49) [`0c80119`](https://github.com/Banno/jack-henry-design-system/commit/0c80119ee046887f69b924003e25d622b5b4270d) Thanks [@mayabuserde](https://github.com/mayabuserde)! - Adds TypeScript related docs.

- [#326](https://github.com/Banno/jack-henry-design-system/pull/326) [`e01fde9`](https://github.com/Banno/jack-henry-design-system/commit/e01fde997f780212aff264f279e3bbb85b9fb506) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [#47](https://github.com/Banno/jack-henry-design-system/pull/47) [`94871e4`](https://github.com/Banno/jack-henry-design-system/commit/94871e4aa7292f5742ea427a753fb6aeb96bb31e) - Adds TypeScript and IDE support to `jh-elements` (Thanks [@mayabuserde](https://github.com/mayabuserde)!)

- [#298](https://github.com/Banno/jack-henry-design-system/pull/298) [`e9c48d6`](https://github.com/Banno/jack-henry-design-system/commit/e9c48d606facc99df33afdce9c6586d0e365d3c2) Thanks [@abissier](https://github.com/abissier)! - jh-table bugfix: corrects sorted cell id reference

- [#222](https://github.com/Banno/jack-henry-design-system/pull/222) [`cd538f0`](https://github.com/Banno/jack-henry-design-system/commit/cd538f0aadb8f92fab3f691cbdbb769b3bb7193c) Thanks [@abissier](https://github.com/abissier)! - [input currency] adds jh-input-currency component.

### Patch Changes

- [#233](https://github.com/Banno/jack-henry-design-system/pull/233) [`ef01a9b`](https://github.com/Banno/jack-henry-design-system/commit/ef01a9ba43eb05c4b146b59c1a68a7ca7240fd7a) Thanks [@stephhubka](https://github.com/stephhubka)! - [badge] fixes single-digit badges rendering oval and stabilizes multi-digit width. Rendered badge width changes: a single-digit count is now a 16x16 circle rather than ~15x16, and multi-digit counts no longer shift width depending on which digits are shown. Vertical centering of the count is now explicit rather than incidental.

- [#240](https://github.com/Banno/jack-henry-design-system/pull/240) [`f91efd1`](https://github.com/Banno/jack-henry-design-system/commit/f91efd15cfa9a262615c1e82bfbc8c12fb3a3729) Thanks [@stephhubka](https://github.com/stephhubka)! - [icon] bug fix - an absent or unrecognized size attribute no longer renders the icon at the SVG's intrinsic size; it now falls back to the documented medium default.

- [#312](https://github.com/Banno/jack-henry-design-system/pull/312) [`983772c`](https://github.com/Banno/jack-henry-design-system/commit/983772c52a537248f6626d33d3f7b0f3b72cf79e) Thanks [@stephhubka](https://github.com/stephhubka)! - [icon] bug fix - the `medium` size fallback now applies only when the `size` attribute is absent. An unrecognized `size` value is no longer corrected to `medium` and renders at the SVG's intrinsic size so the error stays visible, per RFC 7 Amendment 1.

- [#239](https://github.com/Banno/jack-henry-design-system/pull/239) [`93a9223`](https://github.com/Banno/jack-henry-design-system/commit/93a92234d036cd3f49df9162499da6ccf4a3cd7c) Thanks [@stephhubka](https://github.com/stephhubka)! - [icon] docs - corrects the documented size attribute values in the style hook descriptions, adds size and style hook documentation, and rewrites the accessibility guidance around decorative vs. meaningful icons.

- [#235](https://github.com/Banno/jack-henry-design-system/pull/235) [`6ca874d`](https://github.com/Banno/jack-henry-design-system/commit/6ca874d72a9bb354c4f5a7a5fefd92ce6eb1b94d) Thanks [@stephhubka](https://github.com/stephhubka)! - [divider, card, and list-item] replaces the hardcoded `jh-divider` margins with the `--jh-dimension-400` token, corrects the inset component token name in the divider, card, and list-item docs from `--jh-divider-inset-space` to `--jh-divider-space-inset`, and adds appearance guidance to the divider docs covering the `--jh-divider-border-style` token.

- Updated dependencies [[`b945c11`](https://github.com/Banno/jack-henry-design-system/commit/b945c11b5b3c760d206322a77dae3d1e7ef3e5fa)]:
  - @jack-henry/jh-icons@2.1.2

## 2.2.0

### Minor Changes

- [#257](https://github.com/Banno/jack-henry-design-system/pull/257) [`5f3c13a`](https://github.com/Banno/jack-henry-design-system/commit/5f3c13ae7dcdc9326215d6db61b96ea3a6b3e760) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Input] fixes an input mask bug and adds skip over fixed chars

- [#281](https://github.com/Banno/jack-henry-design-system/pull/281) [`94cd6b7`](https://github.com/Banno/jack-henry-design-system/commit/94cd6b791fd070bfb3fa07d024b6b2179b3f4d3f) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Menu] adds overflow styling hooks and updates docs

- [#282](https://github.com/Banno/jack-henry-design-system/pull/282) [`1dca422`](https://github.com/Banno/jack-henry-design-system/commit/1dca42227cc6a0ef390142d9abb94cb052427838) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Select] corrects the menu hiding logic and updates menu-flipping method

- [#275](https://github.com/Banno/jack-henry-design-system/pull/275) [`7e5f2d7`](https://github.com/Banno/jack-henry-design-system/commit/7e5f2d7942a10698b3bd31e7ba7f086a0592efa8) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [input-password] it confines the jh-select event to the component itself.

### Patch Changes

- Updated dependencies [[`1c3374a`](https://github.com/Banno/jack-henry-design-system/commit/1c3374a30735e945844b4f3cab403da5c3eb5343)]:
  - @jack-henry/jh-icons@2.1.1

## 2.1.0

### Minor Changes

- [#217](https://github.com/Banno/jack-henry-design-system/pull/217) [`8222449`](https://github.com/Banno/jack-henry-design-system/commit/82224492162c3740ffa1d77d18456daded4e8c07) Thanks [@abissier](https://github.com/abissier)! - [button] adds progress track color styling hooks.

- [#125](https://github.com/Banno/jack-henry-design-system/pull/125) [`daa6c15`](https://github.com/Banno/jack-henry-design-system/commit/daa6c15e555e1d6ac69c54c698fc34259482d486) Thanks [@abissier](https://github.com/abissier)! - [input number] adds input number component and input size styling hook to jh-input.

- [#218](https://github.com/Banno/jack-henry-design-system/pull/218) [`bc2b9cc`](https://github.com/Banno/jack-henry-design-system/commit/bc2b9cc09cb31311c63ffca08e163932a9774858) Thanks [@abissier](https://github.com/abissier)! - [button] corrects button width when set to pending state.

- [#198](https://github.com/Banno/jack-henry-design-system/pull/198) [`3551f19`](https://github.com/Banno/jack-henry-design-system/commit/3551f190718c0b349130499e2bd9585122f7120e) Thanks [@abissier](https://github.com/abissier)! - [tag] adds dismiss method property to jh-dismiss method.

- [#220](https://github.com/Banno/jack-henry-design-system/pull/220) [`c790305`](https://github.com/Banno/jack-henry-design-system/commit/c79030539fb304af2b5a06448591e678a3b6e3d8) Thanks [@abissier](https://github.com/abissier)! - [input-password] corrects disabled styles on the toggle password button

- [#203](https://github.com/Banno/jack-henry-design-system/pull/203) [`413991a`](https://github.com/Banno/jack-henry-design-system/commit/413991aa599a2afa382ed8f14b71fc667463b1bc) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Divider] It adds a vertical divider option.

- [#202](https://github.com/Banno/jack-henry-design-system/pull/202) [`394d859`](https://github.com/Banno/jack-henry-design-system/commit/394d85949f6ebeb3b0c37d7168fa0603ebdf5691) Thanks [@abissier](https://github.com/abissier)! - [radio] adds checked property to jh-change event.

- [#221](https://github.com/Banno/jack-henry-design-system/pull/221) [`69826f4`](https://github.com/Banno/jack-henry-design-system/commit/69826f4c35c52de01701b3457e5e4d8ea5aab382) Thanks [@abissier](https://github.com/abissier)! - [checkbox] adds value property to jh-change event description.

- [#201](https://github.com/Banno/jack-henry-design-system/pull/201) [`8c2fcb0`](https://github.com/Banno/jack-henry-design-system/commit/8c2fcb018c218c5cbf0aff70b08e9d35218ded90) Thanks [@abissier](https://github.com/abissier)! - [switch] adds checked property to jh-change event.

- [#204](https://github.com/Banno/jack-henry-design-system/pull/204) [`e30b9ca`](https://github.com/Banno/jack-henry-design-system/commit/e30b9cad50b25181e661a6d8f805b4b38a44a961) Thanks [@abissier](https://github.com/abissier)! - [checkbox-group] adds jh-chnage event and related event properties.

- [#199](https://github.com/Banno/jack-henry-design-system/pull/199) [`1762e90`](https://github.com/Banno/jack-henry-design-system/commit/1762e9023c89297c79c2cf91a1793cd16258f680) Thanks [@abissier](https://github.com/abissier)! - [toast and notification] adds dismiss method property to jh-change event"

- [#224](https://github.com/Banno/jack-henry-design-system/pull/224) [`8413f34`](https://github.com/Banno/jack-henry-design-system/commit/8413f3447b04a1f955d606457f4ab1de10db6e16) Thanks [@abissier](https://github.com/abissier)! - [toast controller] extends jh-toast-controller component off of JhElement

### Patch Changes

- [#223](https://github.com/Banno/jack-henry-design-system/pull/223) [`0501204`](https://github.com/Banno/jack-henry-design-system/commit/0501204b2f36a601f260ca117e6fc7a514aa3946) Thanks [@mayabuserde](https://github.com/mayabuserde)! - [Table] It removes the scrollbar gutter space and locks down the height of the rows in the scrollable table.

- Updated dependencies [[`3270bdd`](https://github.com/Banno/jack-henry-design-system/commit/3270bdd2813dec23908a498d1034b63d9e7698f1), [`134c663`](https://github.com/Banno/jack-henry-design-system/commit/134c663512bb066b0d0e6cf9faf83095a049f63c)]:
  - @jack-henry/jh-icons@2.1.0
