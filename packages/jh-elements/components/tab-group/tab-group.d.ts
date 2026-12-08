// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

/**
 * Tab groups provide a way to navigate between multiple groups of related content within the same context.
 *
 * [Tab Group Storybook Documentation](https://main--68f8e6a25b256d0ef89b13e6.chromatic.com/?path=/docs/components-tab-tab-group--docs)
 *
 * @cssprop --jh-tab-group-list-color-border - The color of the border below the tab list and overflow controls. Defaults to `--jh-border-decorative-color`.
 * @cssprop --jh-tab-border-radius - The border-radius shared by the tabs and the overflow controls. Defaults to `0`.
 * @cssprop --jh-tab-group-nav-button-color-background-enabled - The overflow control background-color when enabled. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-color-border-enabled - The overflow control border-color when enabled. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-icon-color-fill-enabled - The overflow control icon color when enabled. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-tab-group-nav-button-color-background-focus - The overflow control background-color when in focus. Defaults to `--jh-color-container-brand-hover`.
 * @cssprop --jh-tab-group-nav-button-color-border-focus - The overflow control border-color when in focus. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-icon-color-fill-focus - The overflow control icon color when in focus. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-tab-group-nav-button-color-focus - The overflow control outline when it receives keyboard focus. Defaults to `--jh-border-focus-color`.
 * @cssprop --jh-tab-group-nav-button-color-background-hover - The overflow control background-color when hovered. Defaults to `--jh-color-container-brand-hover`.
 * @cssprop --jh-tab-group-nav-button-color-border-hover - The overflow control border-color when hovered. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-icon-color-fill-hover - The overflow control icon color when hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-tab-group-nav-button-color-background-active - The overflow control background-color when active. Defaults to `--jh-color-container-brand-active`.
 * @cssprop --jh-tab-group-nav-button-color-border-active - The overflow control border-color when active. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-icon-color-fill-active - The overflow control icon color when active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-tab-group-nav-button-color-background-disabled - The overflow control background-color when disabled. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-color-border-disabled - The overflow control border-color when disabled. Defaults to `transparent`.
 * @cssprop --jh-tab-group-nav-button-icon-color-fill-disabled - The overflow control icon color when disabled. Defaults to `--jh-color-content-brand-enabled`.
 *
 * @slot default - Use to insert `jh-tab-panel` elements. Each panel is matched to the tab in the same position.
 * @slot jh-tab-group-tabs - Use to insert `jh-tab` elements.
 *
 * @event jh-change - Dispatched when the user selects a different tab. Event payload includes the index of the selected tab and can be accessed via `e.detail.state.selectedIndex`. The selected tab and its panel can be accessed via `e.detail.reference.tab` and `e.detail.reference.panel`.
 *
 * @customElement jh-tab-group
 */
export class JhTabGroup extends JhElement {
    static get styles(): import("lit").CSSResult;
    static get properties(): {
        accessibleLabel: {
            type: StringConstructor;
            attribute: string;
        };
        size: {
            type: StringConstructor;
            reflect: boolean;
        };
        _overflowing: {
            type: BooleanConstructor;
            state: boolean;
        };
        _atStart: {
            type: BooleanConstructor;
            state: boolean;
        };
        _atEnd: {
            type: BooleanConstructor;
            state: boolean;
        };
    };
    /**
     * Sets an `aria-label` on the tab list to assist screen reader users.
     * @attr accessible-label
     * @type {string | null}
     */
    accessibleLabel: string | null;
    /**
     * Sets the size of the tabs and overflow controls.
     * @type {'small' | 'medium'}
     */
    size: "small" | "medium";
    /** @internal @type {boolean} */
    _overflowing: boolean;
    /** @internal @type {boolean} */
    _atStart: boolean;
    /** @internal @type {boolean} */
    _atEnd: boolean;
    /** @protected */
    protected firstUpdated(): void;
    /** @protected */
    protected updated(changedProperties: any): void;
    /** @protected */
    protected render(): import("lit").TemplateResult<1>;
    #private;
}
import { JhElement } from '../element/element.js';

declare global {
  interface HTMLElementTagNameMap {
    'jh-tab-group': JhTabGroup;
  }
}
