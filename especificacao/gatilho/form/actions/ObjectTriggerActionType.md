# ObjectTriggerActionType

### Purpose

Enum of the type of a trigger action, in `ObjectTriggerActionDTO.type`. Defines the options of the Type field of `app-object-trigger-action` (`app-object-trigger-action.md`).

### Values

| Enum | Value                    | Code                       | Option on screen | Tag                                |
| :--- | :----------------------- | :------------------------- | :--------------- | :--------------------------------- |
| 1    | WEBHOOK_FIXED_SO_PAYLOAD | `webhook_fixed_so_payload` | —                | —                                  |
| 2    | CLOSE_EVENT              | `close_event`              | Close event      | `iclass.generic.label.close-event` |
| 3    | WEBHOOK_CUSTOM_PAYLOAD   | `webhook_custom_payload`   | Call webhook     | `portal.generic.label.get-webhook` |

### Rules

- The Type field offers two options, in this order: "Call webhook" (3) and "Close event" (2). Type 1 does not appear on screen.
- A new action starts with type 3 (WEBHOOK_CUSTOM_PAYLOAD).
- In type 3, `ObjectTriggerActionDTO.referredObjectId` is the id of the selected webhook and `ObjectTriggerActionDTO.param1` is the request body (JSON). With no webhook, the action is not saved.
- In type 2, `referredObjectId` and `param1` are sent empty: the action has no webhook and no body, is always valid and is always saved.
