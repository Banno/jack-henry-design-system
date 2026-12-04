// SPDX-FileCopyrightText: 2026 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

/**
 * Deprecated slots, cssProperties, and event description updates.
 * Keyed by component class name, e.g. `JhBadge`.
 * const deprecations = {
 * ComponentName: {
 *   slots:        { [slotName]: deprecatedMessage },
 *   cssProperties:{ [propName]: deprecatedMessage },
 *   events:       { [eventName]: { prependToDescription: string } 
 *  },
 * ...
 * }
 */
export const deprecations = {
    // JhNotification: {
    //     slots: {'jh-notification-action': 'The `jh-notification-action` slot is deprecated.'},
    //     cssProperties: {'--jh-notification-action-color-background-active': 'The `--jh-notification-action-color-background-active` CSS property is deprecated.'},
    //     events: {'jh-dismiss': { prependToDescription: 'The `jh-dismiss` event is deprecated.' }}
    // }
    JhSelect: {
        cssProperties: {
            '--jh-select-item-color-background': 'Use `--jh-select-item-color-background-enabled` instead.',
            '--jh-select-menu-z-index': 'The Popover API handles z-index automatically.'

        }
    }
};