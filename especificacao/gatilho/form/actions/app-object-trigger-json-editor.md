# app-object-trigger-json-editor

### Purpose
JSON text editing field with a line number column on the left. On the create page, it is the
"Request body (JSON)" field of each action (see
`app-object-trigger-action.md` › Request body). It works like a regular form field: it
receives the text, returns the edited text and reports when the user leaves the field. It
has no trigger rules of its own.

### Inputs

| Name | Type | Description |
| :---- | :---- | :---- |
| `inputId` | String | Id of the text area, so the parent's label is associated with it |
| `invalid` | Boolean (default=false) | The parent signals an error: Invalid state and `aria-invalid="true"` |
| `describedBy` | String \| undefined | Id of the parent's error message, which then describes the text area |
| `rows` | Number (default=6) | Initial height, in lines |

The text is not an input: the component is a form field (`formControlName`), which
receives the text from the parent's form and returns the edited text on every keystroke.

### Outputs

— (not applicable: the edited text and leaving the field go back to the parent through the
form field itself, not through events)


### Elements

#### Line number column
- **CSS:** `flex-none overflow-hidden text-right select-none` (PrimeFlex) and
  `.json-editor__gutter`; right-aligned, no text selection; each number in a `block`
  (PrimeFlex).
- **Rules:** shows one number per line of text, from 1 to the last line, even when
  the text is empty (shows "1"); follows the vertical scroll of the text area; it is
  decorative and hidden from screen readers.

#### Text area
- **CSS:** `flex-1 min-w-0 m-0 border-none outline-none bg-transparent` (PrimeFlex) and
  `.json-editor__area`; monospaced font, no automatic line wrapping.
- **Behavior:** while typing, the text is returned to the action form on every keystroke; when
  leaving the field, the field is considered touched, which allows the error to be shown in
  `app-object-trigger-action`; when scrolling, the number column scrolls along; the user can
  increase the height by dragging the bottom-right corner (vertical only); the Tab key moves
  focus (it does not insert indentation).
- **Rules:** initial height of 6 lines, with a minimum of 150px; long lines create horizontal scroll instead of
  wrapping; spell check, autocomplete and autocapitalization
  turned off; receives the id of the parent's label to be associated with it; when the
  parent signals an error, it gets `aria-invalid` and is described by the parent's error message.

### Layout
A single row with a border and rounded corners (`.json-editor`, with `flex overflow-hidden
border-1 border-round`, PrimeFlex), split into two columns:

1. **Left (width of the largest number, minimum 28px):** line number column, with
   a light gray background and a divider line on the right.
2. **Right (takes the remaining space):** text area.

Both columns have the same height and the same vertical spacing, so that each number
stays aligned with its line.

### States
| State        | When                                               | What is shown                                                           |
| ------------ | -------------------------------------------------- | ----------------------------------------------------------------------- |
| Default      | Field without focus and without error              | Border `#CBD5E1`                                                        |
| Hover        | Cursor over the field                              | Border `#3B82F6`                                                        |
| Focus        | The user is editing                                | Border `#3B82F6` and a 2px `#3B82F655` focus ring                       |
| Invalid      | The parent signals an error (empty field or invalid JSON) | Border `#DC2626`, including on hover; `aria-invalid="true"`      |
| Disabled     | The form disables the field                        | Component at 60% opacity (`opacity-60`, PrimeFlex); text area not editable |

### Behaviors
- **Given** a text with more lines than fit in the height, **when** the user scrolls the
  text area, **then** the number column scrolls by the same amount and each number stays
  aligned with its line.

### CSS
| Class                                                | Definition |
| ---------------------------------------------------- | ---------- |
| :host                                                | display: block; |
| .json-editor                                         | --json-font: 400 13px/22px ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;<br>--json-padding-y: 10px;<br>border-color: #CBD5E1;<br>background: #fff; |
| .json-editor:hover                                   | border-color: #3B82F6; |
| .json-editor:focus-within                            | border-color: #3B82F6;<br>box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3333333333); |
| .json-editor--invalido, .json-editor--invalido:hover | border-color: #DC2626; |
| .json-editor__gutter                                 | min-width: 28px;<br>padding: var(--json-padding-y) 8px var(--json-padding-y) 10px;<br>background: #F8FAFC;<br>border-right: 1px solid #E5E7EB;<br>color: #94A3B8;<br>font: var(--json-font);<br>box-sizing: border-box; |
| .json-editor__area                                   | min-height: 150px;<br>padding: var(--json-padding-y) 14px;<br>resize: vertical;<br>color: #1E293B;<br>font: var(--json-font);<br>white-space: pre;<br>tab-size: 2;<br>box-sizing: border-box; |
