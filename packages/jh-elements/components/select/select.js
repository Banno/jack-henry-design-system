/**
 * SPDX-FileCopyrightText: 2026 Jack Henry
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { JhInput } from '../input/input.js';
import '../menu/menu.js';
import '../list-item/list-item.js';
import '../list-group/list-group.js';
import '@jack-henry/jh-icons/icons-wc/icon-chevron-up-small.js';
import '@jack-henry/jh-icons/icons-wc/icon-chevron-down-small.js';
import '@jack-henry/jh-icons/icons-wc/icon-plus.js';
import { JhFilter } from './filtering.js';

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
  /** @type {string | null} */
  #displayValue = null;
  /** @type {string} */
  #buffer = '';
  /** @type {number | null} */
  #timer = null;
  /** @type {number | null} */
  #activeIndex = null;
  /** @type {boolean} */
  #open = false;
  /** @type {Array} All options flattened — source of truth, rebuilt only when options change */
  #allOptions = [];
  /** @type {Array} Currently visible/navigable options — filtered subset of #allOptions when searching */
  #flatOptions = [];
  /** @type {?string} Current search query when searchable; null when not actively searching */
  #searchTerm = null;
  /** @type {Array} Custom values committed this session — kept in the list until reload */
  #customOptions = [];
  /** @type {boolean} True only while the active item is driven by arrow-key navigation, to gate the focus ring */
  #keyboardNav = false;
  /** @type {string} Prefix shown before the typed value on the custom "add" option */
  #useText = 'Use';
  /** @type {string} Politely-announced status text (result count / no-results) for screen readers */
  #liveMessage = '';
  /** @type {number | null} */
  #announceTimer = null;
  /** @type {(e: Event) => void} */
  #boundDocumentClick;
  /** @type {(e: Event) => void} */
  #boundDocumentScroll;
  /** @type {() => void} */
  #boundWindowBlur;

  get #inputWrapper() {
    return this.renderRoot?.querySelector('.input-wrapper');
  }

  get #menuContainer() {
    return this.renderRoot?.querySelector('.menu-container');
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          --jh-input-field-border-radius: var(--jh-select-input-field-border-radius);
          --jh-input-field-color-background: var(--jh-select-input-field-color-background);
          --jh-icon-color-fill: var(--jh-select-icon-color-fill);
          --jh-menu-z-index: var(--jh-select-menu-z-index);
          --jh-menu-border-radius: var(--jh-select-menu-border-radius);
          --jh-menu-shadow: var(--jh-select-menu-shadow);
          --jh-menu-color-background: var(--jh-select-menu-color-background);
          --jh-menu-space-padding: var(--jh-select-menu-space-padding);
          --jh-input-field-color-border-error: var(--jh-select-input-field-color-border-error);
          --jh-input-label-color-text: var(--jh-select-label-color-text);
          --jh-input-helper-color-text: var(--jh-select-helper-color-text);
          --jh-input-required-color-text: var(--jh-select-required-color-text);
          --jh-input-optional-color-text: var(--jh-select-optional-color-text);
          --jh-input-value-color-text: var(--jh-select-value-color-text);
          --jh-input-field-color-border-enabled: var(--jh-select-input-field-color-border-enabled);
          --jh-input-field-color-border-focus: var(--jh-select-input-field-color-border-focus);
          --jh-input-color-focus: var(--jh-select-input-color-focus);
          --jh-input-field-color-border-hover: var(--jh-select-input-field-color-border-hover);
          --jh-input-field-color-border-disabled: var(
            --jh-select-input-field-color-border-disabled
          );
          --jh-input-opacity-disabled: var(--jh-select-opacity-disabled);
          --jh-input-error-color-text: var(--jh-select-error-color-text);
          --jh-list-item-size-height: var(--jh-select-item-size-height);
          --jh-list-item-space-padding-right: var(--jh-select-item-space-padding-right);
          --jh-list-item-space-padding-left: var(--jh-select-item-space-padding-left);
          --jh-list-item-color-text-primary-enabled: var(--jh-select-item-color-text);
          --jh-list-item-color-background-enabled: var(
            --jh-select-item-color-background-enabled,
            var(--jh-select-item-color-background)
          );
          --jh-list-item-color-background-focus: var(--jh-select-item-color-background-focus);
          --jh-list-item-color-focus: var(--jh-select-item-color-focus);
          --jh-list-item-color-background-hover: var(--jh-select-item-color-background-hover);
          --jh-list-item-color-background-active: var(--jh-select-item-color-background-active);
          --jh-list-item-color-background-selected: var(--jh-select-item-color-background-selected);
          --jh-list-item-color-border-selected: var(--jh-select-item-color-border-selected);
          display: block;
          position: relative;
          width: 100%;
        }
        .menu-container {
          max-width: var(--jh-select-menu-size-max-width, none);
          min-width: var(--jh-select-menu-size-min-width, none);
          box-sizing: border-box;
          overflow: visible;
          position: absolute;
          display: none;
          width: 100%;
        }
        .menu-container.show {
          display: block;
        }
        :host(:not([searchable])) input::selection {
          background-color: transparent;
        }
        jh-menu {
          max-height: var(--jh-select-menu-size-max-height, 480px);
          overscroll-behavior: contain;
        }
        /* fallback values added otherwise calc would fail if the custom properties are not set. */
        jh-list-group > jh-list-item {
          --jh-list-item-space-padding-left: calc(
            var(--jh-select-item-space-padding-left, var(--jh-dimension-600)) +
              var(--jh-select-item-space-padding-left-indent, var(--jh-dimension-200))
          );
        }
        /* remove list item focus styles so active class styles are applied correctly */
        jh-list-item:focus-visible {
          background-color: inherit;
          outline: none;
        }
        jh-list-item:not([selected]):focus-visible {
          background-color: inherit;
        }
        jh-list-item.is-active {
          background-color: var(
            --jh-list-item-color-background-focus,
            var(--jh-color-container-primary-hover)
          );
        }
        /* Ring only during arrow-key navigation, not passive filter/type-ahead highlight */
        jh-list-item.is-active.is-keyboard {
          outline-color: var(--jh-list-item-color-focus, var(--jh-border-focus-color));
          outline-style: var(--jh-border-focus-style);
          outline-width: var(--jh-border-focus-width);
          outline-offset: -2px;
        }
        jh-list-item[selected].is-active {
          background-color: var(
            --jh-list-item-color-background-selected,
            var(--jh-color-container-primary-selected)
          );
        }
        jh-list-item jh-icon-plus {
          --jh-icon-color-fill: var(--jh-select-item-icon-color-fill);
        }
        .no-results {
          color: var(--jh-select-no-results-color-text, var(--jh-color-content-secondary-enabled));
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `,
    ];
  }

  static get properties() {
    return {
      allowCustom: { type: Boolean, attribute: 'allow-custom' },
      menuPosition: { type: String, reflect: true, attribute: 'menu-position' },
      options: { type: Array, attribute: false },
      flipDisabled: { type: Boolean, attribute: 'flip-disabled' },
      searchable: { type: Boolean, reflect: true },
      noResultsText: { type: String, attribute: 'no-results-text' }
    };
  }

  constructor() {
    super();
    /**
     * Sets the position of the dropdown menu relative to the input field. The menu automatically flips when there is insufficient space unless `flip-disabled` is set.
     * @attr menu-position
     * @type {'bottom' | 'top'}
     */
    this.menuPosition = 'bottom';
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
    this.options = [];
    /**
     * Prevents the dropdown menu from automatically flipping its position when there is insufficient viewport space.
     * @attr flip-disabled
     * @type {boolean}
     */
    this.flipDisabled = false;
    /** Allows users to type in the input field to filter the list of options. 
     * @type {boolean}
    */
    this.searchable = false;
    /** Allows users to enter custom values not present in the list of options. Only applies when `searchable` is set.
     * @type {boolean}
     * @attr allow-custom
    */
    this.allowCustom = false;
    /** 
     * Sets the message shown in the menu when a search returns no matching options. Only applies when `searchable` is set. 
     * @type {string}
     * @attr no-results-text
     */
    this.noResultsText = 'No results found.';
    this.addEventListener('keydown', this.#handleKeydown);
    this.#boundDocumentClick = this.#handleDocumentClick.bind(this);
    this.#boundDocumentScroll = this.#handleDocumentScroll.bind(this);
    this.#boundWindowBlur = this.#handleCloseSelect.bind(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('keydown', this.#handleKeydown);
    document.removeEventListener('click', this.#boundDocumentClick, true);
    document.removeEventListener('scroll', this.#boundDocumentScroll, true);
    window.removeEventListener('blur', this.#boundWindowBlur);
    clearTimeout(this.#timer);
    clearTimeout(this.#announceTimer);
  }

  /**
   * @protected
   * @param {import('lit').PropertyValues} changedProperties
   */
  willUpdate(changedProperties) {
    if (changedProperties.has('options')) {
      if (!this.options) {
        this.#allOptions = [];
        this.#flatOptions = [];
        return;
      }
      const built = this.options.flatMap((item) => {
        if (item.groupValues) {
          return item.groupValues.map((subItem) => ({
            label: subItem.label != null ? subItem.label : String(subItem.value),
            ...subItem,
            groupLabel: item.groupLabel,
          }));
        }
        return {
          label: item.label != null ? item.label : String(item.value),
          ...item,
        };
      });
      // Re-append session customs so they survive author-driven options updates
      this.#allOptions = [
        ...built,
        ...this.#customOptions.filter(
          (c) => !built.some((o) => String(o.value) === String(c.value)),
        ),
      ];
      this.#flatOptions = this.#allOptions;
      this.#activeIndex = null;
      this.#searchTerm = null;

      // If no value is set yet, use the selected flag as the initial default
      if (this.value == null) {
        const selectedOption = this.#flatOptions.find((opt) => opt.selected);
        if (selectedOption) {
          this.value = String(selectedOption.value);
          this.#displayValue = selectedOption.label;
        }
      } else {
        // Value already set — resolve display label from new options
        this.#syncDisplayValue();
      }
    }

    // Handle external value changes
    if (changedProperties.has('value') && !changedProperties.has('options')) {
      this.#syncDisplayValue();
    }
  }

  #syncDisplayValue() {
    if (this.value == null) {
      this.#displayValue = null;
      return;
    }
    const match = this.#allOptions.find(
      (opt) => String(opt.value) === String(this.value)
    );
    if (match) {
      this.#displayValue = match.label ?? String(match.value);
    } else if (this.allowCustom) {
      this.#displayValue = String(this.value);
    } else {
      this.#displayValue = null;
    }
  }

  // Stable per-option id derived from the option value so aria-activedescendant
  // changes when the first filtered result changes. encodeURIComponent keeps the
  // value a single valid IDREF (no spaces/special characters).
  #optionId(option) {
    return `jh-select-option-${this.uniqueId}-${encodeURIComponent(String(option.value))}`;
  }

  // Debounced polite announcement so fast typing doesn't flood the screen reader.
  #announce(message) {
    clearTimeout(this.#announceTimer);
    this.#announceTimer = setTimeout(() => {
      this.#liveMessage = message;
      this.requestUpdate();
    }, 200);
  }

  async #scrollToActiveItem() {
    await this.updateComplete;
    if (this.#activeIndex === null) return;
    const active = this.#flatOptions[this.#activeIndex];
    const el = active && this.shadowRoot.getElementById(this.#optionId(active));
    if (!el) return;

    const menu = this.shadowRoot.querySelector('jh-menu');
    if (!menu) return;
    const scrollContainer = menu.shadowRoot?.querySelector('.menu-content') ?? menu;
    const menuRect = scrollContainer.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    // account for vertical padding on the menu
    const menuStyles = getComputedStyle(scrollContainer);
    const paddingTop = parseFloat(menuStyles.paddingTop);
    const paddingBottom = parseFloat(menuStyles.paddingBottom);

    const visibleTop = menuRect.top + paddingTop;
    const visibleBottom = menuRect.bottom - paddingBottom;

    if (elRect.bottom > visibleBottom) {
      scrollContainer.scrollTop += elRect.bottom - visibleBottom;
    } else if (elRect.top < visibleTop) {
      scrollContainer.scrollTop -= visibleTop - elRect.top;
    }
  }

  #handleDocumentClick(e) {
    if (!e.composedPath().includes(this)) {
      this.#handleCloseSelect();
    }
  }
  #handleDocumentScroll(e) {
    if (!e.composedPath().includes(this)) {
      this.#handleCloseSelect();
    }
  }

  async #handleOpenSelect({ keyboard = false } = {}) {
    const hasOptions = this.searchable ? this.#allOptions.length : this.#flatOptions.length;
    if (this.disabled || this.readonly || !hasOptions) return;
    if (!this.#inputWrapper || !this.#menuContainer) return;

    // Render the menu first so it's laid out (display: none can't be measured),
    // then measure/position it before the browser paints to avoid a flash.
    this.#open = true;
    this.requestUpdate();
    await this.updateComplete;
    // Return if a user triggers a "close" while awaiting the render.
    if (!this.#open) return;
    this.#flipMenu();

    document.addEventListener('click', this.#boundDocumentClick, true);
    // document click can't see clicks outside the window (e.g. parent page of an iframe)
    window.addEventListener('blur', this.#boundWindowBlur);
    // Delay adding scroll listener so the menu's own layout change doesn't trigger it
    requestAnimationFrame(() => {
      document.addEventListener('scroll', this.#boundDocumentScroll, true);
    });
    // Only set active item on keyboard open to avoid showing focus ring on mouse open
    if (keyboard && this.#activeIndex === null) {
      this.#keyboardNav = true;
      const selectedIdx = this.#flatOptions.findIndex(
        (opt) => String(opt.value) === String(this.value));
      this.#setActiveItem(selectedIdx !== -1 ? selectedIdx : 0);
    }
  }
  #handleCloseSelect() {
    this.#open = false;
    this.#buffer = '';
    this.#keyboardNav = false;
    // Revert the field to the selected value and restore the full option list
    this.#searchTerm = null;
    this.#applyFilter('');
    clearTimeout(this.#timer);
    if (this.#menuContainer) {
      this.#menuContainer.style.top = '';
      this.#menuContainer.style.bottom = '';
    }
    document.removeEventListener('click', this.#boundDocumentClick, true);
    document.removeEventListener('scroll', this.#boundDocumentScroll, true);
    window.removeEventListener('blur', this.#boundWindowBlur);
    this.#activeIndex = null;
    clearTimeout(this.#announceTimer);
    this.#liveMessage = '';
    this.requestUpdate();
  }

  #setActiveItem(index) {
    const options = this.#flatOptions;
    if (!options.length) return;

    // Stop at bounds, don't wrap around
    if (index < 0) index = 0;
    if (index >= options.length) index = options.length - 1;

    // Skip disabled items
    const start = index;
    const direction = index >= (this.#activeIndex ?? 0) ? 1 : -1;
    while (options[index]?.disabled) {
      index += direction;
      if (index < 0 || index >= options.length) {
        return; // no more options in this direction
      }
      if (index === start) return; // all disabled
    }

    this.#activeIndex = index;
    this.requestUpdate();
    this.#scrollToActiveItem();
  }

  #handleKeydown(e) {
    if (e.ctrlKey || e.metaKey) return;

    switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      if (!this.#open) {
        this.#handleOpenSelect({ keyboard: true });
      } else {
        // First arrow after a passive (search/type-ahead) highlight engages the current item, not the next
        const wasPassive = !this.#keyboardNav && this.#activeIndex !== null;
        this.#keyboardNav = true;
        if (wasPassive) {
          this.#setActiveItem(this.#activeIndex);
        } else {
          const selectedIdx = this.#flatOptions.findIndex(
            (opt) => String(opt.value) === String(this.value));
          this.#setActiveItem((this.#activeIndex ?? selectedIdx) + 1);
        }
      }
      return;

      case 'ArrowUp':
        e.preventDefault();
        if (!this.#open) {
          this.#handleOpenSelect({ keyboard: true });
        } else {
          // First arrow after a passive (search/type-ahead) highlight engages the current item, not the previous
          const wasPassive = !this.#keyboardNav && this.#activeIndex !== null;
          this.#keyboardNav = true;
          if (wasPassive) {
            this.#setActiveItem(this.#activeIndex);
          } else {
            const selectedIdx = this.#flatOptions.findIndex(
              (opt) => String(opt.value) === String(this.value));
            this.#setActiveItem(
              (this.#activeIndex ?? (selectedIdx !== -1 ? selectedIdx : this.#flatOptions.length)) - 1);
          }
        }
        return;

      case 'Enter':
        e.preventDefault();
        if (!this.#open) {
          this.#handleOpenSelect({ keyboard: true });
        } else if (this.#activeIndex !== null) {
          this.#handleSelection(this.#activeIndex);
          this.#handleCloseSelect();
        } else {
          this.#handleCloseSelect();
        }
        return;

      case ' ':
        // In searchable mode Space is a search character, not a selection key
        if (this.searchable) return;
        e.preventDefault();
        if (!this.#open) {
          this.#handleOpenSelect({ keyboard: true });
        } else if (this.#activeIndex !== null) {
          this.#handleSelection(this.#activeIndex);
          this.#handleCloseSelect();
        } else {
          this.#handleCloseSelect();
        }
        return;

      case 'Escape':
        this.#handleCloseSelect();
        return;

      case 'Tab':
        this.#handleCloseSelect();
        return;

      default:
        if (!this.searchable) this.#handleTypeAhead(e);
    }
  }

  #handleTypeAhead(e) {
    if (e.key.length !== 1) return;
    e.preventDefault();
    this.#keyboardNav = false;
    clearTimeout(this.#timer);
    this.#buffer += e.key;

    const matchIndex = JhFilter.jumpAhead(
      this.#flatOptions,
      this.#buffer,
      this.#activeIndex,
      'label',
    );

    if (matchIndex !== -1) {
      this.#setActiveItem(matchIndex);
      this.#handleSelection(matchIndex);
    }
    this.#timer = setTimeout(() => (this.#buffer = ''), 500);
  }

  #handleMenuClick(e) {
    const item = e.target.closest('jh-list-item');
    if (!item || item.disabled) return;

    const index = this.#flatOptions.findIndex((o) => this.#optionId(o) === item.id);
    if (index === -1) return;

    this.#handleSelection(index);
    this.#handleCloseSelect();
  }

  #handleTriggerClick() {
    if (this.#open) {
      this.#handleCloseSelect();
    } else {
      this.#handleOpenSelect();
    }
  }

  #handleInputFocus(e) {
    if (!this.searchable) return;
    // Select all so the first keystroke replaces the current value
    e.target.select();
  }

  #handleInputClick(e) {
    if (!this.searchable) return;
    // Prevent the wrapper click handler from toggling the menu closed
    e.stopPropagation();
    if (!this.#open) this.#handleOpenSelect();
  }

  #handleSearchInput(e) {
    if (!this.searchable) return;
    this.#searchTerm = e.target.value;
    this.#applyFilter(this.#searchTerm);
    // Highlight the first match so Enter can select it — surfaced, not committed
    this.#activeIndex = null;
    this.#keyboardNav = false;
    if (!this.#open) {
      this.#handleOpenSelect();
    }
    if (this.#flatOptions.length) {
      this.#setActiveItem(0);
    }
    // Announce counts only while filtering; stay quiet when the field is cleared back to the full list
    if (this.#searchTerm) {
      // Count real matches only; the custom-add entry is advertised separately
      const customAvailable = this.#flatOptions.some((o) => o.custom);
      const count = this.#flatOptions.filter((o) => !o.custom).length;
      let message;
      if (count) {
        message = `${count} result${count === 1 ? '' : 's'} available`;
        if (customAvailable) {
          message += `, or ${this.#useText.toLowerCase()} "${this.#searchTerm}"`;
        }
      } else if (customAvailable) {
        message = `${this.#useText} "${this.#searchTerm}" to add a custom value`;
      } else {
        message = this.noResultsText;
      }
      this.#announce(message);
    } else {
      clearTimeout(this.#announceTimer);
      this.#liveMessage = '';
    }
    this.requestUpdate();
  }

  #applyFilter(searchTerm) {
    this.#flatOptions = searchTerm
      ? JhFilter.filterList(this.#allOptions, searchTerm, this.allowCustom, 'label')
      : this.#allOptions;
  }

  #handleSelection(index) {
    const option = this.#flatOptions[index];
    if (!option || option.disabled) return;

    if (this.value !== String(option.value)) {
      this.value = String(option.value);
      this.#displayValue = option.label != null ? option.label : String(option.value);
      this.#activeIndex = index;
      this.requestUpdate();
      this.#scrollToActiveItem();

      if (option.custom) {
        this.#addCustomOption(option);
        this.dispatchCustomEvent('jh-custom-add');
      }
      //dispatch a jh-change event when the selected value changes.
      this.dispatchCustomEvent('jh-change');
    }
  }

  // Persist without the custom flag so the icon shows only on the add-time candidate
  #addCustomOption(option) {
    if (this.#customOptions.some((o) => String(o.value) === String(option.value))) return;
    const entry = { value: option.value, label: option.label };
    this.#customOptions = [...this.#customOptions, entry];
    this.#allOptions = [...this.#allOptions, entry];
  }

  //method to flip the menu if it is not fully visible on the viewport.
  //the menu will only flip if it is fully visible in the opposite direction.
  //if there is not enough space in either direction, the menu will stay in the original position.
  #flipMenu() {
    const currentPosition = this.menuPosition;

    //check if current position is a valid position otherwise make it fail.
    if (!['top', 'bottom'].includes(currentPosition)) return;

    const offset = 4;

    if (this.flipDisabled) {
      this.#setMenuAnchor(currentPosition, offset);
      return;
    }

    //get an array of the available positions
    const availablePositions = this.#getValidPositions(offset);

    //if only 1 position is available, set the menu anchor to that position, otherwise keep the current position.
    const newPosition = availablePositions.length === 1 ? availablePositions[0] : currentPosition;
    this.#setMenuAnchor(newPosition, offset);
  }

  #setMenuAnchor(position, offset) {
    const hostRect = this.getBoundingClientRect();
    const inputRect = this.#inputWrapper.getBoundingClientRect();

    // Convert viewport coordinates to host-relative coordinates
    const inputTopRelative = inputRect.top - hostRect.top;
    const inputBottomRelative = inputRect.bottom - hostRect.top;

    this.#menuContainer.style.top = '';
    this.#menuContainer.style.bottom = '';

    if (position === 'bottom') {
      // Menu opens below the input, leaving the offset so it clears the focus ring
      this.#menuContainer.style.top = `${inputBottomRelative + offset}px`;
    } else if (position === 'top') {
      // Menu opens above the input, leaving the same offset
      // bottom is relative to the bottom of :host
      const inputTopFromHostBottom = hostRect.height - inputTopRelative;
      this.#menuContainer.style.bottom = `${inputTopFromHostBottom + offset}px`;
    }
  }

  //method to check if the menu is fully visible on the screen
  #getValidPositions(offset) {
    const { menuHeight } = this.#getDimensions();

    const { elemTop, elemBottom } = this.#getCoordinates();

    const elemFromBottom = window.innerHeight - elemBottom;

    // Include the gap so a menu that still fits with the offset does not flip.
    // Returns false if menu with position top is out of the screen on the top
    const topOutTop = elemTop - menuHeight - offset > 0;

    // Returns false if menu with position bottom is out of the screen on the bottom
    const bottomOutBottom = elemFromBottom - menuHeight - offset > 0;

    //returns true if the condition is met.
    const allPositions = {
      top: topOutTop,
      bottom: bottomOutBottom,
    };

    //add valid positions to an array and return it.
    const validPositions = Object.entries(allPositions).reduce(
      (positions, [key, value]) => (value ? [...positions, key] : positions),
      [],
    );
    return validPositions;
  }

  //get the height of the menu
  #getDimensions() {
    return {
      menuHeight: this.shadowRoot.querySelector('jh-menu').getBoundingClientRect().height
    };
  }

  //get the coordinates of the top and bottom edge of the input without label/error text.
  #getCoordinates() {
    const inputRect = this.#inputWrapper.getBoundingClientRect();
    return {
      elemTop: inputRect.top,
      elemBottom: inputRect.bottom,
    };
  }

  /** @protected */
  renderLeftSlot() {
    return html` <slot name="jh-input-left" @slotchange=${this._handleSlotChange}>
      <slot name="jh-select-trigger-left"></slot>
    </slot>`;
  }
  /** @protected */
  renderRightSlot() {
    return html` <slot name="jh-input-right" @slotchange=${this._handleSlotChange}>
      ${this.#open
        ? html`<slot name="jh-select-trigger-open"><jh-icon-chevron-up-small></jh-icon-chevron-up-small></slot>`
        : html`<slot name="jh-select-trigger-closed"><jh-icon-chevron-down-small></jh-icon-chevron-down-small></slot>`}
    </slot>`;
  }

  /** @protected */
  renderInput() {
    const describedby =
      this.helperText || (this.errorText && this.invalid) ? this._getDescribedby() : undefined;
    const leftSlot = this.readonly ? null : this.renderLeftSlot();
    const rightSlot = this.readonly ? null : this.renderRightSlot();
    const clearButton = this.renderClearButton();

    return html`
      <div class="input-container">
        <div class="input-wrapper" @click=${this.#handleTriggerClick}>
          ${leftSlot}
          <input
            role="combobox"
            type="text"
            ?readonly=${this.readonly || !this.searchable}
            autocomplete="off"
            aria-haspopup="listbox"
            aria-autocomplete=${ifDefined(this.searchable ? 'list' : undefined)}
            aria-controls="jh-select-listbox-${this.uniqueId}"
            id="jh-input-${this.uniqueId}"
            aria-expanded=${this.#open ? 'true' : 'false'}
            aria-activedescendant=${ifDefined(
              this.#activeIndex !== null && this.#flatOptions[this.#activeIndex]
                ? this.#optionId(this.#flatOptions[this.#activeIndex])
                : undefined,
            )}
            aria-describedby=${ifDefined(describedby)}
            aria-invalid=${ifDefined(this.invalid ? 'true' : undefined)}
            aria-label=${ifDefined(this.accessibleLabel)}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @focus=${this.#handleInputFocus}
            @click=${this.#handleInputClick}
            @input=${this.#handleSearchInput}
            .value=${this.searchable && this.#searchTerm !== null
              ? this.#searchTerm
              : this.#displayValue ?? ''} />
          ${clearButton} ${rightSlot}
        </div>
      </div>
    `;
  }

  /**
   * @protected
   * @param {Array} options
   */
  #renderOption(option, idx) {
    const primaryText = option.custom
      ? `${this.#useText} "${option.label}"`
      : option.label != null
        ? option.label
        : String(option.value);
    return html`<jh-list-item
      role="option"
      tabindex="-1"
      ?disabled=${option.disabled}
      ?selected=${String(this.value) === String(option.value)}
      aria-selected=${String(this.value) === String(option.value)}
      id=${this.#optionId(option)}
      class="${this.#activeIndex === idx ? (this.#keyboardNav ? 'is-active is-keyboard' : 'is-active') : ''}"
      primary-text=${primaryText}
      secondary-text=${ifDefined(option.secondary)}
      >${option.custom
        ? html`<jh-icon-plus slot="jh-list-item-left" size="medium"></jh-icon-plus>`
        : option.leading
          ? html`<span slot="jh-list-item-left">${option.leading}</span>`
          : null}</jh-list-item>`;
  }

  #renderNoResults() {
    // Visual-only; the persistent live region handles the announcement.
    return html`<jh-list-item class="no-results" aria-hidden="true">${this.noResultsText}</jh-list-item>`;
  }

  renderData(options) {
    if (!options || !options.length) {
      return this.searchable ? this.#renderNoResults() : null;
    }

    const content = [];
    let index = 0;
    while (index < options.length) {
      const option = options[index];
      if (option.groupLabel) {
        const { groupLabel } = option;
        const groupItems = [];
        while (index < options.length && options[index].groupLabel === groupLabel) {
          groupItems.push(this.#renderOption(options[index], index));
          index += 1;
        }
        content.push(html`<jh-list-group label=${groupLabel}>${groupItems}</jh-list-group>`);
      } else {
        content.push(this.#renderOption(option, index));
        index += 1;
      }
    }
    return content;
  }

  /** @protected */
  render() {
    const label = this.renderLabel();
    const input = this.renderInput();
    const footer = this.renderFooter();

    return html`
      ${label} ${input} ${footer}
      <div class="sr-only" role="status" aria-live="polite">${this.#liveMessage}</div>
      ${this.options && this.options.length
        ? html` <div class="menu-container ${this.#open ? 'show' : ''}">
            <jh-menu
              role="listbox"
              id="jh-select-listbox-${this.uniqueId}"
              @click=${this.#handleMenuClick}>
              ${this.renderData(this.#flatOptions)}
            </jh-menu>
          </div>`
        : null}
    `;
  }
}

JhSelect.register('jh-select', JhSelect);
