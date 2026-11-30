# app-object-trigger-filter

### Purpose
Filter panel of the trigger list. Lets the user narrow the triggers shown by description
and by status. Each filled-in filter becomes a chip in "Selected filters"; filling in does
not apply the filter: it only takes effect on the list when the user clicks "Refresh" (see
`../README.md` › List › Component flow). Removing a chip or "Clean
Filters" applies right away.

### Components
| Component    | Type     | Where it is used |
| ------------ | -------- | ---------------- |
| `pInputText` | External | Description field |
| `p-dropdown` | External | Status field |
| `p-chip`     | External | One chip per filled-in filter, in "Selected filters" |
| `p-button`   | External | "Clean Filters" button |

### Elements

#### "Description" label
- **Tag:** `iclass.generic.label.description`
- **CSS:** `filter-panel__label`; associated with the Description field.

#### Description field
- **Tag:** `portal.generic.placeholder.search` (placeholder)
- **Component:** `pInputText`
- **CSS:** `filter-panel__input w-full`
- **Behavior:** on each typed character, the Description chip is created or updated;
  the filter is not applied.
- **Rules:** "contains" search, ignoring upper/lower case and accents;
  leading and trailing spaces are ignored; empty (or only spaces), no chip.
- **Filter:** `description`

#### "Status" label
- **Tag:** `portal.generic.label.status`
- **CSS:** `filter-panel__label`; associated with the Status field.

#### Status field
- **Tag:** `portal.generic.label.select` (placeholder)
- **Component:** `p-dropdown`, with the clear button
- **CSS:** `filter-panel__operator` on the `p-dropdown` and, on the list panel,
  `filter-panel__operator-panel`
- **Behavior:** on choosing an option, the Status chip is created or updated; on clearing
  (the dropdown's clear icon), the chip disappears. In neither case is the filter applied.
- **Rules:** options "Editing" (`portal.generic.label.in-edit`), "Active"
  (`portal.generic.label.active`) and "Inactive" (`portal.generic.label.inactive`), in that
  order (the `ObjectTriggerStatus` enum order); starts empty (all statuses); the selected text and the list text use the
  same tag.
- **Filter:** `status`

#### "Selected filters" label
- **Tag:** `portal.generic.label.selected-filters`
- **CSS:** `filter-label`
- **Rules:** only shown with at least one filled-in filter.

#### Filter chip
- **Component:** `p-chip`, removable, one per filled-in filter, in field order
  (Description, then Status)
- **Icon:** `pi pi-times-circle` (remove)
- **CSS:** `chips-container`
- **Behavior:** on clicking the remove icon, the matching field is emptied and the
  filter is applied right away, with what is still filled in on the other fields (see the flow in
  `../README.md` › List).
- **Rules:** the text is "<filter name>: <value>", with the name from the field's label tag
  (`iclass.generic.label.description` or `portal.generic.label.status`) and the value as
  typed (Description, without leading and trailing spaces) or from the option's tag (Status, e.g.:
  "Status: Active").

#### "Clean Filters" button
- **Tag:** `portal.generic.label.clean-filters`
- **Component:** `p-button`
- **CSS:** `customer-portal-button-negative`; `flex-shrink-0` (PrimeFlex); red text,
  no background and no border.
- **Behavior:** on click, empties all fields, removes all chips and applies right
  away (the list shows all triggers again; see `../README.md` › List › Component flow).
- **Rules:** only shown with at least one filled-in filter.

### Layout
Panel with a light-gray background (`div-filter`) and, inside it, a grid in which the fields
split the available width into equal parts. With the two current filters, each one takes
half (`grid` with `col-6` on each field, PrimeFlex): Description on the left and Status on the
right, with no empty column. Each field is a column
with 4px between the label, on top, and the field, below (`flex flex-column gap-1`, PrimeFlex).

Below the fields, 8px away (`flex flex-column gap-2`), sits the "Selected
filters" row (`flex align-items-center justify-content-between gap-3`, PrimeFlex): on the
left, the label followed by the chips, with 8px between them and wrapping if they do not fit
(`flex align-items-center flex-wrap gap-2 min-w-0`); on the right, the "Clean Filters" button.
With the panel closed and some filter filled in, the panel shows only that row, without the
fields.

### States
| State                       | When                                                     | What is shown |
| --------------------------- | -------------------------------------------------------- | ------------- |
| Closed                      | Initial state, or the user closed the panel, with no filter filled in | Panel hidden |
| Open                        | The user opened the panel, with no filter filled in       | Empty Description and Status fields; no "Selected filters" row |
| With selected filters       | Panel open and Description or Status filled in            | Filled-in fields and, below them, the "Selected filters" row with one chip per filter and the "Clean Filters" button |
| Closed, with filters        | Panel closed and Description or Status filled in          | Only the "Selected filters" row, with the chips and the "Clean Filters" button |
| Filled in, not applied      | The user filled in or changed a filter and has not clicked "Refresh" yet | The chips already show the new value; the list keeps the previous filter until "Refresh" |

### Behaviors
- **Given** a filled-in filter, **when** the user closes the panel, **then** the fields
  disappear, but the "Selected filters" row stays visible, with the chips.

### CSS
— (not applicable: only global and PrimeFlex classes)
