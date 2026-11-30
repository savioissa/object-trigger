# app-object-trigger-condition-group

### Purpose
Block of conditions to be used in the trigger form. It lists the conditions, one per row, and
lets the user add and remove conditions. Each condition (Category, Operator and Value) is an
`app-object-trigger-condition`; the remove button belongs to this component, next to it. The
block has no title and does not know the condition type (AND or OR): both belong to the form
(see `../app-object-trigger-form.md` › Condition type).

### Components
| Component                      | Type     | Where it is used |
| ------------------------------ | -------- | ---------------- |
| `app-object-trigger-condition` | Internal | One per condition of the block: Category, Operator and Value (`app-object-trigger-condition.md`) |
| `p-button`                     | External | "Remove condition" and "Add condition" buttons |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `conditions` | ObjectTriggerConditionDTO\[\] | Conditions of the block |
| `objectTriggerFields` | ObjectTriggerFieldDTO\[\] | Categories, passed on to each condition |
| `enabled` | Boolean (default=true) | Controls whether the block can be edited (adding, removing and editing conditions) |

### Outputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `conditionsChange` | Event\<ObjectTriggerConditionDTO\[\]\> | Fired when a condition is added, removed or changed, with the whole list of the block |
| `validityChange` | Event\<Boolean\> | Fired when the block goes from valid to invalid, or the other way around |

### Elements

#### Condition list
- **CSS:** `flex flex-column gap-3` (PrimeFlex); 1rem between the rows.
- **Component:** `app-object-trigger-condition`, one per condition, receiving the condition
  (`condition`), the categories (`objectTriggerFields`) and `enabled`.
- **Behavior:**
  - on each `conditionChange`, the block replaces the changed condition with the received one
    and emits `conditionsChange` with the whole list. The changed condition is found by its
    **position** in the list, because new conditions do not have an id yet;
  - on each `validityChange` of a condition, the block recalculates its own validity (see
    Block validity).
- **Rules:**
  - one row per condition, in the order they were added; no limit on the number; with no
    conditions, the list is not shown;
  - with `enabled` = false, each `app-object-trigger-condition` receives `enabled` = false.

#### Block validity
- **Tag:** — (not shown on screen)
- **Rules:**
  - the block is valid when all its conditions are valid; a block with no conditions is
    valid;
  - **initial value:** the block starts valid, and so does each condition.
    `app-object-trigger-condition` only emits `validityChange` when its validity changes, and
    starting valid is the natural choice: a new condition is empty, and empty is valid; a
    saved condition was already valid. When the `conditions` input brings a new list from
    outside (trigger loaded, or changes discarded), the block starts valid again;
  - **when a condition is removed:** its validity leaves the calculation. If it was the only
    invalid one, the block becomes valid again and emits `validityChange` with `true`;
  - the block only emits `validityChange` when its own validity changes; the form uses this
    validity to enable or not "Create" and "Save".

#### "Remove condition" button
- **Tag:** — (icon only, no tooltip and no `aria-label`, by team decision)
- **Component:** `p-button`
- **Icon:** `pi pi-trash`
- **CSS:** `btn--md btn--neutral`; `flex-shrink-0` (PrimeFlex); gray icon, no background; 48 × 32px, with the
  default PrimeNG width for an icon-only button.
- **Behavior:** on click, removes the condition right away, without confirmation, emits
  `conditionsChange` with the list without it and recalculates the block validity.
- **Rules:** not shown with `enabled` = false.

#### "Add condition" button
- **Tag:** `portal.generic.label.add-condition`
- **Component:** `p-button`
- **Icon:** `pi pi-plus`
- **CSS:** `customer-portal-button-positive-color` on the element that wraps the button; white background, blue text.
- **Behavior:** on click, adds a new condition at the end of the block and emits
  `conditionsChange`. The new condition has empty `field`, `operator`, `value1` and `value2`;
  its `type` is not set by the block (see `../app-object-trigger-form.md` › Condition type).
  On screen, Operator and Value appear disabled. Since an empty condition is valid, the block
  validity does not change.
- **Rules:** not shown with `enabled` = false.

#### "No conditions" message
- **Tag:** `portal.generic.label.no-conditions`
- **CSS:** `description-medium`; `m-0` (PrimeFlex)
- **Rules:** only shown with `enabled` = false, when the block has no rows; takes the place
  of the list.

### Layout
The block is a column, with 1rem between the items (`flex flex-column gap-3`, PrimeFlex):

1. **Condition list (top):** each row has two parts, vertically centered and with 16px between them (`flex align-items-center gap-3`, PrimeFlex):
   1. **Left (takes the remaining space):** `app-object-trigger-condition` (`flex-1 min-w-0`,
      PrimeFlex), with the Category, Operator and Value card (inner layout in
      `app-object-trigger-condition.md`).
   2. **Right (button width, 48px):** "Remove condition" button, vertically centered on the card. With
      `enabled` = false, this column does not exist and the card takes the full width.
2. **"Add condition" button (bottom, left-aligned).** With `enabled` = false, it is not
   shown; with no rows, the "No conditions" message takes the place of the list.

### States
| State                    | When                                                 | What is shown                                                                                    |
| ------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| No conditions            | The block has no rows                                | Only the "Add condition" button                                                                  |
| With conditions          | The block has one or more conditions                 | One `app-object-trigger-condition` per condition, each with the trash button next to it; "Add condition" below |
| Read-only                | `enabled` = false (trigger page outside edit mode)   | Conditions with `enabled` = false, fields disabled (states in `app-object-trigger-condition.md`); no "Remove condition" and no "Add condition" |
| Read-only with no conditions | `enabled` = false and the block has no rows      | `portal.generic.label.no-conditions` |

### Behaviors
- **Given** the block in edit mode, **when** the user clicks "Add condition", **then** a new
  empty `app-object-trigger-condition` appears at the end of the list and the block emits
  `conditionsChange`.
- **Given** the block in edit mode, **when** the user changes a condition, **then** the block
  replaces the condition at that position and emits `conditionsChange` with the whole list.
- **Given** the block in edit mode, **when** a condition goes from valid to invalid, or the
  other way around, **then** the block recalculates its validity and, if it changed, emits
  `validityChange`.
- **Given** the block in edit mode, **when** the user clicks the trash button of a condition,
  **then** that `app-object-trigger-condition` leaves the list, without confirmation; the
  block emits `conditionsChange` and, if the removed condition was the only invalid one,
  `validityChange` with `true`.
- The behaviors of the fields (changing the category, the operator etc.) are in
  `app-object-trigger-condition.md`.

### CSS
| Class                           | Definition |
| ------------------------------- | ---------- |
| :host                           | display: block; |
