# app-object-trigger-condition

### Purpose

One trigger condition: Category, Operator and Value, inside a card. It is used by `app-object-trigger-condition-group`, once for each condition of the block. The condition type (AND or OR) is not shown here: it is given by the block it belongs to (see `../app-object-trigger-form.md` › Condition type). The remove button is not part of this component: it belongs to the block, next to the card.

### Components

| Component | Type | Where it is used |
| :---- | :---- | :---- |
| `app-object-trigger-field-fk` | Internal | Category field (`app-object-trigger-field-fk.md`) |
| `app-object-trigger-operator` | Internal | Operator field (`app-object-trigger-operator.md`; options in the enum `ObjectTriggerConditionOperator.md`) |
| `p-dropdown` | External | Value of type List and Value with no category |
| `p-inputNumber` | External | Value of type Number |
| `p-calendar` | External | Value of type Date |
| `pInputText` | External | Value of type Text |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `condition` | ObjectTriggerConditionDTO | Condition to show and edit |
| `objectTriggerFields` | ObjectTriggerFieldDTO\[\] | Categories (fields), for the options of the Category field and the values of type List |
| `enabled` | Boolean (default=true) | Controls whether the condition can be edited |

### Outputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `conditionChange` | Event\<ObjectTriggerConditionDTO\> | Fired on every change, with the whole condition |
| `validityChange` | Event\<Boolean\> | Fired when the condition goes from valid to invalid, or the other way around |

### Elements

#### Card

- **CSS:** `div-filter`
- **Rules:** wraps the three fields; takes all the width the block gives it.

#### Category

- **Component:** `app-object-trigger-field-fk` (`app-object-trigger-field-fk.md`), which receives the categories (`objectTriggerFields`), the id of the condition category (`selectedFieldId`) and `enabled`.
- **Label:** `portal.generic.label.category`
- **CSS:** `equipment-event-label` on the label; the label is not associated with the select (team decision).
- **Behavior:**
  - when the user picks a category (`fieldSelected` output), the condition enables the Operator (starting at "Equal to", if there is none yet) and clears the Value;
  - when the user clears the category (`cleared` output), the condition goes back to the No category state: Operator and Value cleared and disabled.
- **Rules:** the Category is not required and has no error message: a condition with no category is ignored, does not block the "Create" and "Save" buttons and is not saved.
- **Data source:** `ObjectTriggerConditionDTO.field.id`

#### Operator

- **Component:** `app-object-trigger-operator` (`app-object-trigger-operator.md`), which receives the condition operator (`selectedOperator`) and `enabled`. The options, the order, the tags and how many values each operator requires are in the enum `ObjectTriggerConditionOperator` (`ObjectTriggerConditionOperator.md`).
- **Label:** `iclass.generic.label.select-operator`
- **CSS:** `equipment-event-label` on the label; the label is not associated with the select, as in Category.
- **Behavior:** when the user picks an operator (`operatorSelected` output), the condition adjusts the Value by the Required Values Count of the operator: with 0, the Value is cleared and disabled; with 1 or 2, the Value is enabled and keeps the value already chosen (with 2, the "To" field also appears).
- **Rules:** disabled while the condition has no category (`enabled` = false). With a category, it is required; since it starts at "Equal to" when the category is picked and cannot be cleared, in practice it is never empty. If it is empty (e.g. a condition saved without an operator), it shows `portal.generic.label.required-field` (`caption restrictions-header-error m-0`) below the component.
- **Data source:** `ObjectTriggerConditionDTO.operator` (enum `ObjectTriggerConditionOperator`)

#### "Value" label

- **Tag:** `portal.generic.label.value`
- **CSS:** `equipment-event-label`; associated with the Value field.

#### Value field

- **Tag:** placeholder depending on the case (see Rules)
- **Component:** depends on the category type: `p-dropdown` (List), `p-inputNumber` (Number), `p-calendar` (Date) or `pInputText` (Text); with no category, a disabled `p-dropdown`.
- **CSS:** type List and no category, default PrimeNG look; type Number, `w-full` on the component and `ui-input w-full` on the input; type Date, `w-full` on the component and `ui-input` on the input; type Text, `ui-input w-full`.
- **Behavior:**
  - **List:** when opened, shows the values of the category (up to 480px high, scrolling beyond that); when one is picked, the field shows the value.
  - **Number:** accepts a decimal number with up to 2 decimal places, in the number format of the user language.
  - **Date:** opens a calendar through the calendar icon inside the field and accepts a date typed in the date format of the user language. In the calendar, the month name uses `monthNames.0` to `monthNames.11`, the month picker uses `monthNamesShort.0` to `monthNamesShort.11`, the weekday initials use `dayNamesMin.0` to `dayNamesMin.6` and the week starts on the day given by `firstDayOfWeek`.
  - **Text:** accepts free text; leading and trailing spaces are not saved.
- **Rules:**
  - No category: disabled, with the placeholder `portal.generic.placeholder.select-category-first`.
  - With an operator that uses no value (Present, Absent): empty, disabled, with the placeholder `portal.generic.placeholder.value-not-applicable`; the condition is saved with no value.
  - With a range operator (Between, Between or equal): the Value becomes two fields side by side, of the same type (see Layout), both enabled and required: the start, with the placeholder `iclass.generic.label.from`, and the end, with the placeholder `iclass.generic.label.to`, which is also the field name for screen readers (the start uses the "Value" label). There is no check that the start is lower than the end. When switching to an operator that is not a range, the end is cleared and disappears, and the start stays as the Value.
  - In all other cases: one field, enabled and required (for type Text, spaces only are not accepted), with the placeholder of the type: List `portal.generic.placeholder.select-value`, Number `portal.generic.placeholder.number-value` and Text `portal.generic.placeholder.type-value`; type Date has no placeholder.
  - With no value, shows `portal.generic.label.required-field` (`caption restrictions-header-error m-0`) after the user leaves the field; in a range, a single message below both fields, if either of them is empty. For type List, the dropdown gets a red border and text (`field-invalid`); for types Number, Date and Text, the default PrimeNG red border applies, shown when the value was changed and is invalid.
  - When disabled, it has the default PrimeNG look for a disabled field; the disabled dropdown does not show the arrow (`.p-dropdown.p-disabled`).
  - Today only the "Status" category exists, and it is of type List, with the values Open, Scheduled, In service, Approval, Technician queue, Traveling, Dispatched, Linked to partner, Under review, Completed, Closed, Halted, Pre-opened and Support, in this order.
- **Data source:** single value, or "From" in a range, in `ObjectTriggerConditionDTO.value1`; "To" of the range in `ObjectTriggerConditionDTO.value2`; with Present and Absent, both are empty.

### Layout

Card (`div-filter`) with a 12-column grid inside (`grid`, PrimeFlex; 1rem between the columns):

1. **Category (left):** label and `app-object-trigger-field-fk`, in `col-5` (5 of 12).
2. **Operator (middle):** label and `app-object-trigger-operator`, in `col-3` (3 of 12).
3. **Value (right):** `col-4` (4 of 12).

Each one is also a column `flex flex-column gap-2 min-w-0` (PrimeFlex): label on top, field and error message below. With a range operator, the Value has the two fields ("from" and "to") side by side, with the same width and 8px between them (`flex gap-2`, each `flex-1 min-w-0`, PrimeFlex).

### States

| State | When | What is shown |
| :---- | :---- | :---- |
| No category | Condition just added, or category cleared | Category with placeholder; Operator and Value disabled, with their placeholders |
| With category | Category picked and an operator that uses a value | Operator filled in; Value enabled with the control of the category type |
| Operator with no value | Operator Present or Absent | Value empty and disabled, with `portal.generic.placeholder.value-not-applicable` |
| Range operator | Operator Between or Between or equal | Value with two fields side by side, of the category type, with the placeholders `iclass.generic.label.from` and `iclass.generic.label.to` |
| Required field empty | Operator or Value enabled and empty, after the user left the field | `portal.generic.label.required-field` below the field; red border on the Value dropdown of type List (`field-invalid`) and, on the input fields, the default PrimeNG red border when the value was changed |
| Read-only | `enabled` = false (trigger page outside edit mode) | Fields disabled with the default PrimeNG look (60% opacity); dropdowns without the arrow |

### Behaviors

- **Given** a condition with category, operator and value picked, **when** the user changes the category, **then** the operator is kept and the value is cleared (in a range, both), using the control of the new category type.
- **Given** a condition with a category, **when** the user clears the category, **then** the condition goes back to the No category state: Operator and Value cleared and disabled.
- **Given** the condition in edit mode, **when** any field changes, **then** the component emits `conditionChange` with the whole condition; if the condition went from valid to invalid, or the other way around, it also emits `validityChange`. It is valid when it has no category, or when it has an operator and the values that operator requires (see Required Values Count in `ObjectTriggerConditionOperator.md`).

### CSS

| Class | Definition |
| :---- | :---- |
| :host | display: block; |
