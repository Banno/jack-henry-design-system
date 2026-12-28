<!--
SPDX-FileCopyrightText: 2026 Jack Henry

SPDX-License-Identifier: Apache-2.0
-->

# jh-tab-panel

Intent file for `jh-tab-panel`. The API lives in `custom-elements.json`; this file covers purpose, choice, and composition.

## Purpose

Holds the content for one tab.

## Use when

- The content belongs to a `jh-tab` inside `jh-tab-group`.

## Don't use when

- None.

## Defaults

- The element role is `tabpanel`.
- A missing `id` is generated. A missing `tabindex` is set to `0`.
- Inside `jh-tab-group`, the panel for the selected tab is shown. Every other panel is `hidden`.

## Composition

- `slot="default"`: the panel content.
- Place the panel in `jh-tab-group`'s `slot="default"`, at the same index as its `jh-tab`.

## Accessibility

- The group sets `aria-labelledby` to the id of the tab at the same index.
- A hidden panel is `display: none`, so only the shown panel is in the tab sequence.
- The shown panel can take keyboard focus. The outline uses `--jh-tab-panel-color-focus`.

## Style hooks

Hooks are listed in the manifest under `cssProperties`.

| Zone | Lane | Notes |
|---|---|---|
| padding (`--jh-tab-panel-space-padding-top`, `--jh-tab-panel-space-padding-right`, `--jh-tab-panel-space-padding-bottom`, `--jh-tab-panel-space-padding-left`) | tune | |
| text (`--jh-tab-panel-color-text`) | tune | |
| background (`--jh-tab-panel-color-background-enabled`) | tune | |
| focus (`--jh-tab-panel-color-focus`) | tune | Outline when the panel itself is focused. |
| visibility | mechanism | `jh-tab-group` sets `hidden`. The panel has no attributes of its own. |
| font | fixed | No hook. |

## Do not

- Do not place a `jh-tab-panel` outside `jh-tab-group` and expect it to show or hide with a tab.
- Do not give the panel a different index from its `jh-tab`. The group pairs them by position.
