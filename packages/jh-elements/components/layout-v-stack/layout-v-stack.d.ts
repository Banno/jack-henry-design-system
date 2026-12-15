// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

/**
 * Layout V Stack
 *
 * @customElement jh-layout-v-stack
 * @cssprop --jh-layout-v-stack-gap - The space between slotted elements. Defaults to the `--jh-dimension-{gap}` token.
 * @cssprop --jh-layout-v-stack-padding - The padding inside the layout container. Defaults to the `--jh-dimension-{padding}` token.
 *
 * @slot default - Use to insert slotted elements inside the layout container.
 */
export class JhLayoutVStack extends JhElement {
    static get styles(): import("lit").CSSResult;
    static get properties(): {
        /** Sets the gap between elements slotted in the container. */
        gap: {
            type: StringConstructor;
            reflect: boolean;
        };
        /** Sets the inner padding of the layout container.  */
        padding: {
            type: StringConstructor;
            reflect: boolean;
        };
        /** Sets the alignment of slotted elements along the cross axis. */
        align: {
            type: StringConstructor;
            reflect: boolean;
        };
        /** Sets the alignment of the slotted elements along the main axis. */
        justify: {
            type: StringConstructor;
            reflect: boolean;
        };
        /** Determines whether the slotted elements should wrap onto multiple columns. */
        wrap: {
            type: BooleanConstructor;
            reflect: boolean;
        };
    };
    /** @type {'0' | '25' | '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '1000'} */
    gap: "0" | "25" | "50" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900" | "1000";
    /** @type {'0' | '25' | '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '1000'} */
    padding: "0" | "25" | "50" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900" | "1000";
    /** @type {'start' | 'end' | 'center' | 'stretch' | 'baseline'} */
    align: "start" | "end" | "center" | "stretch" | "baseline";
    /** @type {'start' | 'end' | 'center' | 'between' | 'around' | 'evenly'} */
    justify: "start" | "end" | "center" | "between" | "around" | "evenly";
    /** @type {boolean} */
    wrap: boolean;
    render(): import("lit").TemplateResult<1>;
}
import { JhElement } from '../element/element.js';

declare global {
  interface HTMLElementTagNameMap {
    'jh-layout-v-stack': JhLayoutVStack;
  }
}
