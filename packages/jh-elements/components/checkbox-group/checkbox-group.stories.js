// SPDX-FileCopyrightText: 2025 Jack Henry
//
// SPDX-License-Identifier: Apache-2.0

import { html, css } from 'lit';
import './checkbox-group.js';
import '../checkbox/checkbox.js';
import '../button/button.js';
import { action } from 'storybook/actions';
import { ifDefined } from 'lit/directives/if-defined.js';

const storyStyles = css`
  .story-decorator {
    display: flex;
    justify-content: center;
  }
  .container {
    margin-right: 40px;
    width: 400px;
  }
`;

const disableControls = {
  disabled: { control: { disable: true } },
  label: { control: { disable: true } },
  'helper-text': { control: { disable: true } },
  'error-text': { control: { disable: true } },
  'accessible-label': { control: { disable: true } },
  'min-required': { control: { disable: true } },
  'max-required': { control: { disable: true } },
  orientation: { control: { disable: true } },
  invalid: { control: { disable: true } },
  required: { control: { disable: true } },
  novalidate: { control: { disable: true } },
  'show-indicator': { control: { disable: true } },
  form: { table: { disable: true } },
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
  component: 'jh-checkbox-group',
  title: 'Components/Checkbox Group',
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
    disabled: {
      control: 'boolean',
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
    invalid: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    'min-required': {
      control: 'number',
    },
    'max-required': {
      control: 'number',
    },
    'helper-text': {
      control: 'text',
    },
    'error-text': {
      control: 'text',
    },
    'accessible-label': {
      control: 'text',
    },
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal'],
    },
  },
};

export const Overview = {
  render: (args) => html` <div class="container">
      <jh-checkbox-group invalid>
        <jh-checkbox
          label="checkbox 1"
          helper-text="Helper text"
          name="checkbox-1"
          value="value-1"
        ></jh-checkbox>
        <jh-checkbox
          label="checkbox 2"
          helper-text="Helper text"
          name="checkbox-2"
          value="value-2"
        ></jh-checkbox>
        <jh-checkbox
          label="checkbox 3"
          helper-text="Helper text"
          name="checkbox-3"
          value="value-3"
          checked
        ></jh-checkbox>
      </jh-checkbox-group>
    </div>
    <div class="container">
      <jh-checkbox-group
        label="Label"
        helper-text="Helper text group"
        orientation="horizontal"
        disabled
      >
        <jh-checkbox label="checkbox 4" name="checkbox-4" value="value-4"></jh-checkbox>
        <jh-checkbox
          label="checkbox 5"
          name="checkbox-5"
          value="value-5"
          disabled
        ></jh-checkbox>
        <jh-checkbox label="checkbox 6" name="checkbox-6" value="value-6"></jh-checkbox>
      </jh-checkbox-group>
    </div>
    <div class="container">
      <jh-checkbox-group
        label="Label"
        helper-text="Helper text group"
        orientation="horizontal"
        error-text="Error text"
        invalid
      >
        <jh-checkbox label="checkbox 4" name="checkbox-4" value="value-7"></jh-checkbox>
        <jh-checkbox
          label="checkbox 5"
          name="checkbox-5"
          disabled
        value="checkbox-5"></jh-checkbox>
        <jh-checkbox label="checkbox 6" name="checkbox-6" value="value-8"></jh-checkbox>
      </jh-checkbox-group>
    </div>`,
};

Overview.argTypes = { ...disableControls };

Overview.parameters = {
  styles: storyStyles,
};

export const Playground = {
  render: (args) => html` <div>
    <jh-checkbox-group
      label=${ifDefined(args.label && args.label !== '' ? args.label : null)}
      helper-text=${args['helper-text']}
      ?required=${args.required}
      ?novalidate=${args.novalidate}
      ?show-indicator=${args['show-indicator']}
      min-required=${args['min-required']}
      max-required=${args['max-required']}
      orientation=${args.orientation}
      accessible-label=${args['accessible-label']}
      ?invalid=${args.invalid}
      ?disabled=${args.disabled}
      error-text=${args['error-text']}
    >
      <jh-checkbox
        label="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur metus massa, mollis euismod lorem ut, tincidunt dignissim ex."
        name="checkbox-1"
        value="value-1"
        helper-text="Helper text"
        checked
      ></jh-checkbox>
      <jh-checkbox
        label="Label"
        indeterminate
        checked
        name="checkbox-2"
        value="value-2"
        helper-text="Helper text"
      ></jh-checkbox>
      <jh-checkbox
        label="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        name="checkbox-3"
        value="value-3"
        helper-text="Helper text"
      ></jh-checkbox>
      <jh-checkbox
        label="Slightly longer label"
        name="checkbox-3"
        value="value-4"
        helper-text="Helper text"
      ></jh-checkbox>
    </jh-checkbox-group>
  </div>`,
};

Playground.args = {
  label: 'Label',
  disabled: false,
  'helper-text': 'Select at least 2 options',
  required: true,
  novalidate: false,
  'show-indicator': true,
  orientation: 'horizontal',
  'accessible-label': '',
  invalid: true,
  'error-text': 'Error',
  'min-required': 2,
  'max-required': 4,
};

Playground.parameters = {
  styles: storyStyles,
  theme: 'both-themes',
};

export const FormAssociated = {
  render: (args) => {
    const onClick = (event) => event.target.reset();
    return html`
      <form @submit=${submitAction()}>
        <jh-checkbox-group>
          <jh-checkbox
            label="checkbox 1"
            helper-text="Helper text"
            value="value-1"
            name="checkbox-1"
          ></jh-checkbox>
          <jh-checkbox
            label="checkbox 2"
            helper-text="Helper text"
            name="checkbox-2"
            value="value-2"
          ></jh-checkbox>
          <jh-checkbox
            label="checkbox 3"
            helper-text="Helper text"
            name="checkbox-3"
            value="value-3"
          ></jh-checkbox>
        </jh-checkbox-group>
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
FormAssociated.argTypes = { ...disableControls };
FormAssociated.parameters = {
  styles: storyStyles,
};
