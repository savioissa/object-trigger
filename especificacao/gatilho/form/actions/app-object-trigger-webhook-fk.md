# app-object-trigger-webhook-fk

### Purpose

Webhook selection by foreign key: a select with one row per `WebhookDTO`, by name. Emits `webhookSelected` with the selected webhook, or `cleared` when the select is cleared. It is used by `app-object-trigger-action`, once per action; the "Value" label lives in the action.

### Components

| Component | Type | Where it is used |
| :---- | :---- | :---- |
| `p-dropdown` | External | Webhook select, with search |

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `webhooks` | WebhookDTO\[\] | Webhooks that fill the select |
| `selectedWebhookId` | Numeric \| undefined | Id of the selected webhook. With no value, the select shows the placeholder |
| `enabled` | Boolean (default=true) | Controls whether the selected webhook can be changed |

### Outputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `webhookSelected` | Event\<WebhookDTO\> | Fired on every webhook change, with the selected webhook |
| `cleared` | Event\<\> | Fired when the select is cleared |

### Elements

#### Select

- **Tag:** `portal.generic.placeholder.select-webhook` (placeholder)
- **Component:** `p-dropdown`, with search and `[showClear]`="true"
- **CSS:** — (default PrimeNG look)
- **Label of each item:** `WebhookDTO.description`.
- **Order:** alphabetical by name.
- **Behavior:** when opened, shows a search field at the top of the list, which filters by name; with no search result, or with no webhook at all, the list shows `portal.generic.results-not-found`.
- **Selected value:** the `WebhookDTO` itself; its `id` is the `selectedWebhookId` and the object goes in `webhookSelected`.

### Layout

Only the select, taking the full width the action gives the component (in the action, `col-6`).

### States

| State | When | What is shown |
| :---- | :---- | :---- |
| Empty | `selectedWebhookId` is undefined | Placeholder `portal.generic.placeholder.select-webhook` |
| Selected | Webhook selected | The webhook name, with the clear icon |
| Read-only | `enabled` != true | Select disabled, with the default PrimeNG look (60% opacity), without the arrow and without the clear icon |
| No webhooks | `webhooks` empty | When opened, the list shows `portal.generic.results-not-found` |

### Behaviors

- **Given** the action in edit mode, **when** the user picks a webhook, **then** the component emits `webhookSelected` and `app-object-trigger-action` shows the webhook details and replaces the body with its template body (see `app-object-trigger-action.md` › Value).
- **Given** a selected webhook, in edit mode, **when** the user clears the select (clear icon), **then** the component emits `cleared` and `app-object-trigger-action` goes back to the No webhook state (see `app-object-trigger-action.md` › Value).

### CSS

| Class | Definition |
| :---- | :---- |
| :host | display: block; |
