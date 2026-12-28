<!--
SPDX-FileCopyrightText: 2026 Jack Henry

SPDX-License-Identifier: Apache-2.0
-->

# jh-dialog

Intent file for `jh-dialog`. The API lives in `custom-elements.json`; this file covers purpose, choice, and composition.

## Purpose

Puts a task or an important piece of information in a modal window above the main content.

## Use when

- The person needs to attend to a task or information that sits on top of the main content.

## Don't use when

- None.

## Defaults

- `size="medium"` (max-width 640px). `small` is 480px and `large` is 800px. At a viewport of 440px or smaller, max-width is not applied and the dialog fills the viewport.
- Closed until `open` is set or `show()` is called. `close()` sets `open` to false and dispatches `jh-close` with `closeMethod` `programmatic`.
- The dismiss button is shown. `hide-dismiss-button` removes it and blocks a backdrop click.
- `remove-on-dismiss` is off. The dismiss button, a backdrop click, and Escape dispatch `jh-close` and leave the dialog open unless that attribute is set or `open` is set to false.
- Header and footer dividers are off. `show-header-divider` and `show-footer-divider` add them. `header-inset` and `footer-inset` default to 0.

## Composition

- `slot="default"`: body content.
- `slot="jh-dialog-media"`: media at the top. Border, object-fit, and similar styling are left to the slotted content.
- `slot="jh-dialog-header"`: header content. This is the dialog's accessible name.
- `slot="jh-dialog-footer"`: footer content, such as action buttons.
- `slot="jh-dialog-dismiss-icon"`: replaces the dismiss button's default `jh-icon-xmark`.

## Accessibility

- When `slot="jh-dialog-header"` has content, the dialog is named with `aria-labelledby`. An empty header slot removes that name.
- `dismiss-button-accessible-label` is the dismiss button's accessible name.
- While open, the dialog is modal. Tab and Shift+Tab stay inside it.
- `e.detail.reference.closeMethod` on `jh-close` is `dismiss-button`, `backdrop-click`, `escape`, or `programmatic`.
- A backdrop dismiss requires the press and the release both to land on the backdrop. `hide-dismiss-button` blocks that path. Escape still dispatches `jh-close`.
- When the body overflows, the body is in the tab sequence.

## Style hooks

Hooks are listed in the manifest under `cssProperties`.

| Zone | Lane | Notes |
|---|---|---|
| container (`--jh-dialog-color-background`, `--jh-dialog-border-radius`, `--jh-dialog-shadow`, `--jh-dialog-dimension-max-width`, `--jh-dialog-dimension-padding-horizontal`) | tune | At 440px or smaller, the radius and shadow fallbacks are `0` and `none`, and max-width is not applied. |
| overlay (`--jh-dialog-overlay-color-background`, `--jh-dialog-overlay-dimension-padding-horizontal`, `--jh-dialog-overlay-dimension-padding-vertical`) | tune | Color and space between the viewport edges and the dialog. |
| media (`--jh-dialog-media-aspect-ratio`, `--jh-dialog-media-space-padding`) | tune | |
| header (`--jh-dialog-header-color-text`) | tune | |
| body (`--jh-dialog-default-color-text`) | tune | |
| footer (`--jh-dialog-footer-color-text`) | tune | |
| size, open, dismiss, dividers, insets | mechanism | Change via the attribute. |
| focus trap, open and close motion, dismiss-button chrome, divider, type | fixed | No hook. |

## Do not

- Do not treat a dismiss as closing the dialog. It closes only when `remove-on-dismiss` is set or `open` is set to false.
- Do not rely on a backdrop click when `hide-dismiss-button` is set.
- Do not leave `slot="jh-dialog-header"` empty when the dialog needs an accessible name.
