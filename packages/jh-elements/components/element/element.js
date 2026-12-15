/**
 * SPDX-FileCopyrightText: 2025 Jack Henry
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { LitElement } from 'lit';

let id = 0;

export class JhElement extends LitElement {
  /** @type {ElementInternals} */
  #internals;
  /** @type {number} */
  #id;

  constructor() {
    super();
    this.#internals = this.attachInternals();
  }

  connectedCallback() {
    super.connectedCallback();
    this.#id = id++;
  }

  // getter for unique id
  /** @type {number} */
  get uniqueId() {
    return this.#id;
  }

  // getter for element internals
  /**
   * @protected
   * @type {ElementInternals}
   */
  get internals() {
    return this.#internals;
  }

  /**
   * @param {string} eventName
   * @param {Object} [detail]
   */
  dispatchCustomEvent(eventName, detail = {}, options = {}) {
    const { bubbles = true, composed = true, cancelable = true } = options;

    // gather base detail info
    let baseDetail = {
      form: {
        formName: this.form?.name || null,
        name: this.name || null,
      },
      state: {
        // ensure falsy values are preserved
        value: this.value ?? null,
      },
      reference: {
        originHost: this.localName, 
      },
      meta: {
        timestamp: Date.now(), 
      },
    };

    const keysToMerge = ['form', 'state', 'reference', 'meta'];
    let finalDetail = { ...baseDetail };

    // merge subclass properties into the base properties for each key
    for (const key of keysToMerge) {
      if (detail[key]) {
        finalDetail[key] = { ...baseDetail[key], ...detail[key] };
      }
    }

    // Handle any "extra" properties that aren't in the standard keys
    Object.keys(detail).forEach(key => {
      if (!keysToMerge.includes(key)) {
        finalDetail[key] = detail[key];
      }
    });

    // create and dispatch event
    const event = new CustomEvent(eventName, {
      detail: finalDetail,
      bubbles,
      composed,
      cancelable,
    });
    this.dispatchEvent(event);
  }

  // register method to avoid custom element registry conflicts
  /**
   * @param {string} tagName
   * @param {CustomElementConstructor} targetClass
   */
  static register(tagName, targetClass) {
    if (customElements.get(tagName)) {
      console.warn(
        `Registry Conflict: <${tagName}> is already owned by another script.`
      );
      return;
    }
    customElements.define(tagName, targetClass);
  }
}