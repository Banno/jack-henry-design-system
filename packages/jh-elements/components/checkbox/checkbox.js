// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

import { css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { JhElement } from '../element/element.js';
import { ValidationController } from '../../controllers/validationController.js';

/**
 * Checkboxes allow users to select one or more options from a group of options.
 * 
 * [Checkbox Storybook Documentation](https://main--68f8e6a25b256d0ef89b13e6.chromatic.com/?path=/docs/components-checkbox--docs)
 * 
 * @cssprop --jh-checkbox-opacity-disabled - The checkbox opacity when disabled. Defaults to `--jh-opacity-disabled`.
 * @cssprop --jh-checkbox-input-border-radius - The checkbox border radius. Defaults to `--jh-border-radius-50`.
 * @cssprop --jh-checkbox-color-focus - The checkbox outline when it receives keyboard focus. Defaults to `--jh-border-focus-color`.
 * @cssprop --jh-checkbox-helper-color-text - The helper text color. Defaults to `--jh-color-content-secondary-enabled`.
 * @cssprop --jh-checkbox-error-color-text - The error text color. Defaults to `--jh-color-content-negative-enabled`.
 * @cssprop --jh-checkbox-label-color-text - The label text color. Defaults to `--jh-color-content-primary-enabled`.
 * @cssprop --jh-checkbox-input-color-background-unselected-enabled - The checkbox background-color when unselected. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-checkbox-input-color-border-unselected-enabled - The checkbox border-color when unselected. Defaults to `--jh-border-control-color`.
 * @cssprop --jh-checkbox-input-color-background-unselected-focus - The checkbox background-color when unselected and focused. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-checkbox-input-color-border-unselected-focus - The checkbox border-color when unselected and focused. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-input-color-background-unselected-hover - The checkbox background-color when unselected and hovered. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-checkbox-input-color-border-unselected-hover - The checkbox border-color when unselected and hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-input-color-background-unselected-active - The checkbox background-color when unselected and active. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-checkbox-input-color-border-unselected-active - The checkbox border-color when unselected and active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-checkbox-input-color-background-unselected-disabled - The  checkbox background-color when unselected and disabled. Defaults to `--jh-color-container-primary-enabled`.
 * @cssprop --jh-checkbox-input-color-border-unselected-disabled - The checkbox border-color when unselected and disabled. Defaults to `--jh-border-control-color`.
 * @cssprop --jh-checkbox-input-color-background-selected-enabled - The checkbox background-color when selected. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-border-selected-enabled - The checkbox border-color when selected. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-status-color-border-selected-enabled - The status mark color when selected. Defaults to `--jh-color-content-on-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-background-selected-focus - The checkbox background-color when selected and focused. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-input-color-border-selected-focus - The checkbox border-color when selected and focused. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-status-color-border-selected-focus - The status mark color when selected and focused. Defaults to `--jh-color-content-on-brand-hover`.
 * @cssprop --jh-checkbox-input-color-background-selected-hover - The checkbox background-color when selected and hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-input-color-border-selected-hover - The checkbox border-color when selected and hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-status-color-border-selected-hover - The status mark color when selected and hovered. Defaults to `--jh-color-content-on-brand-hover`.
 * @cssprop --jh-checkbox-input-color-background-selected-active - The checkbox background-color when selected and active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-checkbox-input-color-border-selected-active - The checkbox border-color when selected and active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-checkbox-status-color-border-selected-active - The status mark color when selected and active. Defaults to `--jh-color-content-on-brand-active`.
 * @cssprop --jh-checkbox-input-color-background-selected-disabled - The checkbox background-color when selected and disabled. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-border-selected-disabled - The checkbox border-color when selected and disabled. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-status-color-border-selected-disabled - The status mark color when selected and disabled. Defaults to `--jh-color-content-on-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-background-indeterminate-enabled - The checkbox background-color when indeterminate. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-border-indeterminate-enabled - The border-color when indeterminate checkbox. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-status-color-border-indeterminate-enabled - The status mark color when indeterminate. Defaults to `--jh-color-content-on-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-background-indeterminate-focus - The checkbox background-color when indeterminate and focused. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-input-color-border-indeterminate-focus - The checkbox border-color when indeterminate and focused. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-status-color-border-indeterminate-focus - The checkbox color when indeterminate status mark when focused. Defaults to `--jh-color-content-on-brand-hover`.
 * @cssprop --jh-checkbox-input-color-background-indeterminate-hover - The checkbox background-color when indeterminate and hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-input-color-border-indeterminate-hover - The checkbox border-color when indeterminate and hovered. Defaults to `--jh-color-content-brand-hover`.
 * @cssprop --jh-checkbox-status-color-border-indeterminate-hover - The checkbox color when indeterminate status mark when hovered. Defaults to `--jh-color-content-on-brand-hover`.
 * @cssprop --jh-checkbox-input-color-background-indeterminate-active - The checkbox background-color when indeterminate and active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-checkbox-input-color-border-indeterminate-active - The checkbox border-color when indeterminate and active. Defaults to `--jh-color-content-brand-active`.
 * @cssprop --jh-checkbox-status-color-border-indeterminate-active - The checkbox color when indeterminate status mark when active. Defaults to `--jh-color-content-on-brand-active`.
 * @cssprop --jh-checkbox-input-color-background-indeterminate-disabled - The checkbox background-color when indeterminate and disabled. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-input-color-border-indeterminate-disabled - The checkbox border-color when indeterminate and disabled. Defaults to `--jh-color-content-brand-enabled`.
 * @cssprop --jh-checkbox-status-color-border-indeterminate-disabled - The checkbox color when indeterminate status mark when disabled. Defaults to `--jh-color-content-on-brand-enabled`.
 *
 * @event jh-change - Dispatched when the state of the checkbox has changed. Event payload includes the value and checked state of the checkbox and can be accessed via `e.detail.state.value` and `e.detail.state.checked`. 
 *
 * @customElement jh-checkbox
 */
export class JhCheckbox extends JhElement {
  static get formAssociated() {
    return true;
  }
  /** @type {boolean} */
  #checked;
  /** @type {boolean} */
  #indeterminate;
  /** @type {string | null} */
  #value;

  #validation = new ValidationController(this, { isCheckable: true });

  static get styles() {
    return css`
      :host {
        font-family: var(--jh-font-body-medium-1-font-family);
        font-weight: var(--jh-font-body-medium-1-font-weight);
        font-size: var(--jh-font-body-medium-1-font-size);
        line-height: var(--jh-font-body-medium-1-line-height);
        display: inline-flex;
        position: relative;
      }
      input {
        width: var(--jh-dimension-500);
        height: var(--jh-dimension-500);
        position: absolute;
        opacity: 0;
        cursor: pointer;
        z-index: 2;
        box-sizing: border-box;
      }
      input + span {
        background-color: var(
          --jh-checkbox-input-color-background-unselected-enabled,
          var(--jh-color-container-primary-enabled)
        );
        border-width: var(--jh-border-control-width);
        border-style: var(--jh-border-control-style);
        border-color: var(
            --jh-checkbox-input-color-border-unselected-enabled,
            var(--jh-border-control-color)
          );
        border-radius: var(
          --jh-checkbox-input-border-radius,
          var(--jh-border-radius-50)
        );
        width: var(--jh-dimension-500);
        height: var(--jh-dimension-500);
        box-sizing: border-box;
        display: inline-block;
        position: relative;
      }
      input + span::before,
      input + span::after {
        content: '';
        position: absolute;
      }
      .label-container {
        margin-left: var(--jh-dimension-200);
        flex: 1;
      }
      .label-text,
      .helper-text,
      .error-text {
        word-break: break-word;
      }
      .label-text {
        color: var(
          --jh-checkbox-label-color-text,
          var(--jh-color-content-primary-enabled)
        );
      }
      :host([show-indicator]) .indicator {
        color: var(
          --jh-checkbox-required-color-text-optional,
          var(--jh-color-content-primary-enabled)
        );
        font-family: var(--jh-font-body-regular-1-font-family);
        font-weight: var(--jh-font-body-regular-1-font-weight);
        font-size: var(--jh-font-body-regular-1-font-size);
        line-height: var(--jh-font-body-regular-1-line-height);
      }
      :host([show-indicator][required]) .indicator {
        color: var(
          --jh-checkbox-required-color-text,
          var(--jh-color-content-negative-enabled)
        );
      }
      .helper-text {
        color: var(
          --jh-checkbox-helper-color-text,
          var(--jh-color-content-secondary-enabled)
        );
        font-family: var(--jh-font-helper-regular-font-family);
        font-weight: var(--jh-font-helper-regular-font-weight);
        font-size: var(--jh-font-helper-regular-font-size);
        line-height: var(--jh-font-helper-regular-line-height);
        margin: 0;
      }
      .error-text {
        color: var(
          --jh-checkbox-error-color-text,
          var(--jh-color-content-negative-enabled)
        );
        font-family: var(--jh-font-helper-regular-font-family);
        font-weight: var(--jh-font-helper-regular-font-weight);
        font-size: var(--jh-font-helper-regular-font-size);
        line-height: var(--jh-font-helper-regular-line-height);
        margin: 0;
      }
      /* Unselected states */
      input:focus-visible + span {
        border-color: var(
          --jh-checkbox-input-color-border-unselected-focus,
          var(--jh-color-content-brand-hover)
        );
        background-color: var(
          --jh-checkbox-input-color-background-unselected-focus,
          var(--jh-color-container-primary-enabled)
        );
        outline-color: var(
          --jh-checkbox-color-focus,
          var(--jh-border-focus-color)
        );
        outline-style: var(--jh-border-focus-style);
        outline-width: var(--jh-border-focus-width);
        outline-offset: 1px;
      }
      input:hover + span {
        border-color: var(
          --jh-checkbox-input-color-border-unselected-hover,
          var(--jh-color-content-brand-hover)
        );
        background-color: var(
          --jh-checkbox-input-color-background-unselected-hover,
          var(--jh-color-container-primary-enabled)
        );
      }
      input:active + span {
        border-color: var(
          --jh-checkbox-input-color-border-unselected-active,
          var(--jh-color-content-brand-active)
        );
        background-color: var(
          --jh-checkbox-input-color-background-unselected-active,
          var(--jh-color-container-primary-enabled)
        );
      }

      /* selected status mark with css */
      input:checked + span::before {
        background-color: var(
          --jh-checkbox-status-color-border-selected-enabled,
          var(--jh-color-content-on-brand-enabled)
        );
        border-radius: var(--jh-border-radius-50);
        width: 12px;
        height: 2px;
        bottom: 4px;
        left: 7px;
        transform: rotate(-45deg);
        transform-origin: left bottom;
      }
      input:checked + span::after {
        background-color: var(
          --jh-checkbox-status-color-border-selected-enabled,
          var(--jh-color-content-on-brand-enabled)
        );
        border-radius: var(--jh-border-radius-50);
        bottom: 4px;
        left: 7px;
        height: 7px;
        width: 2px;
        transform: rotate(-45deg);
        transform-origin: left bottom;
      }
      /* selected states */
      input:checked + span {
        border-color: var(
          --jh-checkbox-input-color-border-selected-enabled,
          var(--jh-color-content-brand-enabled)
        );
        background-color: var(
          --jh-checkbox-input-color-background-selected-enabled,
          var(--jh-color-content-brand-enabled)
        );
      }
      input:checked:focus-visible + span {
        border-color: var(
          --jh-checkbox-input-color-border-selected-focus,
          var(--jh-color-content-brand-hover)
        );
        background-color: var(
          --jh-checkbox-input-color-background-selected-focus,
          var(--jh-color-content-brand-hover)
        );
      }
      input:checked:focus-visible + span::before,
      input:checked:focus-visible + span::after {
        background-color: var(
          --jh-checkbox-status-color-border-selected-focus,
          var(--jh-color-content-on-brand-hover)
        );
      }
      input:checked:hover + span {
        border-color: var(
          --jh-checkbox-input-color-border-selected-hover,
          var(--jh-color-content-brand-hover)
        );
        background-color: var(
          --jh-checkbox-input-color-background-selected-hover,
          var(--jh-color-content-brand-hover)
        );
      }
      input:checked:hover + span::before,
      input:checked:hover + span::after {
        background-color: var(
          --jh-checkbox-status-color-border-selected-hover,
          var(--jh-color-content-on-brand-hover)
        );
      }
      input:checked:active + span {
        border-color: var(
          --jh-checkbox-input-color-border-selected-active,
          var(--jh-color-content-brand-active)
        );
        background-color: var(
          --jh-checkbox-input-color-background-selected-active,
          var(--jh-color-content-brand-active)
        );
      }
      input:checked:active + span::before,
      input:checked:active + span::after {
        background-color: var(
          --jh-checkbox-status-color-border-selected-active,
          var(--jh-color-content-on-brand-active)
        );
      }

      /* indeterminate status mark with css */
      input:indeterminate + span::before {
        background-color: var(
          --jh-checkbox-status-color-border-indeterminate-enabled,
          var(--jh-color-content-on-brand-enabled)
        );
        border-radius: var(--jh-border-radius-50);
        width: 10px;
        height: 2px;
        top: 8px;
        left: 4px;
        transform: rotate(0deg);
      }
      input:indeterminate + span::after {
        height: 0px;
        width: 0px;
      }

      /* indeterminate states */
      input:indeterminate + span {
        border-color: var(
          --jh-checkbox-input-color-border-indeterminate-enabled,
          var(--jh-color-content-brand-enabled)
        );
        background-color: var(
          --jh-checkbox-input-color-background-indeterminate-enabled,
          var(--jh-color-content-brand-enabled)
        );
      }
      input:indeterminate:focus-visible + span {
        border-color: var(
          --jh-checkbox-input-color-border-indeterminate-focus,
          var(--jh-color-content-brand-hover)
        );
        background-color: var(
          --jh-checkbox-input-color-background-indeterminate-focus,
          var(--jh-color-content-brand-hover)
        );
      }
      input:indeterminate:focus-visible + span::before {
        background-color: var(
          --jh-checkbox-status-color-border-indeterminate-focus,
          var(--jh-color-content-on-brand-hover)
        );
      }
      input:indeterminate:hover + span {
        border-color: var(
          --jh-checkbox-input-color-border-indeterminate-hover,
          var(--jh-color-content-brand-hover)
        );
        background-color: var(
          --jh-checkbox-input-color-background-indeterminate-hover,
          var(--jh-color-content-brand-hover)
        );
      }
      input:indeterminate:hover + span::before {
        background-color: var(
          --jh-checkbox-status-color-border-indeterminate-hover,
          var(--jh-color-content-on-brand-hover)
        );
      }
      input:indeterminate:active + span {
        border-color: var(
          --jh-checkbox-input-color-border-indeterminate-active,
          var(--jh-color-content-brand-active)
        );
        background-color: var(
          --jh-checkbox-input-color-background-indeterminate-active,
          var(--jh-color-content-brand-active)
        );
      }
      input:indeterminate:active + span::before {
        background-color: var(
          --jh-checkbox-status-color-border-indeterminate-active,
          var(--jh-color-content-on-brand-active)
        );
      }
      
      /* disabled states */
      input:disabled {
        cursor: default;
      }
      input:disabled + span {
        background-color: var(
          --jh-checkbox-input-color-background-unselected-disabled,
          var(--jh-color-container-primary-enabled)
        );
        border-color: var(
          --jh-checkbox-input-color-border-unselected-disabled,
          var(--jh-border-control-color)
        );
      }
      :host([disabled]) {
        opacity: var(
          --jh-checkbox-opacity-disabled,
          var(--jh-opacity-disabled)
        );
      }
      input:checked:disabled + span {
        border-color: var(
          --jh-checkbox-input-color-border-selected-disabled,
          var(--jh-color-content-brand-enabled)
        );
        background-color: var(
          --jh-checkbox-input-color-background-selected-disabled,
          var(--jh-color-content-brand-enabled)
        );
      }
      input:checked:disabled + span::before,
      input:checked:disabled + span::after {
        background-color: var(
          jh-checkbox-status-color-border-selected-disabled,
          var(--jh-color-content-on-brand-enabled)
        );
      }
      input:indeterminate:disabled + span {
        border-color: var(
          --jh-checkbox-input-color-border-indeterminate-disabled,
          var(--jh-color-content-brand-enabled)
        );
        background-color: var(
          --jh-checkbox-input-color-background-indeterminate-disabled,
          var(--jh-color-content-brand-enabled)
        );
      }
      input:indeterminate:disabled + span::before {
        background-color: var(
          jh-checkbox-status-color-border-indeterminate-disabled,
          var(--jh-color-content-on-brand-enabled)
        );
      }
    `;
  }

  static get properties() {
    return {
      checked: {
        type: Boolean,
        reflect: true,
      },
      indeterminate: {
        type: Boolean,
        reflect: true,
      },
      invalid: {
        type: Boolean,
        reflect: true,
      },
      disabled: {
        type: Boolean,
        reflect: true,
      },
      label: {
        type: String,
      },
      helperText: {
        type: String,
        attribute: 'helper-text',
      },
      errorText: {
        type: String,
        attribute: 'error-text',
      },
      name: {
        type: String,
      },
      noValidate: {
        type: Boolean,
        attribute: 'novalidate',
        reflect: true,
      },
      required: {
        type: Boolean,
        reflect: true,
      },
      showIndicator: {
        type: Boolean,
        reflect: true,
        attribute: 'show-indicator'
      },
      value: {
        type: String,
      },
      accessibleLabel: {
        type: String,
        attribute: 'accessible-label',
      },
    };
  }

  constructor() {
    super();
    /** @type {boolean} */
    this.checked = false;
    /** @type {boolean} */
    this.indeterminate = false;
    /**
     * Sets an `aria-invalid` on the checkbox to indicate the value supplied was invalid and displays `error-text` when set.
     * @type {boolean}
     */
    this.invalid = false;
    /**
     * Disables the checkbox and prevents all user interactions. May cause checkbox to be ignored by assistive technologies(AT).
     * @type {boolean}
     */
    this.disabled = false;
    /**
     * Sets the value of the data to be collected when selected.
     * @type {string | null}
     */
    this.label = null;
    /**
     * Provides additional context or guidance for using the checkbox. For `helper-text` to be displayed, the `label` property must also be set.
     * @attr helper-text
     * @type {string | null}
     */
    this.helperText = null;
    /**
     * Text to be displayed when the checkbox has failed validation and `invalid` is true.
     * @attr error-text
     * @type {string | null}
     */
    this.errorText = null;
    /**
     * Sets the name of the checkbox data when submitted in a form.
     * @type {string | null}
     */
    this.name = null;
    /**
     * Opts the checkbox out of the design system's built-in validation. Set this when providing your own validation; you are then responsible for setting `invalid`.
     * @attr novalidate
     * @type {boolean}
     */
    this.noValidate = false;
    /**
     * Indicates a selection is required.
     * @type {boolean}
     */
    this.required = false;
    /**
     * Determines whether the indicator is shown.
     * @attr show-indicator
     * @type {boolean}
     */
    this.showIndicator = false;
    /** @type {string | null} */
    this.value = null;
    /**
     * Sets an `aria-label` to assist screen reader users when no visible label is present.
     * @attr accessible-label
     * @type {string | null}
     */
    this.accessibleLabel = null;
  }

  /**
   * Returns the checkbox's parent form element.
   * @type {HTMLFormElement | null}
   */
  get form() {
    return this.internals.form;
  }
  /** @type {ValidityState} */
  get validity() {
    return this.#validation.validity;
  }

  checkValidity() {
    return this.#validation.checkValidity();
  }

  formResetCallback() {
    this.#validation.reset();
  }

  /** @param {boolean} disabled */
  formDisabledCallback(disabled) {
    this.disabled = disabled;
  }
  /**
   * Sets the value of the checkbox.
   * @type {string | null}
   */
  get value() {
    return this.#value;
  }

  /** @param {string | null} newValue */
  set value(newValue) {
    const oldValue = this.#value;
    if (newValue !== oldValue) {
      this.#value = newValue;
      this.#updateFormValue(this.#value, this.checked, this.indeterminate);
    }
    this.requestUpdate('value', oldValue);
  }
  /**
   * Sets the selected or 'checked' state on the checkbox.
   * @type {boolean}
   */
  get checked() {
    return this.#checked;
  }

  /** @param {boolean} newValue */
  set checked(newValue) {
    const oldValue = this.#checked;
    if (newValue !== oldValue) {
      this.#checked = newValue;
      this.#updateFormValue(this.value, this.#checked, this.indeterminate);
    }
    this.requestUpdate('checked', oldValue);
  }
  /**
   * Sets the indeterminate state on the checkbox.
   * @type {boolean}
   */
  get indeterminate() {
    return this.#indeterminate;
  }

  /** @param {boolean} newValue */
  set indeterminate(newValue) {
    const oldValue = this.#indeterminate;
    if (newValue !== oldValue) {
      this.#indeterminate = newValue;
      this.#updateFormValue(this.value, this.checked, this.#indeterminate);
    }
    this.requestUpdate('indeterminate', oldValue);
  }

  #updateFormValue(value, checked, indeterminate) {
    if (!indeterminate) {
      this.internals.setFormValue(checked ? value || 'on' : null);
    } else this.internals.setFormValue(null);
  }

  #handleChange(e) {
    this.checked = e.target.checked;
    this.indeterminate = false;
    this.#updateFormValue(this.value, this.checked, this.indeterminate);
    this.dispatchCustomEvent('jh-change', {
      state: {
        checked: this.checked,
      },
    });
  }

  #getAriaDescribedBy() {
    const ids = [];
    if (this.invalid && this.errorText) {
      ids.push(`checkbox-error-text-${this.uniqueId}`);
    }
    if (this.label && this.helperText) {
      ids.push(`checkbox-helper-text-${this.uniqueId}`);
    }
    return ids.length ? ids.join(' ') : undefined;
  }

  /** @protected */
  render() {
    let errorText;
    let helperText;
    let indicator;
    let label;
    let labelContainer;

    if (this.helperText) {
      helperText = html`
        <p class="helper-text" id="checkbox-helper-text-${this.uniqueId}">
          ${this.helperText}
        </p>
      `;
    }

    if (this.invalid && this.errorText) {
      errorText = html`
        <p class="error-text" id="checkbox-error-text-${this.uniqueId}">
          ${this.errorText}
        </p>
      `;
    }

    if (this.showIndicator) {
      if (this.required) {
        indicator = html`<span class="indicator" aria-hidden="true"> *</span>`;
      } else {
        indicator = html`<span class="indicator"> (optional)</span>`;
      }
    }

    if (this.label) {
      label = html`
        <label class="label-text" for="checkbox-label-${this.uniqueId}">
          ${this.label}${indicator}
        </label>
        ${helperText}
      `;
    }

    if (label || errorText) {
      labelContainer = html`
        <div class="label-container">${label}${errorText}</div>
      `;
    }

    return html`
      <input
        tabindex="0"
        @change=${this.#handleChange}
        type="checkbox"
        .checked=${this.checked}
        .indeterminate=${this.indeterminate}
        ?disabled=${this.disabled}
        aria-label=${ifDefined(this.accessibleLabel)}
        value=${ifDefined(this.value)}
        name=${ifDefined(this.name)}
        id=${ifDefined(this.label ? `checkbox-label-${this.uniqueId}` : null)}
        aria-describedby=${ifDefined(this.#getAriaDescribedBy())}
        aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)}
        ?required=${this.required}
      />
      <span aria-hidden="true"></span>
      ${labelContainer}
    `;
  }
}
JhCheckbox.register('jh-checkbox', JhCheckbox);