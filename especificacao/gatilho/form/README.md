# form

Folder of the trigger form, `app-object-trigger-form`: general data (Description, Status and
Notes) and the Conditions and Actions sections. The form is used by the two pages that
edit a trigger: create (`../create/`) and home (`../home/`).

### Organization
The folder follows the structure of the form: the main component sits at the root and each
section has its own folder, with its components from the largest to the smallest.

```
form/
├── app-object-trigger-form.md              the form: general data and the two sections
├── conditions/                             Conditions section
│   ├── app-object-trigger-condition-group.md   "All" or "Any" block, with the condition list
│   ├── app-object-trigger-condition.md         one condition: Category, Operator and Value
│   ├── app-object-trigger-operator.md          Operator select of a condition
│   ├── ObjectTriggerConditionOperator.md       operator enum: options, tags and required values
│   └── app-object-trigger-field-fk.md          Category select of a condition
└── actions/                                Actions section
    ├── app-object-trigger-action-group.md      action list, with add and remove
    ├── app-object-trigger-action.md            one action: webhook, details and body
    ├── app-object-trigger-webhook-fk.md        webhook select of an action
    ├── ObjectTriggerActionType.md              action type enum: options and which ones are shown
    └── app-object-trigger-json-editor.md       request body (JSON) field of an action
```

### How the components fit together
- `app-object-trigger-form` uses two `app-object-trigger-condition-group` ("All" and
  "Any" blocks) and one `app-object-trigger-action-group`.
- Each `app-object-trigger-condition-group` uses one `app-object-trigger-condition` per
  condition, and each condition uses one `app-object-trigger-field-fk` in the Category field
  and one `app-object-trigger-operator` in the Operator field, whose options come from the
  enum `ObjectTriggerConditionOperator` (`conditions/ObjectTriggerConditionOperator.md`).
- `app-object-trigger-action-group` uses one `app-object-trigger-action` per action. Each
  action uses one `app-object-trigger-webhook-fk` in the Value field, has the Type field with
  the options of the enum `ObjectTriggerActionType` (`actions/ObjectTriggerActionType.md`)
  and, with a webhook, uses one `app-object-trigger-json-editor` for the request body.

The rules of each component are in its `.md`; the flow between the components of each page
is in `../README.md` › Pages.
