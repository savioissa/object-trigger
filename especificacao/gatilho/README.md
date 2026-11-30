# Trigger

### Main and secondary entities
| Entity           | Role      | Tag                                      | EN translation | In the API |
| ---------------- | --------- | ---------------------------------------- | -------------- | ---------- |
| Trigger          | Main      | `portal.generic.label.trigger`           | Trigger        | `ObjectTriggerDTO` |
| Condition        | Secondary | `portal.measurementtype.label.condition` | Condition      | `ObjectTriggerConditionDTO` |
| Category         | Secondary | `portal.generic.label.category`          | Category       | `ObjectTriggerFieldDTO` (the observed field) |
| Action           | Secondary | `portal.generic.label.action`            | Action         | `ObjectTriggerActionDTO` |
| Webhook          | Secondary | `portal.generic.label.webhook`           | Webhook        | `WebhookDTO` |
| Service order    | Secondary | `iclass.generic.label.service-order`     | Service order  | `ObjectTriggerFieldDTO.objectType` = 1 (the object the field belongs to) |

### Glossary
| Term                | Meaning |
| ------------------- | ------- |
| Trigger             | Automatic rule that runs actions when the conditions are met. It is the main entity of this specification. |
| Condition           | Criterion that decides whether the trigger runs. It is made of Category, Operator and Value. |
| "All" block         | Block of conditions in which all of them must be met ("All conditions must be satisfied"). Its conditions are of type AND (1). |
| "Any" block         | Block of conditions in which one is enough ("Any condition must be satisfied"). Its conditions are of type OR (2). |
| Condition type      | AND (1) or OR (2), in `ObjectTriggerDTO.conditions[].type`. It is set by the block in which the user fills in the condition, not by a field. |
| Category            | Data evaluated in the condition, organized in groups (e.g.: group "Service order", category "Status"). The category type (List, Number, Date or Text) defines how the Value is entered. In the API, the screen's category is the **field** (`ObjectTriggerFieldDTO`, e.g.: `actstatus`), and the group is the **object** the field belongs to (`objectType`, e.g.: 1 = Service order). In the API, "category" is the name of the object, that is, of the screen's group. |
| Operator            | Comparison made in the condition (e.g.: Equal to, Between, Present). Some operators do not use a Value; "Between" and "Between or equal" use two (from and to). |
| Value               | Value the category is compared with. |
| Action              | What the trigger does when the conditions are met: "Call webhook" or "Close event". |
| Webhook             | Registered HTTP call, with name, URL, description, method and template body. |
| Request body        | JSON text sent by the webhook, editable in the action. |
| Service order       | Entity whose data (such as the Status) is evaluated in the conditions. |
| Read-only           | Mode of the trigger page in which the fields are locked; "Edit" switches to edit mode. |
| List                | Page that lists the registered triggers, with filter, sorting and pagination. |
| Create              | Page to register a new trigger. |
| Home                | Page of a specific trigger (also called the trigger page), opened from the list or after creating a trigger; it lets the user view and edit it. |

### Folders
The root holds this README and `translations.md`. The `list/`, `create/` and `home/` folders have
one `.md` per component. The `form/` folder has the form and two subfolders, `conditions/` and
`actions/`, plus a README that explains this organization. `form/conditions/` also holds
`ObjectTriggerConditionOperator.md`, the operator enum, and `form/actions/` holds `ObjectTriggerActionType.md`, the action type enum.

| Folder            | Component                            | Role            | Status   |
| ----------------- | ------------------------------------ | --------------- | -------- |
| list              | `app-object-trigger-list`            | list            | defined  |
| list              | `app-object-trigger-filter`          | filter          | defined  |
| list              | `app-object-trigger-card`            | card            | defined  |
| create            | `app-object-trigger-create`          | create          | defined  |
| home              | `app-object-trigger-home`            | home            | defined  |
| form              | `app-object-trigger-form`            | form            | defined  |
| form/conditions   | `app-object-trigger-condition-group` | condition-group | defined  |
| form/conditions   | `app-object-trigger-condition`       | condition       | defined  |
| form/conditions   | `app-object-trigger-field-fk`        | field-fk        | defined  |
| form/conditions   | `app-object-trigger-operator`        | operator        | defined  |
| form/actions      | `app-object-trigger-action-group`    | action-group    | defined  |
| form/actions      | `app-object-trigger-action`          | action          | defined  |
| form/actions      | `app-object-trigger-webhook-fk`      | webhook-fk      | defined  |
| form/actions      | `app-object-trigger-json-editor`     | json-editor     | defined  |

`app-object-trigger-form` and the components in `form/` serve both pages: create and
home.

## Pages

### List

#### Purpose
Lists the registered triggers. It lets the user find a trigger by filter and sorting, open a
trigger's page and start creating a new one.

#### Components
| Component                   | Type     | Role on the page |
| --------------------------- | -------- | ---------------- |
| `app-object-trigger-list`   | Internal | Page container: header, sorting panel, states and pagination. |
| `app-icl-generic-ordering`  | External | Optional sorting panel (generic product component). Receives the Status and Description fields. |
| `app-object-trigger-filter` | Internal | Optional panel. Narrows the result by Description and Status. |
| `app-object-trigger-card`   | Internal | Represents a trigger. Repeats for each trigger on the page. |
| `p-paginator`               | External | Result pagination. |
| `p-button`                  | External | Header action buttons. |
| `p-toast`                   | External | Error message on load. |

#### Layout
The page is split into two sections:

1. **Header (top, fixed on scroll):** page title and the "New", "Filters", "Sort" and
   "Refresh" buttons.
2. **Content (below):** open panels, one `app-object-trigger-card` per trigger, stacked in a
   column, and the `p-paginator` at the bottom, on the right.

The `app-object-trigger-filter` panel and the sorting panel (`app-icl-generic-ordering`), when
open, appear at the top of the content, the filter above the sorting.

#### Component flow
- **Given** the filter panel is open, **when** the user types in Description or picks a Status
  in `app-object-trigger-filter` (output `filtroChange`, with the whole filter), **then**
  `app-object-trigger-list` keeps the filled-in filter, which appears as a chip, without
  applying it: the list does not change.
- **Given** a filled-in filter, **when** the user clicks "Refresh" in
  `app-object-trigger-list`, **then** the filled-in filter takes effect, the list is fetched
  again, goes back to page 1 (if the filter changed) and shows the With results or No results
  (with filter) state.
- **Given** some filled-in filter, **when** the user removes a chip or clicks "Clean Filters"
  in `app-object-trigger-filter` (output `aplicar`, with the remaining filter), **then**
  `app-object-trigger-list` applies that filter right away, without the need for "Refresh",
  and goes back to page 1.
- **Given** the list has results, **when** the user clicks "Open" in
  `app-object-trigger-card`, **then** the trigger page opens
  (`/object-trigger/<trigger id>/home`; see Pages › Home, below).
- **Given** any state, **when** the user clicks "New" in `app-object-trigger-list`, **then**
  the create page opens (`/object-trigger/register`; see Pages › Create, below).

### Create

#### Purpose
Registers a new trigger. It lets the user describe the trigger, define the conditions that make
it run (all of them must be met, or one is enough) and the actions it runs (calling a webhook
with a request body, or closing the event).

#### Components
| Component                               | Type     | Role on the page |
| --------------------------------------- | -------- | ---------------- |
| `app-object-trigger-create`             | Internal | Page container: header with Cancel and Create; fetches the options and creates the trigger. |
| `app-object-trigger-form`               | Internal | Form body: general data and the Conditions and Actions sections. Also used on the trigger page. |
| `app-object-trigger-condition-group`    | Internal | Condition block. Appears twice: "All" and "Any". |
| `app-object-trigger-condition`          | Internal | One condition (Category, Operator and Value). Repeats for each condition of the block. |
| `app-object-trigger-field-fk`           | Internal | Category select inside each condition. |
| `app-object-trigger-operator`           | Internal | Operator select inside each condition; options in the `ObjectTriggerConditionOperator` enum. |
| `app-object-trigger-action-group`       | Internal | Action list, with add and remove. |
| `app-object-trigger-action`             | Internal | Configures one action (type, webhook and body). Repeats for each action of the group. |
| `app-object-trigger-webhook-fk`         | Internal | Webhook select (Value field) inside each action. |
| `app-object-trigger-json-editor`        | Internal | Request body field, inside each action with a webhook. |
| `p-toast`                               | External | Page success and error messages. |

#### Layout
The page is split into two parts:

1. **Header (top, fixed on scroll):** page title and the "Cancel" and "Create" buttons
   (`app-object-trigger-create`).
2. **Content (below, scrollable):** `app-object-trigger-form`, with the general data; the
   Conditions section, with the two `app-object-trigger-condition-group` stacked ("All"
   above "Any"), each with one `app-object-trigger-condition` per condition; and the
   Actions section, with the `app-object-trigger-action-group`: the stacked
   `app-object-trigger-action` and the "Add action" button. The sections are separated by
   dividers.

#### Component flow
- **Given** the page is open, **when** the options finish loading, **then**
  `app-object-trigger-create` hands categories and webhooks to `app-object-trigger-form`, which
  hands the categories to the two `app-object-trigger-condition-group` (which pass them on to
  each `app-object-trigger-condition`, which passes them to `app-object-trigger-field-fk`) and
  the webhooks to `app-object-trigger-action-group` (which passes them on to each
  `app-object-trigger-action`, which passes them to `app-object-trigger-webhook-fk`).
- **Given** any state, **when** the user adds or removes a condition in
  `app-object-trigger-condition-group`, or fills one in in `app-object-trigger-condition`
  (the block emits `conditionsChange` and, if its validity changed, `validityChange`),
  **then** `app-object-trigger-create` re-evaluates whether the "Create" button is enabled.
- **Given** an action, **when** the user edits the body in `app-object-trigger-json-editor`,
  **then** `app-object-trigger-action` validates the body (required and valid JSON), the group
  emits `actionsChange` and, if its validity changed, `validityChange`, and
  `app-object-trigger-create` re-evaluates whether the "Create" button is enabled.
- **Given** an action, **when** the user clicks "Remove action" (trash button next to the card)
  in `app-object-trigger-action-group`, **then** the group removes the action from the list,
  without confirmation, emits `actionsChange` and, if the removed action was the only invalid
  one, `validityChange`; `app-object-trigger-create` re-evaluates the "Create" button.

### Home

#### Purpose
Page of a specific trigger, opened from the list or after creating a trigger. It lets the user
view the trigger, with the same form as the create page in read-only, and edit it.

#### Components
| Component                               | Type     | Role on the page |
| --------------------------------------- | -------- | ---------------- |
| `app-object-trigger-home`               | Internal | Page container: header with back and identification, action bar (Edit, Cancel and Save). |
| `app-object-trigger-form`               | Internal | Form body, in read-only or in edit mode (`form/app-object-trigger-form.md`). |
| `app-object-trigger-condition-group`    | Internal | "All" and "Any" blocks (`form/conditions/app-object-trigger-condition-group.md`). |
| `app-object-trigger-condition`          | Internal | One per condition of each block (`form/conditions/app-object-trigger-condition.md`). |
| `app-object-trigger-field-fk`           | Internal | Category select of each condition (`form/conditions/app-object-trigger-field-fk.md`). |
| `app-object-trigger-operator`           | Internal | Operator select of each condition (`form/conditions/app-object-trigger-operator.md`). |
| `app-object-trigger-action-group`       | Internal | Action list (`form/actions/app-object-trigger-action-group.md`). |
| `app-object-trigger-action`             | Internal | One per action (`form/actions/app-object-trigger-action.md`). |
| `app-object-trigger-webhook-fk`         | Internal | Webhook select of each action (`form/actions/app-object-trigger-webhook-fk.md`). |
| `app-object-trigger-json-editor`        | Internal | Request body of each action (`form/actions/app-object-trigger-json-editor.md`). |
| `p-toast`                               | External | Success and error messages. |

#### Layout
The page is split into three parts:

1. **Header (top, fixed on scroll):** back, object name and title
   (`app-object-trigger-home`).
2. **Action bar (below the header, on the right):** "Edit", or "Cancel" and "Save"
   (`app-object-trigger-home`).
3. **Content (below, scrollable):** `app-object-trigger-form`, with the same layout as the
   create page body (see Pages › Create › Layout, above).

#### Component flow
- **Given** the page is open, **when** the trigger and the options finish loading, **then**
  `app-object-trigger-home` fills `app-object-trigger-form` with the saved trigger, in
  read-only, and hands over the options as on the create page.
- **Given** read-only, **when** the user clicks "Edit" in `app-object-trigger-home`, **then**
  `app-object-trigger-form` switches to edit mode: fields enabled according to each one's rules
  and add and remove buttons visible.
- **Given** edit mode, **when** the user changes any field in `app-object-trigger-form`,
  `app-object-trigger-condition-group`, `app-object-trigger-condition`,
  `app-object-trigger-field-fk`, `app-object-trigger-operator`,
  `app-object-trigger-action-group`, `app-object-trigger-webhook-fk` or
  `app-object-trigger-action`, **then** `app-object-trigger-home` re-evaluates whether the
  "Save" button is enabled.
- **Given** edit mode, **when** the user clicks "Cancel" or the trigger is saved successfully,
  **then** `app-object-trigger-form` goes back to read-only, with the saved data.
- The form's internal flows (remove action, body validation) are the same as on the create
  page (see Pages › Create › Component flow), replacing "Create" with "Save".

### Visual references
— (not applicable: the team chose not to attach screenshots to this specification)
