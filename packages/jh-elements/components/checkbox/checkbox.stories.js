// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

import { html, css } from 'lit';
import './checkbox.js';
import '../button/button.js';
import { action } from 'storybook/actions';

const storyStyles = css`
  .story-decorator {
    display: flex;
    justify-content: center;
  }
  jh-checkbox {
    margin-right: 16px;
  }
`;

const disableControls = {
  label: { control: { disable: true } },
  'helper-text': { control: { disable: true } },
  'error-text': { control: { disable: true } },
  invalid: { control: { disable: true } },
  name: { control: { disable: true } },
  value: { control: { disable: true } },
  'accessible-label': { control: { disable: true } },
  checked: { control: { disable: true } },
  disabled: { control: { disable: true } },
  required: { control: { disable: true } },
  novalidate: { control: { disable: true } },
  'show-indicator': { control: { disable: true } },
  indeterminate: { control: { disable: true } },
};

function logCustomEvent(name, e) {
  return action(name)({
    detail: e.detail,
    type: e.type,
    bubbles: e.bubbles,
    cancelable: e.cancelable,
    composed: e.composed,
    currentTarget: e.currentTarget,
    defaultPrevented: e.defaultPrevented,
    eventPhase: e.eventPhase,
    isTrusted: e.isTrusted,
    target: e.target,
    timeStamp: e.timeStamp,
  });
}

export default {
  component: 'jh-checkbox',
  title: 'Components/Checkbox',
  decorators: [
    (story) => html`
      <div class="story-decorator"
        @jh-change=${(e) => logCustomEvent('jh-change', e)}
      >
        ${story()}
      </div>
    `,
  ],
  argTypes: {
    checked: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    indeterminate: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    'helper-text': {
      control: 'text',
    },
    invalid: {
      control: 'boolean',
    },
    'error-text': {
      control: 'text',
    },
    name: {
      control: 'text',
    },
    value: {
      control: 'text',
    },
    required: {
      control: 'boolean', 
    },
    novalidate: {
      control: 'boolean',
    },
    'show-indicator': {
      control: 'boolean',
    },
    'accessible-label': {
      control: 'text',
    },
    form: { table: { disable: true } },
  },
};

export const Overview = {
  render: (args) => html`
    <jh-checkbox label="Label" helper-text="Helper text" show-indicator required></jh-checkbox>
    <jh-checkbox checked label="Label" helper-text="Helper text"></jh-checkbox>
    <jh-checkbox
      indeterminate
      label="Label"
      helper-text="Helper text"
    ></jh-checkbox>
    <jh-checkbox disabled label="Label" helper-text="Helper text"></jh-checkbox>
    <jh-checkbox
      checked
      disabled
      label="Label"
      helper-text="Helper text"
    ></jh-checkbox>
    <jh-checkbox
      indeterminate
      disabled
      label="Label"
      helper-text="Helper text"
    ></jh-checkbox>
  `,
};

Overview.argTypes = {
  ...disableControls,
};

Overview.parameters = {
  styles: storyStyles,
};

export const Playground = {
  render: (args) => html`
    <div style="width: 200px;">
      <jh-checkbox
        label=${args.label}
        helper-text=${args['helper-text']}
        ?invalid=${args.invalid}
        error-text=${args['error-text']}
        name=${args.name}
        value=${args.value}
        ?required=${args.required}
        ?novalidate=${args.novalidate}
        ?show-indicator=${args['show-indicator']}
        accessible-label=${args['accessible-label']}
        ?checked=${args.checked}
        ?disabled=${args.disabled}
        ?indeterminate=${args.indeterminate}
      ></jh-checkbox>
    </div>
  `,
};

Playground.args = {
  checked: false,
  disabled: false,
  indeterminate: false,
  label: 'Label',
  required: false,
  novalidate: false,
  'show-indicator': false,
  'helper-text': 'Helper text',
  invalid: false,
  'error-text': 'Error text',
  name: 'Test checkbox',
  value: 'Label',
  'accessible-label': 'Aria label',
};

Playground.parameters = {
  styles: storyStyles,
  theme: 'both-themes',
};

export const Default = { render: (args) => html`<jh-checkbox></jh-checkbox>` };

Default.argTypes = {
  ...disableControls,
};

Default.parameters = {
  styles: storyStyles,
};

export const Indeterminate = {
  render: (args) =>
    html`
      <jh-checkbox
        ?indeterminate=${args.indeterminate}
        ?checked=${args.checked}
        ?disabled=${args.disabled}
        label=${args.label}
      ></jh-checkbox>
    `,
};

Indeterminate.args = {
  indeterminate: true,
  checked: false,
  disabled: false,
  label: 'Indeterminate checkbox',
};

Indeterminate.argTypes = {
  ...disableControls,
  label: { control: { disable: false } },
  checked: { control: { disable: false } },
  indeterminate: { control: { disable: false } },
  disabled: { control: { disable: false } },
};

Indeterminate.parameters = {
  styles: storyStyles,
};

export const FormAssociated = {
  render: (args) => {
    const onClick = (event) => event.target.reset();
    return html`
      <form @submit=${submitAction()} name="demo-form">
        <jh-checkbox
          name=${args.name}
          ?checked=${args.checked}
          ?disabled=${args.disabled}
          ?indeterminate=${args.indeterminate}
          ?invalid=${args.invalid}
          ?required=${args.required}
          ?novalidate=${args.novalidate}
          ?show-indicator=${args['show-indicator']}
          error-text=${args['error-text']}
          value=${args.value}
          label=${args.label}
        ></jh-checkbox>
        <jh-button label="Submit" submit @click=${onClick}></jh-button>
      </form>
    `;
  },
};

/**
 * Handle a form submit event and log the action but don't actually submit the form
 */
function submitAction() {
  const onSubmit = action('onSubmit');
  const onFormdata = action('onFormdata');
  return (event) => {
    event.preventDefault();
    onFormdata([...new FormData(event.target)]);
    onSubmit(event);
  };
}

FormAssociated.args = {
  name: 'Demo checkbox name',
  value: 'Demo checkbox value',
  checked: false,
  required: false,
  novalidate: false,
  'show-indicator': false,
  'error-text': 'Error message',
  indeterminate: false,
  invalid: false,
  label: 'Label',
  disabled: false,
};
FormAssociated.argTypes = {
  'helper-text': { control: { disable: true } },
  'accessible-label': { control: { disable: true } },
};

FormAssociated.parameters = {
  styles: storyStyles,
};
