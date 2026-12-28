// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

/**
 * An avatar visually represents a person or business. It displays an image when `src` is set,
 * falls back to `initials` when no image is available, and falls back to an icon when neither is set.
 *
 * [Avatar Storybook Documentation](https://main--68f8e6a25b256d0ef89b13e6.chromatic.com/?path=/docs/components-avatar--docs)
 *
 * @cssprop --jh-avatar-size - The avatar width and height. Defaults to `--jh-dimension-600` for x-small, `--jh-dimension-900` for small, `--jh-dimension-1200` for medium, `--jh-dimension-1800` for large, and `--jh-dimension-2400` for x-large.
 * @cssprop --jh-avatar-border-radius - The avatar border radius. Defaults to `--jh-border-radius-circle` when `type="person"`, `--jh-border-radius-200` when `type="business"`, and `--jh-border-radius-100` when `type="business"` and `size="x-small"`.
 * @cssprop --jh-avatar-color-background - The avatar background color. Defaults to `--jh-color-content-primary-enabled`.
 * @cssprop --jh-avatar-color-border-enabled - The avatar border color. Defaults to `--jh-border-decorative-color`.
 * @cssprop --jh-avatar-color-border-focus - The avatar border color when focused. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-avatar-color-border-hover - The avatar border color when hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-avatar-color-border-active - The avatar border color when active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-avatar-color-border-disabled - The avatar border color when disabled. Defaults to `--jh-border-decorative-color`.
 * @cssprop --jh-avatar-color-focus - The avatar outline when focused. Defaults to `--jh-border-focus-color`.
 * @cssprop --jh-avatar-color-text - The initials text color. Defaults to `--jh-color-content-on-primary-enabled`.
 * @cssprop --jh-avatar-initials-font-size - The initials font size. Defaults to `--jh-font-size-300` when x-small, `--jh-font-size-350` when small, `--jh-font-size-500` when medium, `--jh-font-size-700` when large, and `--jh-font-size-800` when x-large.
 * @cssprop --jh-avatar-icon-color-fill - The icon color. Defaults to `--jh-color-content-on-primary-enabled`.
 * @cssprop --jh-avatar-icon-size - The icon width and height. Defaults to `--jh-dimension-400` when x-small and small, `--jh-dimension-500` when medium, `--jh-dimension-600` when large, and `--jh-dimension-900` when x-large.
 * @cssprop --jh-avatar-opacity-disabled - The avatar opacity when disabled. Defaults to `--jh-opacity-disabled`.
 *
 * @slot jh-avatar-icon - Use to insert a custom icon. Defaults to a user icon when `type="person"` and a store icon when `type="business"`.
 *
 * @customElement jh-avatar
 */
export class JhAvatar extends JhElement {
    static get styles(): import("lit").CSSResult;
    static get properties(): {
        accessibleDisabled: {
            type: StringConstructor;
            attribute: string;
            reflect: boolean;
        };
        accessibleLabel: {
            type: StringConstructor;
            attribute: string;
        };
        actionable: {
            type: BooleanConstructor;
            reflect: boolean;
        };
        disabled: {
            type: BooleanConstructor;
            reflect: boolean;
        };
        href: {
            type: StringConstructor;
        };
        initials: {
            type: StringConstructor;
        };
        size: {
            type: StringConstructor;
            reflect: boolean;
        };
        src: {
            type: StringConstructor;
        };
        target: {
            type: StringConstructor;
        };
        type: {
            type: StringConstructor;
            reflect: boolean;
        };
        _hasImageError: {
            type: BooleanConstructor;
            state: boolean;
        };
    };
    /**
     * Sets an `aria-disabled` to signify to screen readers that the disabled avatar should remain perceivable while disabled.
     * @attr accessible-disabled
     * @type { 'true' | 'false' | null }
     */
    accessibleDisabled: "true" | "false" | null;
    /**
     * Sets an `aria-label` to describe the avatar to assistive technologies.
     * @attr accessible-label
     * @type {string | null}
     */
    accessibleLabel: string | null;
    /**
     * Renders the avatar as a button so actions can be assigned to it. Do not use for hyperlinking to a page; use `href` instead.
     * @type {boolean}
     */
    actionable: boolean;
    /**
     * Disables the avatar and prevents all user interactions.
     * @type {boolean}
     */
    disabled: boolean;
    /**
     * Sets the link's destination. Renders the avatar as a hyperlink. Takes precedence over `actionable`.
     * @type {string | null}
     */
    href: string | null;
    /**
     * Sets the characters to display when no image is available. Only the first two characters are displayed (one when `size="x-small"`).
     * @type {string | null}
     */
    initials: string | null;
    /**
     * Sets the size of the avatar.
     * @type { 'x-small' | 'small' | 'medium' | 'large' | 'x-large' }
     */
    size: "x-small" | "small" | "medium" | "large" | "x-large";
    /**
     * Sets the image source. Takes priority over `initials` and the icon.
     * @type {string | null}
     */
    src: string | null;
    /**
     * Specifies where to display the linked URL set by the `href` property.
     * @type { '_blank' | '_self' | '_parent' | '_top' | null }
     */
    target: "_blank" | "_self" | "_parent" | "_top" | null;
    /**
     * Determines the context of the avatar.
     * @type { 'person' | 'business' }
     */
    type: "person" | "business";
    /**
     * @internal
     * @type {boolean}
     */
    _hasImageError: boolean;
    /** @protected */
    protected render(): import("lit").TemplateResult<1>;
    #private;
}
import { JhElement } from '../element/element.js';

declare global {
  interface HTMLElementTagNameMap {
    'jh-avatar': JhAvatar;
  }
}
