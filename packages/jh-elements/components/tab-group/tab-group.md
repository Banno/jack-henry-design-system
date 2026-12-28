<!--
SPDX-FileCopyrightText: 2026 Jack Henry

SPDX-License-Identifier: Apache-2.0
-->

# jh-tab-group

Intent file for `jh-tab-group`. The API lives in `custom-elements.json`; this file covers purpose, choice, and composition.

## Purpose

Switches between groups of related content within the same context.

## Use when

- Several groups of related content share one context, and one group is shown at a time.

## Don't use when

- None.

## Defaults

- `size="medium"`, copied onto each `jh-tab` and onto the overflow controls.
- Selection keeps the current tab. Otherwise it uses the first tab with `selected`, then the first enabled tab.
- Setting `selected` on a tab from script updates the visible panel and does not dispatch `jh-change`.
- Overflow controls render only while the tab list overflows. Each click reveals the next hidden tab in that direction and does not wrap. A control is disabled when the list is already scrolled to that end.

## Composition

- `slot="jh-tab-group-tabs"`: `jh-tab` elements. Anything else in the slot is ignored.
- `slot="default"`: `jh-tab-panel` elements, one per tab, in the same order. Each panel is matched to the tab at the same index. Anything else in the slot is ignored.
- Overflow controls are `jh-button` elements rendered by the group, not slotted.

## Accessibility

- The tab list has `role="tablist"`. `accessible-label` sets its `aria-label`.
- The group sets `aria-controls` on each tab and `aria-labelledby` on the panel at the same index.
- Roving tabindex: one enabled tab is `tabindex="0"` (the selected tab, or the first enabled tab). Other enabled tabs are `-1`. Disabled tabs have `tabindex` removed.
- ArrowLeft and ArrowRight move focus among enabled tabs and wrap. They do not change the selection. Click, Enter, or Space on a tab selects it and dispatches `jh-change`.
- `jh-change` carries `e.detail.state.selectedIndex`, `e.detail.reference.tab`, and `e.detail.reference.panel`.
- Overflow controls are `tabindex="-1"` and `aria-hidden="true"`.

## Style hooks

Hooks are listed in the manifest under `cssProperties`.

| Zone | Lane | Notes |
|---|---|---|
| list (`--jh-tab-group-list-color-border`) | tune | Border under the tab list and the overflow controls. |
| radius (`--jh-tab-border-radius`) | tune | Shared by the tabs and the overflow controls. |
| overflow control (`--jh-tab-group-nav-button-color-background-*`, `--jh-tab-group-nav-button-color-border-*`, `--jh-tab-group-nav-button-icon-color-fill-*`) | tune | States: enabled, hover, active, disabled. Passed through to the control's tertiary button hooks. |
| size | mechanism | Change via the attribute. It also sets the size of the tabs. |
| keyboard behavior, panel matching, overflow scrolling, gap | fixed | No hook. |

## Do not

- Do not put anything other than `jh-tab` in `slot="jh-tab-group-tabs"`.
- Do not put anything other than `jh-tab-panel` in `slot="default"`.
- Do not rely on tab order and panel order differing. Matching is by index.
- Do not expect `jh-change` when `selected` is set from script.
- Do not expect ArrowLeft or ArrowRight to select a tab. They only move focus.
