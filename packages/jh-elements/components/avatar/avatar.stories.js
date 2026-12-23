/**
* SPDX-FileCopyrightText: 2026 Jack Henry
*
* SPDX-License-Identifier: Apache-2.0
*/

import { html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { action } from 'storybook/actions';
import '@jack-henry/jh-icons/icons-wc/icon-building.js';
import './avatar.js';

const imageSrc = '/images/avatar-sample.png';

const storyStyles = css`
  .overview-row {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--jh-dimension-600);
    margin: var(--jh-dimension-400) 0;
  }
`;

const disableControls = {
  'accessible-label': { control: { disable: true } },
  'accessible-disabled': { control: { disable: true } },
  actionable: { control: { disable: true } },
  disabled: { control: { disable: true } },
  href: { control: { disable: true } },
  initials: { control: { disable: true } },
  size: { control: { disable: true } },
  src: { control: { disable: true } },
  target: { control: { disable: true } },
  type: { control: { disable: true } },
};

export default {
  component: 'jh-avatar',
  title: 'Components/Avatar',
  tags: ['new'],
  decorators: [
    (story) => html`
      <div @click=${(e) => action('click')({ type: e.type, target: e.target })}>
        ${story()}
      </div>
    `,
  ],
  argTypes: {
    'accessible-label': {
      control: 'text',
    },
    actionable: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    href: {
      control: 'text',
    },
    initials: {
      control: 'text',
    },
    size: {
      control: 'select',
      options: ['x-small', 'small', 'medium', 'large', 'x-large'],
    },
    src: {
      control: 'text',
    },
    target: {
      control: 'select',
      options: ['_blank', '_self', '_parent', '_top'],
    },
    type: {
      control: 'select',
      options: ['person', 'business'],
    },
  },
  parameters: {
    styles: storyStyles,
  },
};

export const Overview = { render: (args) => html`
  <div class="overview-row">
    <jh-avatar accessible-label="Guest user" disabled></jh-avatar>
    <jh-avatar type="business" accessible-label="Acme Bank"></jh-avatar>
    <jh-avatar initials="EL" accessible-label="Emma Lopez"></jh-avatar>
    <jh-avatar src=${imageSrc} accessible-label="Emma Lopez"></jh-avatar>
  </div>
`};

Overview.argTypes = {
  ...disableControls,
};

export const Playground = { render: (args) => html`
  <jh-avatar
    accessible-label=${ifDefined(args['accessible-label'])}
    ?accessible-disabled=${args['accessible-disabled']}
    ?actionable=${args.actionable}
    ?disabled=${args.disabled}
    href=${ifDefined(args.href)}
    initials=${ifDefined(args.initials)}
    size=${ifDefined(args.size)}
    src=${ifDefined(args.src)}
    target=${ifDefined(args.target)}
    type=${ifDefined(args.type)}
  ></jh-avatar>
`};

Playground.args = {
  'accessible-label': 'Emma Lopez',
  'accessible-disabled': false,
  actionable: false,
  disabled: false,
  initials: 'EL',
  size: 'medium',
  type: 'person',
  href: null,
  target: null,
  src: null,
};

Playground.parameters = {
  theme: 'both-themes',
};

export const Default = { render: (args) => html`
  <div class="overview-row">
    <jh-avatar></jh-avatar>
  </div>
`};

Default.argTypes = {
  ...disableControls,
};

export const CustomIcon = { render: (args) => html`
  <div class="overview-row">
    <jh-avatar type="business" accessible-label="Acme Bank headquarters">
      <jh-icon-building slot="jh-avatar-icon"></jh-icon-building>
    </jh-avatar>
  </div>
`};

CustomIcon.argTypes = {
  ...disableControls,
};

export const Interactive = { render: (args) => html`
  <div class="overview-row">
    <jh-avatar actionable initials="EL" accessible-label="Open account menu"></jh-avatar>
  </div>
`};

Interactive.argTypes = {
  ...disableControls,
};