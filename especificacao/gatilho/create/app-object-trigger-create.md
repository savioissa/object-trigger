# app-object-trigger-create

### Purpose
Trigger create page (`/object-trigger/register`). It shows the header with the "Cancel" and
"Create" actions and the empty form (`app-object-trigger-form`), fetches the form options
(categories and webhooks) and decides when the trigger can be created.

### Components
| Component                 | Type     | Where it is used |
| ------------------------- | -------- | ---------------- |
| `app-object-trigger-form` | Internal | Page body, in edit mode (`../form/app-object-trigger-form.md`) |
| `p-button`                | External | "Cancel" and "Create" buttons |
| `p-toast`                 | External | Success and error messages (the `p-toast` sits at the application root, in the top right corner, in PrimeNG's default position; it may cover the header buttons while visible) |

### Elements

#### Page title
- **Tag:** `portal.generic.label.new-trigger`
- **CSS:** `page-header__title`; h1.

#### "Cancel" button
- **Tag:** `portal.generic.button.cancel`
- **Component:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Behavior:** on click, goes back to the trigger list (`/object-trigger`; see
  `../README.md` › List), without confirmation and without saving.

#### "Create" button
- **Tag:** `portal.generic.button.create`
- **Component:** `p-button`
- **CSS:** `btn--md btn--primary`; when disabled, PrimeNG's default look for a disabled
  button.
- **Behavior:** on click, creates the trigger. While saving, the button shows the loading
  indicator and is disabled. On success, it shows the success toast with the title
  `portal.generic.label.trigger-created` and the text
  `portal.generic.label.trigger-created-successfully` and goes to the page of the created
  trigger (`/object-trigger/<created trigger id>/home`; see `../README.md` › Home). On failure,
  it shows the error toast with the title `portal.generic.label.error-creating-trigger` and the
  text `portal.generic.label.unable-create-trigger`, and the user stays on the page with the
  data filled in.
- **Rules:**
  - Enabled only when, at the same time: the options have finished loading; the description
    is filled in (only spaces does not count); there is at least one condition with a
    category, in either of the two blocks; and no enabled field is invalid (Operator and Value
    of rows with a category; Request body of actions with a webhook).
  - When disabled, it has no tooltip (team decision).
  - Actions are not required.
  - What is saved: the description and the notes without leading or trailing spaces (empty
    notes are not saved); the status; the conditions of each block that have a category, each
    with its block's type (`ObjectTriggerDTO.conditions[].type`: 1 AND in the "All" block, 2 OR
    in the "Any" block); the "Close event" actions and the "Call webhook" actions that have a
    webhook. Rows without a category and "Call webhook" actions without a webhook are
    discarded.
  - Conditions with an operator that uses no value are saved without a value; with "Between"
    or "Between or equal", with both values (start and end); with the others, only with the
    first one. Dates in the YYYY-MM-DD format; text without leading or trailing spaces.

#### Form body
- **Component:** `app-object-trigger-form`, in edit mode, starting empty: Status "Editing", the
  two condition blocks with no rows and no action. It receives the form, the categories, the
  webhooks and the loading state.

### Layout
The page takes the full screen height, with a white background, and has two parts:

1. **Header (`page-header`; fixed on scroll, 65px high):** title on the left; "Cancel" and
   "Create" buttons on the right (`page-header__actions`), with 8px between them.
2. **Body (below the header, full width):** `app-object-trigger-form`.

### States
| State                   | When                                                               | What is shown |
| ----------------------- | ------------------------------------------------------------------ | ------------- |
| Loading                 | While the categories and webhooks are fetched                      | Normal header, with "Create" disabled; body in the Loading state of `app-object-trigger-form` |
| Default                 | Options loaded, nothing filled in                                  | Empty body; "Create" disabled |
| Ready to create         | "Create" button rules met                                          | "Create" enabled |
| Saving                  | After clicking "Create", until the response                        | "Create" with the loading indicator and disabled |
| Error on save           | Creation failed                                                    | Error toast (`portal.generic.label.error-creating-trigger` / `portal.generic.label.unable-create-trigger`); data kept |
| Error loading options   | Fetching the categories or the webhooks failed                     | Error toast with the title `portal.generic.label.error-loading-data` and the text `portal.generic.label.unable-load-form-options`; the page stays open, with no options in the fields that depend on them |

### CSS
| Class  | Definition |
| ------ | ---------- |
| :host  | --cabecalho-altura: 65px;<br>display: block;<br>min-height: 100vh;<br>background: #fff; |
