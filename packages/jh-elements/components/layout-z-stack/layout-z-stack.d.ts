// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

/**
 * Layout Z Stack
 *
 * @customElement jh-layout-z-stack
 *
 * @slot default - Use to insert layered elements. Each slotted element occupies the same cell and stacks in source order, with the last element on top.
 */
export class JhLayoutZStack extends JhElement {
    static get styles(): import("lit").CSSResult;
    static get properties(): {
        /** Sets the alignment of layered elements along the block (vertical) axis. */
        align: {
            type: StringConstructor;
            reflect: boolean;
        };
        /** Sets the alignment of layered elements along the inline (horizontal) axis. */
        justify: {
            type: StringConstructor;
            reflect: boolean;
        };
    };
    /** @type {'start' | 'end' | 'center' | 'stretch'} */
    align: "start" | "end" | "center" | "stretch";
    /** @type {'start' | 'end' | 'center' | 'stretch'} */
    justify: "start" | "end" | "center" | "stretch";
    render(): import("lit").TemplateResult<1>;
}
import { JhElement } from '../element/element.js';

declare global {
  interface HTMLElementTagNameMap {
    'jh-layout-z-stack': JhLayoutZStack;
  }
}
