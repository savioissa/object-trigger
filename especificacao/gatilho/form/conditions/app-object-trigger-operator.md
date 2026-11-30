# app-object-trigger-operator

### Purpose

Operator select of a condition. Shows the options of the enum `ObjectTriggerConditionOperator` (`ObjectTriggerConditionOperator.md`), in the enum order, and emits `operatorSelected` with the chosen operator. It is used by `app-object-trigger-condition`, once in each condition; the "Operator" label and the error message belong to the condition.

### Components

| Component | Type | Where it is used |
| :---- | :---- | :---- |
| `p-dropdown` | External | Operator select |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `selectedOperator` | `ObjectTriggerConditionOperator` \| undefined | Chosen operator. With no value, the select shows the placeholder |
| `enabled` | Boolean (default=true) | Controls whether the operator can be changed |

### Outputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `operatorSelected` | Event\<`ObjectTriggerConditionOperator`\> | Fired on every operator change, with the chosen operator |

### Elements

#### Select

- **Tag:** `portal.generic.label.select` (placeholder)
- **Component:** `p-dropdown`
- **CSS:** — (default PrimeNG look); the list shows up to 480px high, enough for the 12 options with no scrolling.
- **Rules:**
  - the options, the order and the tag of each one are in `ObjectTriggerConditionOperator.md`; the selected text and the list text use the same tag;
  - it has no clear icon: once chosen, the operator can only be changed to another one.
- **Data source:** `ObjectTriggerConditionDTO.operator`

### Layout

Only the select, across the full width the condition gives the component (in the condition, `col-3`).

### States

| State | When | What is shown |
| :---- | :---- | :---- |
| Empty | `selectedOperator` is undefined | Placeholder `portal.generic.label.select` |
| Selected | Operator chosen | The operator tag |
| Read-only | `enabled` != true | Select disabled, with the default PrimeNG look (60% opacity), without the arrow |

### Behaviors

- **Given** the condition with a category, in edit mode, **when** the user picks an operator, **then** the component emits `operatorSelected` and `app-object-trigger-condition` enables or disables the Value according to the Required Values Count of the operator (see `app-object-trigger-condition.md` › Value field).

### CSS

| Class | Definition |
| :---- | :---- |
| :host | display: block; |
