<!--
SPDX-FileCopyrightText: 2026 Jack Henry

SPDX-License-Identifier: Apache-2.0
-->

# jh-tab

Intent file for `jh-tab`. The API lives in `custom-elements.json`; this file covers purpose, choice, and composition.

## Purpose

Selects one group of related content within the same context.

## Use when

- The person switches between groups of related content that share a context.
- The tab is placed in a `jh-tab-group` tabs slot, beside a `jh-tab-panel` at the same position.

## Don't use when

- None.

## Defaults

- `size="medium"` (`--jh-dimension-1000` tall). `small` is `--jh-dimension-800`. Inside `jh-tab-group`, the group sets every tab's `size` to the group's `size`.
- `selected` is false. A disabled tab is not shown or announced as selected.
- Omitting `label` shows an icon-only tab.

## Composition

- `slot="jh-tab-left"` and `slot="jh-tab-right"`: an icon on that side of the label. A slotted `jh-icon-*` is set to `aria-hidden="true"` and `size="medium"`.
- `label` is the visible text. With no label and content in exactly one of the two icon slots, the tab is square.

## Accessibility

- The element role is `tab`.
- `accessible-label` sets `aria-label`. It is required for an icon-only tab.
- Click, Enter, and Space activate the tab. A disabled tab does not activate.
- `aria-selected` is true only when the tab is selected and not disabled. `disabled` sets `aria-disabled`.
- A tab with no `tabindex` sets it to `0`. Inside `jh-tab-group`, the group replaces that with roving tabindex.

## Style hooks

Hooks are listed in the manifest under `cssProperties`. State suffixes are `enabled`, `focus`, `hover`, `active`, and `disabled`.

| Zone | Lane | Notes |
|---|---|---|
| container (`--jh-tab-size`, `--jh-tab-border-radius`, `--jh-tab-color-background-*`, `--jh-tab-color-border-*`) | tune | Background and border cover each state. |
| label (`--jh-tab-label-color-text-*`) | tune | |
| icon (`--jh-tab-icon-color-fill-*`) | tune | Sets the slotted icon's fill. |
| focus (`--jh-tab-color-focus`) | tune | Outline color. |
| selected (`--jh-tab-color-border-selected`) | tune | Bottom indicator. Not shown when the tab is disabled. |
| `--jh-tab-opacity-disabled` | tune | |
| size, selected, disabled, label | mechanism | Change via the attribute. Inside a group, `size` follows the group. |
| padding, font, indicator thickness and position, icon size | fixed | No hook. |

## Do not

- Do not set `selected` on a disabled tab and expect it to be announced as selected.
- Do not omit `accessible-label` on an icon-only tab.
- Do not give a tab inside `jh-tab-group` its own `size`. The group overwrites it.
