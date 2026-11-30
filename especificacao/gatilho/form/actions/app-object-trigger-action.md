# app-object-trigger-action

### Purpose
Card for one of the trigger's actions, that is, what happens when the conditions are met.
There are two action types: "Call webhook", where the user picks a registered webhook, checks
its URL, description and method and adjusts the request body; and "Close event", which has no
field other than Type. It is used by `app-object-trigger-action-group`, once per action. The
button that removes the action is not part of this component: it lives in the group, next to
the card.

### Components
| Component | Type | Where it is used |
| :---- | :---- | :---- |
| `app-object-trigger-webhook-fk` | Internal | Value field, the webhook choice (`app-object-trigger-webhook-fk.md`) |
| `app-object-trigger-json-editor` | Internal | Request body, when a webhook is selected (`app-object-trigger-json-editor.md`) |
| `p-dropdown` | External | Type field (options in the enum `ObjectTriggerActionType.md`) |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `action` | ObjectTriggerActionDTO | Action to show and edit |
| `webhooks` | WebhookDTO\[\] | Registered webhooks, for the Value field options and the details of the selected webhook |
| `enabled` | Boolean (default=true) | Controls whether the action can be edited |

### Outputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `actionChange` | Event\<ObjectTriggerActionDTO\> | Fired on every change, with the whole action |
| `validityChange` | Event\<Boolean\> | Fired when the action goes from valid to invalid, or the other way around |

### Elements

#### "Type" label
- **Tag:** `portal.generic.label.type`
- **CSS:** `equipment-event-label`; associated with the Type field.

#### Type field
- **Component:** `p-dropdown`
- **CSS:** — (default PrimeNG look)
- **Behavior:** when the type changes, the webhook and the request body are cleared. In
  "Close event", the Value field, the details block and the body disappear; when switching
  back to "Call webhook", the Value field reappears empty.
- **Rules:** the options, their order, their tags and which ones appear on screen are in the
  enum `ObjectTriggerActionType` (`ObjectTriggerActionType.md`): "Call webhook" and "Close
  event", in that order. A new action starts as "Call webhook"; the selected text and the
  list text use the same tag.
- **Data source:** `ObjectTriggerActionDTO.type` (enum `ObjectTriggerActionType`)

#### Value
- **Component:** `app-object-trigger-webhook-fk` (`app-object-trigger-webhook-fk.md`), which receives
  the webhooks (`webhooks`), the id of the action's webhook (`selectedWebhookId`) and `enabled`.
- **Label:** `portal.generic.label.value`
- **CSS:** `equipment-event-label` on the label; the label is not associated with the select,
  as in the condition's Category.
- **Behavior:**
  - when the user picks a webhook (`webhookSelected` output), the details block appears and
    the request body is replaced with that webhook's template body, without warning, even if
    the user has already edited the body;
  - when the user clears the webhook (`cleared` output), the action goes back to the No
    webhook state: the details block disappears and the body is erased.
- **Rules:** only shown for the "Call webhook" type. Optional: with no webhook selected, the
  action does not block the "Create" button and is not saved (see
  `../../create/app-object-trigger-create.md` › "Create" button and
  `../../home/app-object-trigger-home.md` › "Save" button). A "Close event" action has no
  webhook and is always saved.
- **Data source:** `ObjectTriggerActionDTO.referredObjectId` (webhook id); in a saved action,
  the full webhook comes in `ObjectTriggerActionDTO.webhook`.

#### Webhook details block
- **CSS:** `flex flex-column gap-3 mt-3 pt-3 border-top-1 surface-border` (PrimeFlex); separated
  from the fields above by a line in the theme border color.
- **Rules:** only shown for the "Call webhook" type, when a webhook is selected; contains, in
  this order, URL, Description, Method and Request body.

#### "URL" label
- **Tag:** `portal.generic.label.url`
- **CSS:** `card-label`

#### Webhook URL
- **CSS:** `max-w-full overflow-hidden text-overflow-ellipsis white-space-nowrap` (PrimeFlex)
  and `.acao__url`; monospaced font; truncated with an ellipsis on one line.
- **Data source:** `WebhookDTO.path`

#### "Description" label
- **Tag:** `iclass.generic.label.description`
- **CSS:** `card-label`

#### Webhook description
- **CSS:** `card-input`; `max-w-full overflow-hidden text-overflow-ellipsis
  white-space-nowrap` (PrimeFlex); truncated with an ellipsis on one line.
- **Data source:** `WebhookDTO.notes` (the webhook name is in `description`; ⚠ P28)

#### "Method" label
- **Tag:** `portal.generic.label.method`
- **CSS:** `card-label`

#### Method badge
- **CSS:** `inline-flex align-items-center px-2 border-1 border-round-sm` (PrimeFlex),
  `.metodo` and `.metodo--<method in lowercase>`; uppercase, monospaced text.
- **Rules:** the color depends on the method: GET blue (`.metodo--get`), POST green
  (`.metodo--post`), PUT yellow (`.metodo--put`), PATCH purple (`.metodo--patch`) and DELETE
  red (`.metodo--delete`).
- **Data source:** `WebhookDTO.method` (enum `WebhookMethod`)

| Enum | Value  |
| ---- | ------ |
| 1    | GET    |
| 2    | POST   |
| 3    | PUT    |
| 4    | DELETE |
| 5    | PATCH  |

#### "Request body (JSON)" label
- **Tag:** `portal.generic.label.request-body-json`
- **CSS:** `t-label-field`; associated with the Request body field.

#### Request body
- **Component:** `app-object-trigger-json-editor`, which receives the label id (`inputId`), the
  error flag (`invalid`) and the error message id (`describedBy`).
- **Rules:** with no webhook selected, it is not shown; when a webhook is picked, it receives
  that webhook's template body (see Value › Behavior). With a webhook, it is required and must
  be valid JSON.
- **Data source:** `ObjectTriggerActionDTO.param1` (the use of `param1` per type is not
  documented in the API; the prototype stores the body here)

#### Body error message
- **Tag:** `portal.generic.label.required-field` (empty body) or
  `portal.generic.label.invalid-json` (invalid JSON)
- **CSS:** `caption restrictions-header-error m-0`
- **Rules:** only shown after the user leaves the field with an error; disappears as soon as
  the body becomes valid; describes the field for screen readers.

### Layout
The card (`div-filter`, with `flex flex-column`, PrimeFlex) takes the full width the group
gives it and is organized as a column:

1. **Selection (top, 12-column grid `grid`, PrimeFlex; 1rem between columns):** Type
   in `col-6` and Value (label and `app-object-trigger-webhook-fk`) in `col-6` (6 of 12 each);
   each one is also a `flex flex-column gap-2 min-w-0` column (PrimeFlex): label on top and
   field below. In "Close event", only Type, in `col-6`; the other half stays empty.
2. **Details (below, only in "Call webhook" with a webhook selected):** URL, Description, Method and Request
   body stacked, with 1rem between them. URL, Description and Method are pairs of
   label on top and value below, sized to their content (`flex flex-column
   align-items-start gap-1 min-w-0`, PrimeFlex). The body, its label and the error message
   form a `flex flex-column gap-2 min-w-0` column (PrimeFlex).

### States
| State          | When                                                       | What is shown                                                                                     |
| -------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| No webhook     | New action, or webhook cleared, in the "Call webhook" type | Only Type and Value, with the placeholder `portal.generic.placeholder.select-webhook`             |
| Close event    | Type "Close event"                                         | Only Type, with `iclass.generic.label.close-event`; no Value, details or body                     |
| With webhook   | A webhook is selected                                      | Type, Value and the details block with the template body                                          |
| Invalid body   | With a webhook, the body is empty or not valid JSON and the user has already left the field | Editor in the Invalid state and the body error message                  |
| Read-only      | `enabled` = false (trigger page outside edit mode)         | Type and Value disabled, with the default PrimeNG look (60% opacity); request body in the Disabled state of `app-object-trigger-json-editor` |

### Behaviors
- **Given** an action with a webhook and a body edited by the user, **when** the user picks
  another webhook, **then** URL, description and method become those of the new webhook and
  the body is replaced with its template body, without warning.
- **Given** an action with a webhook, **when** the user clears the webhook, **then** the
  action goes back to the No webhook state: details and body disappear.
- **Given** a "Call webhook" action, with or without a webhook, **when** the user changes Type
  to "Close event", **then** the webhook and body are cleared and disappear along with the
  Value field and the details; the action becomes valid.
- **Given** the action in edit mode, **when** any field changes, **then** the component emits
  `actionChange` with the whole action; if the action went from valid to invalid, or the
  other way around, it also emits `validityChange`. It is valid in the "Close event" type; in
  the "Call webhook" type, when it has no webhook, or when it has a webhook and the body is
  valid JSON.

### CSS
| Class                           | Definition |
| ------------------------------- | ---------- |
| :host                           | display: block; |
| .acao__url                      | font: 400 13px/20px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;<br>color: #1F2937; |
| .metodo                         | height: 22px;<br>font: 600 11px/1 ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;<br>letter-spacing: 0.02em; |
| .metodo--get                    | background: #EFF6FF;<br>border-color: #BFDBFE;<br>color: #1D4ED8; |
| .metodo--post                   | background: #F0FDF4;<br>border-color: #86EFAC;<br>color: #15803D; |
| .metodo--put                    | background: #FFFBEB;<br>border-color: #FCD34D;<br>color: #B45309; |
| .metodo--patch                  | background: #F5F3FF;<br>border-color: #C4B5FD;<br>color: #6D28D9; |
| .metodo--delete                 | background: #FEF2F2;<br>border-color: #FCA5A5;<br>color: #B91C1C; |
