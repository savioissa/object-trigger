# app-object-trigger-form

### Purpose
Trigger form: general data (Description, Status and Notes) and the Conditions and Actions
sections. It is used by the two trigger pages:

- **Create (`app-object-trigger-create`):** in edit mode, starting empty.
- **Trigger page (`app-object-trigger-home`):** filled with the saved trigger, read-only
  until the user clicks "Edit".

It has no header and no page buttons: the page that uses it brings its own, loads the
options and decides when to save.

### Components
| Component                            | Type     | Where it is used |
| ------------------------------------ | -------- | ---------------- |
| `app-object-trigger-condition-group` | Internal | Two in the Conditions section: "All" block and "Any" block, each below its title (`conditions/app-object-trigger-condition-group.md`) |
| `app-object-trigger-action-group`    | Internal | Action list in the Actions section (`actions/app-object-trigger-action-group.md`) |
| `p-dropdown`                         | External | Status field |
| `pInputText`                         | External | Description field |
| `pInputTextarea`                     | External | Notes field |
| `p-skeleton`                         | External | Loading state |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `form` | ObjectTriggerForm | Trigger form, created by the page that uses the component. The page reads from it what to save |
| `objectTriggerFields` | ObjectTriggerFieldDTO\[\] | Categories (one per field, no groups), passed on to the condition blocks |
| `webhooks` | WebhookDTO\[\] | Registered webhooks, passed on to the action group |
| `loading` | Boolean (default=false) | Shows the Loading state |
| `enabled` | Boolean (default=true) | Controls whether the form can be edited (fields, adding and removing conditions and actions) |


### Elements

#### "Description" label
- **Tag:** `iclass.generic.label.description`
- **CSS:** `t-label-field required`; `required` adds the red asterisk after the text.

#### Description field
- **Tag:** `portal.generic.placeholder.trigger-description` (placeholder)
- **Component:** `pInputText`
- **CSS:** `ui-input w-full`; with an error, the default PrimeNG red border, shown when the value was changed and is invalid.
- **Rules:** required; spaces only are not accepted; no character limit. When empty, shows
  `portal.generic.label.required-field` below it (`caption restrictions-header-error m-0`),
  which describes the field for screen readers, after the user leaves the field. Read-only:
  disabled.
- **Data source:** `ObjectTriggerDTO.description`

#### "Status" label
- **Tag:** `portal.generic.label.status`
- **CSS:** `t-label-field`

#### Status field
- **Component:** `p-dropdown`
- **CSS:** — (default PrimeNG look; full width through `.p-dropdown`)
- **Rules:** options "Editing" (`portal.generic.label.in-edit`), "Active"
  (`portal.generic.label.active`) and "Inactive" (`portal.generic.label.inactive`), in this
  order (the order of the enum `ObjectTriggerStatus`); on create, it starts at "Editing"; the
  selected text and the list text use the same tag. Read-only: disabled.
- **Data source:** `ObjectTriggerDTO.status` (enum `ObjectTriggerStatus`)

  | Enum | Value    | Option   | Tag                             |
  | ---- | -------- | -------- | ------------------------------- |
  | 1    | EDITING  | Editing  | `portal.generic.label.in-edit`  |
  | 2    | ACTIVE   | Active   | `portal.generic.label.active`   |
  | 3    | INACTIVE | Inactive | `portal.generic.label.inactive` |

#### "Notes" label
- **Tag:** `portal.generic.label.notes`
- **CSS:** `t-label-field`

#### Notes field
- **Tag:** `portal.generic.placeholder.trigger-notes` (placeholder)
- **Component:** `pInputTextarea`
- **CSS:** `ui-input w-full`; initial height of 3 lines, resizable.
- **Rules:** optional; no character limit. Read-only: disabled.
- **Data source:** `ObjectTriggerDTO.notes`

#### Divider
- **CSS:** `summary-divider`; separates the general data from the Conditions section and the
  Conditions section from the Actions section.

#### "Conditions" title
- **Tag:** `portal.generic.label.conditions`
- **CSS:** `t-title-sm`; `m-0` (PrimeFlex); h2; names the section for screen readers.

#### "Conditions" subtitle
- **Tag:** `portal.generic.label.conditions-set-trigger-execution`
- **CSS:** `description-medium`; `m-0` (PrimeFlex)

#### Condition type
- **Tag:** — (not shown in a field; each block has its own title)
- **Rules:**
  - The form uses two condition blocks: "All conditions must be satisfied" (all of them must
    be true) and "Any condition must be satisfied" (one being true is enough).
  - The type of a condition is given by the block where the user fills it in: a condition
    added in the "All" block is of type AND; in the "Any" block, of type OR. The user does
    not choose the type in any field.
  - `app-object-trigger-condition-group` and `app-object-trigger-condition` do not know the
    type: in `conditionChange` the condition returns the condition it received, with `type`
    untouched, and the block creates new conditions without a type.
  - On save ("Create" and "Save" buttons), each condition goes with the type of its block.
  - When a saved trigger is opened, the form gives each block only the conditions of its
    type (`conditions` input), in the order they were saved.
  - A condition does not move between blocks: to change the type, the user removes the
    condition from one block and adds it to the other.
- **Data source:** `ObjectTriggerConditionDTO.type` (enum `ObjectTriggerConditionType`)

  | Enum | Value | Block      | Block title                                      |
  | ---- | ----- | ---------- | ------------------------------------------------ |
  | 1    | AND   | "All"      | `portal.generic.label.all-conditions-satisfied`  |
  | 2    | OR    | "Any"      | `portal.generic.label.any-condition-satisfied`   |

#### "All" block title
- **Tag:** `portal.generic.label.all-conditions-satisfied` (Condition type table)
- **CSS:** `medium`; `m-0` (PrimeFlex); h3; names the "All" block for screen readers.

#### "All" block
- **Component:** `app-object-trigger-condition-group`
- **Behavior:** receives in `conditions` only the AND conditions, the categories and
  `enabled` (false when read-only). Stores the list emitted in `conditionsChange` and the
  validity emitted in `validityChange`, which is part of the decision to enable "Create" and
  "Save".
- **Rules:**
  - holds the AND (1) conditions: all of them must be met;
  - the block does not discard conditions without a category: they stay in the list and in
    `conditionsChange`. The form discards them on save (if the block filtered them, the row
    the user had just added would disappear from the screen).
- **Data source:** `ObjectTriggerDTO.conditions[]` with `type` = 1 (AND)

#### "Any" block title
- **Tag:** `portal.generic.label.any-condition-satisfied` (Condition type table)
- **CSS:** same as the "All" block title.

#### "Any" block
- **Component:** `app-object-trigger-condition-group`
- **Behavior:** same as the "All" block, with the OR conditions.
- **Rules:** holds the OR (2) conditions: one of them is enough; conditions without a
  category follow the same rule as the "All" block.
- **Data source:** `ObjectTriggerDTO.conditions[]` with `type` = 2 (OR)

#### "Actions" title
- **Tag:** `portal.generic.label.actions`
- **CSS:** `t-title-sm`; `m-0` (PrimeFlex); h2; names the section for screen readers.

#### "Actions" subtitle
- **Tag:** `portal.generic.label.define-trigger-actions`
- **CSS:** `description-medium`; `m-0` (PrimeFlex)

#### Action list
- **Component:** `app-object-trigger-action-group`, which receives the actions (`actions`),
  the webhooks and `enabled` (false when read-only). The list, the "Remove action" and "Add
  action" buttons and the "No actions" message are specified there.
- **Behavior:** stores the list emitted in `actionsChange` and the validity emitted in
  `validityChange`, which is part of the decision to enable "Create" and "Save".
- **Data source:** `ObjectTriggerDTO.actions[]`

### Layout
The component takes the full width (`page-content`, with `pb-7`, PrimeFlex): inner margin of
32px on the sides, 16px at the top and 4rem at the bottom; one column with 16px between the
blocks. The classes below are PrimeFlex, except `summary-divider`.

1. **General data (`grid`):** two columns of the same width (`col-6`): Description on the
   left and Status on the right; Notes below, spanning both (`col-12`). Each field is a
   column `flex flex-column gap-2 min-w-0`: label on top, field and error message below.
2. **Divider** (`summary-divider`: 18px above and below, on top of the 16px of the column).
3. **Conditions section (`flex flex-column gap-4`):** header with title and subtitle
   (`flex flex-column gap-2 mb-1`); "All" block; "Any" block. Each block is a column with
   1rem between the items (`flex flex-column gap-3`): the block title on top and
   `app-object-trigger-condition-group` below.
4. **Divider.**
5. **Actions section (`flex flex-column gap-4`):** header like the one of the Conditions
   section; below it, `app-object-trigger-action-group`.

### States
| State           | When                                                                         | What is shown |
| --------------- | ---------------------------------------------------------------------------- | ------------- |
| Loading | `loading` = true: while the options (and, on the trigger page, the trigger itself) are loaded | With `aria-busy="true"`, every block becomes `p-skeleton`, hidden from screen readers: general data with two labels (96 × 14px) and fields (42px high, 6px corners) side by side and one label with an 80px field across the full width; Conditions section with title (140 × 20px), subtitle (320 × 14px) and two 88px blocks (10px corners); Actions section with title, subtitle and one 88px block; each label sits 8px above its field; the dividers stay between the sections |
| Editing | `enabled` = true: create page, or trigger page after "Edit"                   | Fields enabled according to the rules of each one; add and remove buttons visible |
| Read-only | `enabled` = false: trigger page outside edit mode                                     | All fields disabled, with the default PrimeNG look (60% opacity); dropdowns without the arrow; no "Add action"; sections without items show the "No conditions" and "No actions" messages |
| Field with error | In edit mode, a required field was left empty or invalid and the user left it | Error message below the field; dropdown with red border and text (`field-invalid`); input, number and date with the default PrimeNG red border when the value was changed |

### Behaviors
- **Given** any required field, **when** the user has not interacted with it yet, **then** no
  error is shown, even with the field empty; the error only appears after the user leaves
  the field with an invalid value.
- **Given** the focus on any field, **when** the user presses Enter, **then** nothing is saved
  or created: that only happens through the page buttons.
- **Given** any state, **when** the language changes, **then** the internal texts of the
  calendar and of lists with no results start using the language tags: month names
  (`monthNames.0` to `monthNames.11`), short month names (`monthNamesShort.0` to
  `monthNamesShort.11`), day initials (`dayNamesMin.0` to `dayNamesMin.6`), first day of the
  week (`firstDayOfWeek`), date format (`dateFormat`) and list with no results
  (`portal.generic.results-not-found`).

### CSS
| Class | Definition      |
| ------ | --------------- |
| :host  | display: block; |
