# app-object-trigger-card

### Purpose
Card that represents a trigger in the trigger list. Shows the trigger's status and
description and gives access to the trigger page through the "Open" button.

### Components
| Component  | Type     | Where it is used |
| ---------- | -------- | ---------------- |
| `p-chip`   | External | Status chip (Editing, Active or Inactive) |

### Elements

#### Status chip
- **Tag:** `portal.generic.label.in-edit` (Editing), `portal.generic.label.active` (Active) or
  `portal.generic.label.inactive` (Inactive)
- **Component:** `p-chip`
- **CSS:** `chips-container-yellow`, `chips-container` or `chips-container-gray` on the `p-chip`
- **Rules:** "Editing" in yellow (`chips-container-yellow`); "Active" in light blue
  (`chips-container`); "Inactive" in gray (`chips-container-gray`). The chip text always
  matches the color.
- **Data source:** `ObjectTriggerDTO.status` (enum `ObjectTriggerStatus`)

| Enum | Value    | Meaning     | Tag shown                       | Chip color                          |
| ---- | -------- | ----------- | ------------------------------- | ----------------------------------- |
| 1    | EDITING  | Editing     | `portal.generic.label.in-edit`  | Yellow (`chips-container-yellow`)   |
| 2    | ACTIVE   | Active      | `portal.generic.label.active`   | Light blue (`chips-container`)      |
| 3    | INACTIVE | Inactive    | `portal.generic.label.inactive` | Gray (`chips-container-gray`)       |


#### "Description" label
- **Tag:** `iclass.generic.label.description`
- **CSS:** `card-label`

#### Trigger description
- **CSS:** `card-input`; `overflow-hidden text-overflow-ellipsis
  white-space-nowrap` (PrimeFlex)
- **Rules:** with more than 50 characters, shows the first 50 (without trailing spaces)
  followed by "…"; up to 50 characters, shows the whole text. There is no tooltip with the full
  text.
- **Data source:** `ObjectTriggerDTO.description`

#### "Open" button
- **Tag:** — (icon only, no tooltip, by team decision); the name for screen readers is the
  trigger's own description.
- **Icon:** `pi pi-window-maximize`
- **CSS:** `flex flex-shrink-0 align-items-center justify-content-center w-2rem h-2rem
  border-round-sm text-base no-underline cursor-pointer` (PrimeFlex) and `.cartao__abrir`
- **Behavior:** on click, opens the trigger page (`/object-trigger/<trigger id>/home`;
  see `../README.md` › Home). On hover, the cursor becomes the hand (pointer).
- **Rules:** it is the only clickable spot on the card.

### Layout
The card is a single row on a 12-column grid without gutters (`reg-card`, with `grid
grid-nogutter gap-0 align-items-center px-3 py-2`, PrimeFlex; `gap-0` cancels the
`reg-card`'s `column-gap`, which would make the last column wrap to a new line), split into three
columns:

1. **Left (`col-3 flex pr-3`, 3 of 12):** only the status chip, as wide as its text,
   centered on the card's height; 1rem of space on the right.
2. **Center (`col-8 min-w-0`, 8 of 12):** "Description" label on top and the description below
   (`flex flex-column gap-1`).
3. **Right (`col-1 flex justify-content-end`, 1 of 12):** "Open" button (2rem), flush
   to the right.

The columns are vertically centered; the card has 1rem of inner margin on the
sides and 0.5rem on top and bottom. The classes in this paragraph are from PrimeFlex.

### States
| State       | When                                          | What is shown |
| ----------- | --------------------------------------------- | ------------- |
| Default     | Card shown                                    | Status chip, description and "Open" button |
| Hover/focus | Cursor over the card or keyboard focus        | The card does not change (no hover) and the cursor stays normal; only over the "Open" button does the cursor become the hand. With keyboard focus, the "Open" button gets a 2px `#3B82F655` outline |
| Editing     | Trigger with Editing status                   | Yellow chip (`chips-container-yellow`) with `portal.generic.label.in-edit` |
| Active      | Trigger with Active status                    | Light-blue chip (`chips-container`) with `portal.generic.label.active` |
| Inactive    | Trigger with Inactive status                  | Gray chip (`chips-container-gray`) with `portal.generic.label.inactive` |


### CSS
| Class                        | Definition |
| ---------------------------- | ---------- |
| :host                        | display: block; |
| .cartao__abrir               | color: #1F2937; |
| .cartao__abrir:focus-visible | outline: 2px solid #3B82F655;<br>outline-offset: 2px; |

New global class, in the project's global CSS, next to the other `chips-container-*`:

| Class                           | Definition |
| ------------------------------- | ---------- |
| .chips-container-yellow .p-chip | font-size: 12px;<br>background-color: #FEF3C7;<br>color: #92400E; |
