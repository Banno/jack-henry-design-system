// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

/**
 * The select component allows users to choose a single option from a list of predefined values.
 *
 * [Select Storybook Documentation](https://main--68f8e6a25b256d0ef89b13e6.chromatic.com/?path=/docs/components-select--docs)
 *
 * @cssprop --jh-select-input-field-border-radius - The input field border radius. Defaults to `--jh-border-radius-100`.
 * @cssprop --jh-select-input-field-color-background - The input field background-color. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-select-icon-color-fill - The select icons color. Defaults to `--jh-color-content-secondary-enabled`.
 * @cssprop --jh-select-menu-z-index - The menu z-index. Defaults to `--jh-z-index-positive-1000`.
 * @cssprop --jh-select-menu-border-radius - The menu border-radius. Defaults to `--jh-border-radius-200`.
 * @cssprop --jh-select-menu-shadow - The menu box-shadow. Defaults to `--jh-shadow-high`.
 * @cssprop --jh-select-menu-color-background - The menu container background-color. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-select-menu-space-padding - The menu container padding. Defaults to `--jh-dimension-200 0`.
 * @cssprop --jh-select-menu-size-max-width - The menu maximum width. Defaults to `none`.
 * @cssprop --jh-select-menu-size-min-width - The menu minimum width. Defaults to `none`.
 * @cssprop --jh-select-menu-size-max-height - The menu maximum height. Defaults to `480px`.
 * @cssprop --jh-select-input-field-color-border-error - The input field border-color when invalid. Defaults to `--jh-border-error-color`.
 * @cssprop --jh-select-label-color-text - The label text color. Defaults to `--jh-color-content-primary-enabled`.
 * @cssprop --jh-select-helper-color-text - The helper-text text color. Defaults to `jh-color-content-secondary-enabled`.
 * @cssprop --jh-select-required-color-text - The required indicator color. Defaults to `jh-color-content-negative-enabled`.
 * @cssprop --jh-select-optional-color-text - The optional indicator text color. Defaults to `jh-color-content-primary-enabled`.
 * @cssprop --jh-select-value-color-text - The value text color. Defaults to `jh-color-content-primary-enabled`.
 * @cssprop --jh-select-input-field-color-border-enabled - The input field border-color. Defaults to `--jh-border-control-color`.
 * @cssprop --jh-select-input-field-color-border-focus - The input field border-color when in focus. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-select-input-color-focus - The input field outline when it receives keyboard focus. Defaults to `--jh-border-focus-color`.
 * @cssprop --jh-select-input-field-color-border-hover - The input field border-color when hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-select-input-field-color-border-disabled - The input field border-color when disabled. Defaults to `--jh-border-control-color`.
 * @cssprop --jh-select-opacity-disabled - The select opacity when disabled. Defaults to `--jh-opacity-disabled`.
 * @cssprop --jh-select-error-color-text - The error message text color. Defaults to `jh-color-content-negative-enabled`.
 * @cssprop --jh-select-item-size-height - The list item height. Defaults to `auto`.
 * @cssprop --jh-select-item-space-padding-right - The list item right padding. Defaults to `--jh-dimension-600`.
 * @cssprop --jh-select-item-space-padding-left - The list item left padding. Defaults to `--jh-dimension-600`.
 * @cssprop --jh-select-item-color-text - The list item text color. Defaults to `--jh-color-content-primary-enabled`.
 * @cssprop --jh-select-item-color-background-enabled - The list item background color. Defaults to `transparent`.
 * @cssprop --jh-select-item-color-background - The list item background color. Defaults to `transparent`.
 * @cssprop --jh-select-item-color-background-focus - The list item background color when focused. Defaults to `--jh-color-container-primary-hover`.
 * @cssprop --jh-select-item-color-focus - The list item outline color when focused. Defaults to `--jh-border-focus-color`.
 * @cssprop --jh-select-item-color-background-hover - The list item background color when hovered. Defaults to `--jh-color-container-primary-hover`.
 * @cssprop --jh-select-item-color-background-active - The list item background color when active. Defaults to `--jh-color-container-primary-active`.
 * @cssprop --jh-select-item-color-background-selected - The list item background color when selected. Defaults to `--jh-color-container-primary-selected`.
 * @cssprop --jh-select-item-color-border-selected - The list item border color when selected. Defaults to `--jh-border-selected-color`.
 * @cssprop --jh-select-item-space-padding-left-indent - The additional left padding for grouped list items. Defaults to `--jh-dimension-200`.
 * @cssprop --jh-select-item-icon-color-fill - The list item icon color, such as the custom-add option icon. Defaults to `--jh-color-content-secondary-enabled`.
 * @cssprop --jh-select-no-results-color-text - The text color for the "no results" message. Defaults to `--jh-color-content-secondary-enabled`.
 *
 * @slot jh-select-trigger-left - Use to insert an element such as an icon on the left side of the select input field.
 * @slot jh-select-trigger-open - Use to replace the default chevron icon displayed when the select menu is open.
 * @slot jh-select-trigger-closed - Use to replace the default chevron icon displayed when the select menu is closed.
 *
 * @event jh-change - Dispatched when the selected value changes. Event payload includes the `value` and can be accessed via `e.detail.state.value`.
 * @event jh-custom-add - Dispatched when a user commits a custom value not present in `options`. The value is available via `e.detail.state.value`. Authors can listen to persist the value into `options`.
 *
 * @customElement jh-select
*/
export class JhSelect extends JhInput {
    static get styles(): import("lit").CSSResult[];
    static get properties(): {
        allowCustom: {
            type: BooleanConstructor;
            attribute: string;
        };
        menuPosition: {
            type: StringConstructor;
            reflect: boolean;
            attribute: string;
        };
        options: {
            type: ArrayConstructor;
            attribute: boolean;
        };
        flipDisabled: {
            type: BooleanConstructor;
            attribute: string;
        };
        searchable: {
            type: BooleanConstructor;
            reflect: boolean;
        };
        noResultsText: {
            type: StringConstructor;
            attribute: string;
        };
    };
    /**
     * Sets the position of the dropdown menu relative to the input field. The menu automatically flips when there is insufficient space unless `flip-disabled` is set.
     * @attr menu-position
     * @type {'bottom' | 'top'}
     */
    menuPosition: "bottom" | "top";
    /**
     * Sets the list of options to display in the dropdown menu. Accepts flat options
     * `{ value, label, disabled, selected, leading, secondary }` or grouped options `{ groupLabel, groupValues }`.
     * Each option, including items in `groupValues`, may set `leading` to a Lit `TemplateResult` or a string
     * and `secondary` to a string.
     * `leading` renders in the option's `jh-list-item-left` slot. `secondary` renders as the option's `secondary-text`.
     * Neither is used for filtering or for the text shown in the input.
     * See documentation for the expected data format.
     * @type {Array}
     */
    options: any[];
    /**
     * Prevents the dropdown menu from automatically flipping its position when there is insufficient viewport space.
     * @attr flip-disabled
     * @type {boolean}
     */
    flipDisabled: boolean;
    /** Allows users to type in the input field to filter the list of options.
     * @type {boolean}
    */
    searchable: boolean;
    /** Allows users to enter custom values not present in the list of options. Only applies when `searchable` is set.
     * @type {boolean}
     * @attr allow-custom
    */
    allowCustom: boolean;
    /**
     * Sets the message shown in the menu when a search returns no matching options. Only applies when `searchable` is set.
     * @type {string}
     * @attr no-results-text
     */
    noResultsText: string;
    renderData(options: any): import("lit").TemplateResult<1> | import("lit").TemplateResult<1>[];
    #private;
}
import { JhInput } from '../input/input.js';

declare global {
  interface HTMLElementTagNameMap {
    'jh-select': JhSelect;
  }
}
