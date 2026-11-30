# app-object-trigger-field-fk

### Purpose

Foreign key selection and view component to ObjectTriggerFieldDTO objects. Shows each ObjectTriggerFieldDTO as one line in a select component. Fires a selected event of type ObjectTriggerFieldDTO when selected or a cleared event if cleared.

### Components

| Component | Type | Usage |
| :---- | :---- | :---- |
| `p-dropdown` | External | Category select: one line per category, no group headers |

### Inputs

| Input | Type | Usage |
| :---- | :---- | :---- |
| `objectTriggerFields` | `ObjectTriggerFieldDTO[]` | Field list to populate the select |
| `selectedFieldId` | Numeric \| undefined | Id of the selected value. If set the select should show the corresponding ObjectTriggerFieldDTO formatted |
| `enabled` | Boolean (default=true) | Controls whether the selected value can be changed |

### Outputs

| Output | Type | Usage |
| :---- | :---- | :---- |
| `fieldSelected` | Event\<`ObjectTriggerFieldDTO`\> | Fired after any change in the selected value |
| `cleared` | Event\<\> | Fired after the select is cleared |

### Elements

#### Select

- **Component:** `p-dropdown`
- **Placeholder Tag:** `portal.createso.placeholder.find-category`
- **CSS:** — (default PrimeNG look)
- **Label:** translated value of `ObjectTriggerFieldDTO.objectTranslationTag` + " -> " + translated value of `ObjectTriggerFieldDTO.translationTag`.
- **Ordering:** order by label.
- **[showClear]**="true"
- **Selected Value:** the `ObjectTriggerFieldDTO` itself, its id set to `selectedFieldId` and the object fired in the `fieldSelected` event

### Layout

One column (`flex flex-column gap-2 min-w-0`, PrimeFlex)

### States

| State | When | What is shown |
| :---- | :---- | :---- |
| Empty | `selectedFieldId` is undefined | Placeholder `portal.createso.placeholder.find-category` |
| Selected | Category chosen | "Group -> Category" (e.g. "Service order -> Status"), with the clear icon |
| Read-only | `enabled` != true | Select disabled, with the default PrimeNG look (60% opacity), without the arrow and without the clear icon |

### Behaviors

- **Given** the condition in edit mode, **when** the user picks a category, **then** the component emits `fieldSelected` and `app-object-trigger-condition` enables the Operator and clears the Value (see `app-object-trigger-condition.md` › Behaviors).
- **Given** a chosen category, in edit mode, **when** the user clears the select (clear icon), **then** the component emits `cleared` and `app-object-trigger-condition` goes back to the No category state (see `app-object-trigger-condition.md` › Behaviors).

### CSS

| Class | Definition |
| :---- | :---- |
| :host | display: block; |
