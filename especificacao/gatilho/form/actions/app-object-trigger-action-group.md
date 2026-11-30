# app-object-trigger-action-group

### Purpose
List of the trigger's actions, inside the Actions section. Shows the actions, one per row, and
lets the user add and remove actions, with no limit on quantity. Each action is an
`app-object-trigger-action`; the remove button lives in this component, next to it. The
section title and subtitle live in `app-object-trigger-form`.

### Components
| Component                   | Type     | Where it is used |
| --------------------------- | -------- | ---------------- |
| `app-object-trigger-action` | Internal | One per action in the list (`app-object-trigger-action.md`) |
| `p-button`                  | External | "Remove action" and "Add action" buttons |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `actions` | ObjectTriggerActionDTO\[\] | The trigger's actions |
| `webhooks` | WebhookDTO\[\] | Registered webhooks, passed on to each action |
| `enabled` | Boolean (default=true) | Controls whether the group can be edited (add, remove and edit actions) |

### Outputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `actionsChange` | Event\<ObjectTriggerActionDTO\[\]\> | Fired when an action is added, removed or changed, with the whole list |
| `validityChange` | Event\<Boolean\> | Fired when the group goes from valid to invalid, or the other way around |

### Elements

#### Action list
- **Component:** `app-object-trigger-action`, one per action, receiving the action (`action`),
  the webhooks (`webhooks`) and `enabled`.
- **CSS:** `flex flex-column gap-3` (PrimeFlex); 1rem between rows.
- **Behavior:**
  - on each `actionChange`, the group replaces the changed action with the one received and
    emits `actionsChange` with the whole list. The changed action is found by its **position**
    in the list, because new actions do not have an id yet;
  - on each `validityChange` from an action, the group recalculates its own validity (see
    Group validity).
- **Rules:**
  - actions appear in the order they were added; no limit on quantity; with no actions, the
    list is not shown;
  - the group does not discard "Call webhook" actions without a webhook: they stay in the list and in `actionsChange`. The
    page discards them when saving (if the group filtered them, the action the user just
    added would disappear from the screen);
  - with `enabled` = false, each `app-object-trigger-action` receives `enabled` = false.

#### Group validity
- **Tag:** — (not shown on screen)
- **Rules:**
  - the group is valid when all of its actions are valid; a group with no actions is valid;
  - **initial value:** the group starts valid, and so does each action. The
    `app-object-trigger-action` only emits `validityChange` when its validity changes, and the
    valid starting point is the natural one: a new action has no webhook, and with no webhook it
    is valid; a saved action was already valid. When the `actions` input brings a new list
    from outside (trigger loaded, or changes discarded), the group starts over as valid;
  - **when an action is removed:** its validity leaves the calculation. If it was the only
    invalid one, the group becomes valid again and emits `validityChange` with `true`;
  - the group only emits `validityChange` when its own validity changes; the form uses this
    validity to decide whether "Create" and "Save" are enabled.

#### "Remove action" button
- **Tag:** — (icon only, no tooltip or `aria-label`, by team decision)
- **Component:** `p-button`
- **Icon:** `pi pi-trash`
- **CSS:** `btn--md btn--neutral`; `flex-shrink-0` (PrimeFlex); gray icon, no background; 48 × 32px, with the
  default PrimeNG width for an icon-only button.
- **Behavior:** on click, removes the action immediately, without confirmation, emits
  `actionsChange` with the list without it and recalculates the group validity.
- **Rules:** not shown with `enabled` = false.

#### "Add action" button
- **Tag:** `portal.generic.label.add-action`
- **Component:** `p-button`
- **Icon:** `pi pi-plus`
- **CSS:** `customer-portal-button-positive-color` on the element that wraps the button; white background, blue text.
- **Behavior:** on click, adds a new action at the end of the list and emits
  `actionsChange`. The new action has `type` = 3 (WEBHOOK_CUSTOM_PAYLOAD, see
  `ObjectTriggerActionType.md`) and empty `referredObjectId` and `param1`; on screen, it is in
  the No webhook state. Since an action with no webhook is valid, the group validity does not
  change.
- **Rules:** not shown with `enabled` = false.

#### "No actions" message
- **Tag:** `portal.generic.label.no-actions`
- **CSS:** `description-medium`; `m-0` (PrimeFlex)
- **Rules:** only shown with `enabled` = false, when there are no actions; takes the place of
  the list.

### Layout
The group is a column, with 1rem between items (`flex flex-column gap-3`, PrimeFlex):

1. **Action list:** each row has two parts, vertically centered and with 16px between them
   (`flex align-items-center gap-3`, PrimeFlex):
   1. **Left (takes the remaining space):** `app-object-trigger-action` (`flex-1 min-w-0`,
      PrimeFlex), with the action card (inner layout in `app-object-trigger-action.md`).
   2. **Right (button width, 48px):** "Remove action" button, vertically centered on the
      card. With `enabled` = false, this column does not exist and the card takes the full width.
2. **"Add action" button (below, left-aligned).** With `enabled` = false, it is not
   shown; with no actions, the "No actions" message takes the place of the list.

### States
| State                      | When                                     | What is shown |
| -------------------------- | ---------------------------------------- | ------------- |
| No actions                 | No action in the list                    | Only the "Add action" button |
| With actions               | One or more actions                      | One `app-object-trigger-action` per action, each with the trash button next to it; "Add action" below |
| Read-only                  | `enabled` = false (trigger page outside edit mode) | Actions with `enabled` = false, fields disabled (states in `app-object-trigger-action.md`); no "Remove action" or "Add action" |
| Read-only with no actions  | `enabled` = false and no actions         | `portal.generic.label.no-actions` |

### Behaviors
- **Given** the group in edit mode, **when** the user clicks "Add action", **then** a new
  empty `app-object-trigger-action` appears at the end of the list and the group emits
  `actionsChange`.
- **Given** the group in edit mode, **when** the user changes an action, **then** the group
  replaces the action at that position and emits `actionsChange` with the whole list.
- **Given** the group in edit mode, **when** an action goes from valid to invalid, or the
  other way around, **then** the group recalculates its validity and, if it changed, emits
  `validityChange`.
- **Given** the group in edit mode, **when** the user clicks an action's trash button,
  **then** that `app-object-trigger-action` leaves the list, without confirmation; the group
  emits `actionsChange` and, if the removed action was the only invalid one,
  `validityChange` with `true`.
- The behaviors of the fields (changing the webhook, validating the body, etc.) are in
  `app-object-trigger-action.md`.

### CSS
| Class  | Definition      |
| ------ | --------------- |
| :host  | display: block; |
