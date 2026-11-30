# app-object-trigger-home

### Purpose
Container of the trigger page. It shows the saved trigger with the same form as the create
page, in read-only, and lets the user edit it: "Edit" enables the fields; in edit mode,
"Cancel" discards the changes (asking for confirmation, if there are any) and "Save" saves.

### Components
| Component                  | Type     | Where it is used |
| -------------------------- | -------- | ---------------- |
| `app-object-trigger-form`  | Internal | Page body, in read-only or in edit mode (`../form/app-object-trigger-form.md`) |
| `p-button`                 | External | "Edit", "Cancel" and "Save" buttons |
| `p-skeleton`               | External | Page title in the Loading state |
| `p-toast`                  | External | Success and error messages (the `p-toast` sits at the application root, in the top right corner) |
| `p-confirmDialog`          | External | Confirmation when leaving or cancelling edit mode with unsaved changes (the `p-confirmDialog` sits at the application root, a single one for all pages, 420px wide) |

### Elements

#### "Back" button
- **Tag:** — (icon only); the name for screen readers is `portal.generic.label.triggers`.
- **Icon:** `pi pi-chevron-left`
- **CSS:** `flex flex-shrink-0 align-items-center justify-content-center w-2rem h-2rem
  border-round-sm no-underline` (PrimeFlex) and `.pagina__voltar`; blue icon (`#2563EB`) of 1rem
  (`text-base`, PrimeFlex), with no border or background.
- **Behavior:** on click, goes back to the trigger list (`/object-trigger`; see
  `../README.md` › List). In edit mode with unsaved changes, it first asks for confirmation (see
  Behaviors › Discard confirmation).

#### Object name
- **Tag:** `portal.generic.label.trigger`
- **CSS:** `t-label-field`; `.pagina__objeto`; blue (`#2563EB`), above the title.

#### Page title
- **CSS:** `page-header__title`; `min-w-0 overflow-hidden text-overflow-ellipsis
  white-space-nowrap` (PrimeFlex); h1; truncated with an ellipsis on one line.
- **Rules:** it is the description of the **saved** trigger: it does not change during edit
  mode; it only changes after saving.
- **Data source:** `ObjectTriggerDTO.description`

#### "Edit" button
- **Tag:** `portal.generic.button.edit`
- **Component:** `p-button`
- **Icon:** `pi pi-pencil`
- **CSS:** `btn--md btn--primary`
- **Behavior:** on click, enters edit mode: the fields are enabled and the "Cancel" and "Save"
  buttons take the place of "Edit".
- **Rules:** only shown in read-only, with the trigger loaded.

#### "Cancel" button
- **Tag:** `portal.generic.button.cancel`
- **Component:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Behavior:** on click with no change compared to the saved trigger (the same comparison as
  the "Save" button), goes straight back to read-only. With some change, it first opens the
  discard confirmation (see Behaviors › Discard confirmation): "Discard" discards all changes
  and goes back to read-only with the saved data; "No, continue editing" (or closing with the X
  or Esc) keeps edit mode with the changes.
- **Rules:** only shown in edit mode; disabled while saving.

#### "Save" button
- **Tag:** `portal.generic.button.save`
- **Component:** `p-button`
- **CSS:** `btn--md btn--primary`; when disabled, PrimeNG's default look for a disabled
  button.
- **Behavior:** on click, saves the trigger. While saving, it shows the loading indicator and
  is disabled. On success, it shows the success toast with only the title
  `portal.generic.label.all-changes-saved`, updates the page title and goes back to read-only.
  On failure, it shows the error toast with the title `portal.generic.label.error-saving-trigger`
  and the text `portal.generic.label.unable-save-trigger`, and stays in edit mode with the data
  filled in.
- **Rules:**
  - Only shown in edit mode.
  - Enabled only when, at the same time: there is some change compared to the saved trigger;
    and the same rules as the "Create" button are met (see
    `../create/app-object-trigger-create.md` › "Create" button). If the user undoes the
    change, the button becomes disabled again.
  - A change is compared by what would be saved: leading or trailing spaces, rows without a
    category and "Call webhook" actions without a webhook do not count as a change.
  - What is saved follows the same rules as the "Create" button.
  - When disabled, it has no tooltip (team decision).

#### Form body
- **Component:** `app-object-trigger-form`, receiving the form filled in with the saved
  trigger, the categories, the webhooks, the loading state and, outside edit mode, read-only.
- **Rules:** outside edit mode, the fields are disabled, with PrimeNG's default look (60%
  opacity); in edit mode, they go back to normal.

#### Trigger not found message
- **Tag:** `portal.generic.results-not-found`
- **Icon:** `pi pi-search`
- **CSS:** `req-empty`
- **Rules:** only in the Not found state, in place of the body.

### Layout
The page takes the full screen height, with a white background, and has three parts:

1. **Header (`page-header`; fixed on scroll, 86px high):** "Back" button on the left and,
   next to it (1rem; `flex align-items-center gap-3 min-w-0`, PrimeFlex), the object name on
   top and the title below (`flex flex-column min-w-0`, PrimeFlex).
2. **Action bar (`page-header__actions`, with `justify-content-end pt-3 px-5`, PrimeFlex;
   below the header line, aligned to the right, not fixed):** "Edit" in read-only; "Cancel"
   and "Save", with 8px between them, in edit mode.
3. **Body (below the bar, full width):** `app-object-trigger-form`.

### States
| State                   | When                                                                | What is shown |
| ----------------------- | ------------------------------------------------------------------- | ------------- |
| Loading                 | While the trigger and the form options are fetched                  | Object name and a 320 × 24px `p-skeleton` in place of the title; no action bar; body in the Loading state of `app-object-trigger-form` |
| Viewing                 | Trigger loaded, outside edit mode                                   | "Edit" button; body in the Read-only state of `app-object-trigger-form` |
| Editing                 | The user clicked "Edit"                                             | "Cancel" and "Save" (disabled until there is a valid change); body in the Editing state of `app-object-trigger-form` |
| Saving                  | After clicking "Save", until the response                           | "Save" with the indicator and disabled; "Cancel" disabled |
| Validation error        | In edit mode, a required field was left empty or invalid            | Error on the field (Field with error state of `app-object-trigger-form`); "Save" disabled |
| Error on save           | Saving failed                                                       | Error toast (`portal.generic.label.error-saving-trigger` / `portal.generic.label.unable-save-trigger`); stays in edit mode with the data |
| Error loading options   | Fetching the categories or the webhooks failed                      | Error toast with the title `portal.generic.label.error-loading-data` and the text `portal.generic.label.unable-load-form-options`; the page opens with no options in the fields that depend on them |
| Not found               | There is no trigger with the id in the address                      | Header with only "Back" and the object name; no action bar; `pi pi-search` icon and `portal.generic.results-not-found` in place of the body |

### Behaviors
- **Discard confirmation.** **Given** the page in edit mode with some change compared to the
  saved trigger (the same comparison as the "Save" button), **when** the user clicks "Cancel"
  or leaves the page by any route inside the application ("Back" button, menu or another
  address), **then** the confirmation opens (`p-confirmDialog`), with generic texts so it can
  be reused by other pages:
  - title `iclass.generic.label.discard-changes`;
  - the message `portal.generic.label.unsaved-changes-will-be-lost`, with no icon and aligned
    with the title (global class `confirmacao-generica` on the `p-confirmDialog`, with
    `.confirmacao-generica .p-confirm-dialog-message { margin-left: 0; }`);
  - button `portal.generic.label.no-keep-editing` (`btn--md btn--secondary`), which gets the
    focus on open: closes the confirmation and the user stays in edit mode, with the changes;
  - button `portal.generic.button.discard` (`btn--md btn--danger`): discards the changes and,
    on "Cancel", goes back to read-only with the saved data; in the other cases, leaves the
    page;
  - closing with the X or the Esc key is the same as continuing to edit.
- **Given** the page in edit mode with no change, or outside edit mode, **when** the user clicks
  "Cancel" or leaves the page, **then** the action happens right away, without confirmation.
- **Given** the page in edit mode with unsaved changes, **when** the user reloads or closes the
  browser tab, **then** the browser shows its default leave warning (the text comes from the
  browser and cannot be customized).
- **Given** the page open on a trigger, **when** the address changes to another trigger,
  **then** the page loads the new trigger and goes back to read-only.

### CSS
| Class                                       | Definition |
| ------------------------------------------- | ---------- |
| :host                                       | --cabecalho-altura: 86px;<br>display: block;<br>min-height: 100vh;<br>background: #fff; |
| .pagina__voltar                             | color: #2563EB; |
| .pagina__voltar:hover                       | color: #1D4ED8; |
| .pagina__voltar:focus-visible               | outline: 2px solid #3B82F655;<br>outline-offset: 2px; |
| .pagina__objeto                             | color: #2563EB; |
