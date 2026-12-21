/**
* SPDX-FileCopyrightText: 2026 Jack Henry
*
* SPDX-License-Identifier: Apache-2.0
*/

import { css, html } from 'lit';
import { JhElement } from '../element/element.js';

/**
 * TODO: Add a description of Avatar and when it should be used.
 *
 * [Avatar Storybook Documentation](https://main--68f8e6a25b256d0ef89b13e6.chromatic.com/?path=/docs/components-avatar--docs)
 *
 * @customElement jh-avatar
 */
export class JhAvatar extends JhElement {
  static get styles() {
    return css`
        :host {

      }
    `;
  }

  static get properties() {
    return {
      someProperty: { type: String }
    };
  }

  constructor() {
    super();
    /** @type {string | null} 
    * Property description 
    */
    this.someProperty = 'some initial value';
  }

  render() {
    return html`

    `;
  }
}
JhAvatar.register('jh-avatar', JhAvatar );