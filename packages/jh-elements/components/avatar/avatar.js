/**
* SPDX-FileCopyrightText: 2026 Jack Henry
*
* SPDX-License-Identifier: Apache-2.0
*/

import { css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { JhElement } from '../element/element.js';
import '@jack-henry/jh-icons/icons-wc/icon-user.js';
import '@jack-henry/jh-icons/icons-wc/icon-store.js';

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
  static get styles() {
    return css`
      :host {
        --avatar-size: var(--jh-dimension-1200);
        --avatar-icon-size: var(--jh-dimension-500);
        --avatar-initials-font-size: var(--jh-font-size-500);
        --avatar-border-radius: var(--jh-border-radius-circle);
        display: inline-block;
        vertical-align: middle;
      }
      /* sizes ('medium' is default) */
      :host([size='x-small']) {
        --avatar-icon-size: var(--jh-dimension-400);
        --avatar-size: var(--jh-dimension-600);
        --avatar-initials-font-size: var(--jh-font-size-300);
      }
      :host([size='small']) {
        --avatar-icon-size: var(--jh-dimension-400);
        --avatar-size: var(--jh-dimension-900);
        --avatar-initials-font-size: var(--jh-font-size-350);
      }
      :host([size='large']) {
        --avatar-icon-size: var(--jh-dimension-600);
        --avatar-size: var(--jh-dimension-1800);
        --avatar-initials-font-size: var(--jh-font-size-700);
      }
      :host([size='x-large']) {
        --avatar-icon-size: var(--jh-dimension-900);
        --avatar-size: var(--jh-dimension-2400);
        --avatar-initials-font-size: var(--jh-font-size-800);
      }
      /* types ('person' is default) */
      :host([type='business']) {
        --avatar-border-radius: var(--jh-border-radius-200);
      }
      :host([type='business'][size='x-small']) {
        --avatar-border-radius: var(--jh-border-radius-100);
      }
      .avatar-wrapper {
        --jh-icon-color-fill: var(
          --jh-avatar-icon-color-fill,
          var(--jh-color-content-on-primary-enabled)
        );
        width: var(--jh-avatar-size, var(--avatar-size));
        height: var(--jh-avatar-size, var(--avatar-size));
        background-color: var(
          --jh-avatar-color-background,
          var(--jh-color-content-primary-enabled)
        );
        border-radius: var(--jh-avatar-border-radius, var(--avatar-border-radius));
        border-color: var(
          --jh-avatar-color-border-enabled,
          var(--jh-border-decorative-color)
        );
        border-style: var(--jh-border-action-style);
        border-width: var(--jh-border-action-width);
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        overflow: hidden;
        font: inherit;
        text-decoration: none;
        -webkit-appearance: none;
        appearance: none;
      }
      a.avatar-wrapper,
      button.avatar-wrapper {
        cursor: pointer;
      }
      a.avatar-wrapper:hover,
      button.avatar-wrapper:hover {
        border-color: var(
          --jh-avatar-color-border-hover,
          var(--jh-color-content-brand-hover)
        );
      }
      a.avatar-wrapper:active,
      button.avatar-wrapper:active {
        border-color: var(
          --jh-avatar-color-border-active,
          var(--jh-color-content-brand-active)
        );
      }
      a.avatar-wrapper:focus,
      button.avatar-wrapper:focus {
        outline: none;
      }
      a.avatar-wrapper:focus-visible,
      button.avatar-wrapper:focus-visible {
        border-color: var(
          --jh-avatar-color-border-focus,
          var(--jh-color-content-brand-hover)
        );
        outline-color: var(
          --jh-avatar-color-focus,
          var(--jh-border-focus-color)
        );
        outline-style: var(--jh-border-focus-style);
        outline-width: var(--jh-border-focus-width);
        outline-offset: 1px;
      }
      /* disabled */
      :host([disabled]),
      :host([accessible-disabled='true']) {
        opacity: var(--jh-avatar-opacity-disabled, var(--jh-opacity-disabled));
      }
      :host([disabled]) .avatar-wrapper,
      :host([accessible-disabled='true']) .avatar-wrapper {
        border-color: var(
          --jh-avatar-color-border-disabled,
          var(--jh-border-decorative-color)
        );
        cursor: default;
        pointer-events: none;
      }
      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
      }
      .initials {
        color: var(
          --jh-avatar-color-text,
          var(--jh-color-content-on-primary-enabled)
        );
        font-size: var(--jh-avatar-initials-font-size, var(--avatar-initials-font-size));
        font-family: var(--jh-font-family-primary);
        font-weight: var(--jh-font-weight-500);
        line-height: normal;
        text-align: center;
        text-transform: uppercase;
        white-space: nowrap;
      }
      slot[name='jh-avatar-icon'] > *,
      slot[name='jh-avatar-icon']::slotted(*) {
        width: var(--jh-avatar-icon-size, var(--avatar-icon-size));
        height: var(--jh-avatar-icon-size, var(--avatar-icon-size));
        flex: 0 0 auto;
      }
    `;
  }

  static get properties() {
    return {
      accessibleDisabled: {
        type: String,
        attribute: 'accessible-disabled',
        reflect: true,
      },
      accessibleLabel: {
        type: String,
        attribute: 'accessible-label',
      },
      actionable: {
        type: Boolean,
        reflect: true,
      },
      disabled: {
        type: Boolean,
        reflect: true,
      },
      href: {
        type: String,
      },
      initials: {
        type: String,
      },
      size: {
        type: String,
        reflect: true,
      },
      src: {
        type: String,
      },
      target: {
        type: String,
      },
      type: {
        type: String,
        reflect: true,
      },
      _hasImageError: {
        type: Boolean,
        state: true,
      },
    };
  }

  constructor() {
    super();
    /**
     * Sets an `aria-disabled` to signify to screen readers that the disabled avatar should remain perceivable while disabled.
     * @attr accessible-disabled
     * @type { 'true' | 'false' | null }
     */
    this.accessibleDisabled = null;
    /**
     * Sets an `aria-label` to describe the avatar to assistive technologies.
     * @attr accessible-label
     * @type {string | null}
     */
    this.accessibleLabel = null;
    /**
     * Renders the avatar as a button so actions can be assigned to it. Do not use for hyperlinking to a page; use `href` instead.
     * @type {boolean}
     */
    this.actionable = false;
    /**
     * Disables the avatar and prevents all user interactions.
     * @type {boolean}
     */
    this.disabled = false;
    /**
     * Sets the link's destination. Renders the avatar as a hyperlink. Takes precedence over `actionable`.
     * @type {string | null}
     */
    this.href = null;
    /**
     * Sets the characters to display when no image is available. Only the first two characters are displayed (one when `size="x-small"`).
     * @type {string | null}
     */
    this.initials = null;
    /**
     * Sets the size of the avatar.
     * @type { 'x-small' | 'small' | 'medium' | 'large' | 'x-large' }
     */
    this.size = 'medium';
    /**
     * Sets the image source. Takes priority over `initials` and the icon.
     * @type {string | null}
     */
    this.src = null;
    /**
     * Specifies where to display the linked URL set by the `href` property.
     * @type { '_blank' | '_self' | '_parent' | '_top' | null }
     */
    this.target = null;
    /**
     * Determines the context of the avatar.
     * @type { 'person' | 'business' }
     */
    this.type = 'person';
    /**
     * @internal
     * @type {boolean}
     */
    this._hasImageError = false;
  }

  /**
   * @protected
   * @param {import('lit').PropertyValues} changedProperties
   */
  willUpdate(changedProperties) {
    if (changedProperties.has('src')) {
      this._hasImageError = false;
    }
  }

  #handleImageError() {
    this._hasImageError = true;
  }

  /**
   * @param {Event} event
   */
  #handleDisabledClick(event) {
    if (this.accessibleDisabled === 'true') {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  #renderContent() {
    if (this.src && !this._hasImageError) {
      return html`<img src=${this.src} alt="" @error=${this.#handleImageError} />`;
    }

    const maxCharacters = this.size === 'x-small' ? 1 : 2;
    const initials = this.initials ? [...this.initials.trim()].slice(0, maxCharacters).join('').toUpperCase() : '';

    if (initials) {
      return html`<span class="initials">${initials}</span>`;
    }

    const defaultIcon = this.type === 'business'
      ? html`<jh-icon-store></jh-icon-store>`
      : html`<jh-icon-user></jh-icon-user>`;

    return html`<slot name="jh-avatar-icon">${defaultIcon}</slot>`;
  }

  /** @protected */
  render() {
    const content = this.#renderContent();
    const ariaDisabled = this.disabled
      ? 'true'
      : (this.accessibleDisabled !== 'false' ? this.accessibleDisabled : undefined);

    if (this.href) {
      return html`
        <a
          class="avatar-wrapper"
          @click=${this.#handleDisabledClick}
          aria-label=${ifDefined(this.accessibleLabel ?? undefined)}
          aria-disabled=${ifDefined(ariaDisabled)}
          href=${ifDefined(!this.disabled ? this.href : undefined)}
          target=${ifDefined(!this.disabled && this.target ? this.target : undefined)}
        >${content}</a>
      `;
    }

    if (this.actionable) {
      return html`
        <button
          class="avatar-wrapper"
          type="button"
          @click=${this.#handleDisabledClick}
          aria-label=${ifDefined(this.accessibleLabel ?? undefined)}
          aria-disabled=${ifDefined(ariaDisabled)}
          ?disabled=${this.disabled}
        >${content}</button>
      `;
    }

    return html`
      <span
        class="avatar-wrapper"
        role=${ifDefined(this.accessibleLabel ? 'img' : undefined)}
        aria-label=${ifDefined(this.accessibleLabel ?? undefined)}
      >${content}</span>
    `;
  }
}
JhAvatar.register('jh-avatar', JhAvatar);
