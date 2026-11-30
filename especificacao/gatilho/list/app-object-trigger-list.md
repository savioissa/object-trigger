# app-object-trigger-list

### Purpose
Container of the trigger list page. It arranges the header with its actions, the filter
panel, the cards and the paginator; it owns the sort panel; and it controls which result is
shown.

### Components
| Component                  | Type     | Where it is used |
| -------------------------- | -------- | ---------------- |
| `app-object-trigger-filter` | Internal | Filter panel, when open or when some filter is filled in (`app-object-trigger-filter.md`) |
| `app-object-trigger-card`   | Internal | One per trigger on the current page (`app-object-trigger-card.md`) |
| `p-button`                 | External | "New", "Filters", "Sort" and "Refresh" buttons |
| `app-icl-generic-ordering` | External | Sort panel, when open (the product's generic sort component) |
| `p-paginator`              | External | Result pagination |
| `p-skeleton`               | External | Loading state |
| `p-toast`                  | External | Error message on load (the `p-toast` lives at the application root, in the top-right corner) |

### Elements

#### Page title
- **Tag:** `portal.generic.label.triggers`
- **CSS:** `page-header__title`;

#### "New" button
- **Tag:** `portal.generic.label.new`
- **Component:** `p-button`
- **Icon:** `pi pi-plus`
- **CSS:** `btn--md btn--primary header-btn`
- **Behavior:** on click, opens the create page (`/object-trigger/register`; see
  `../README.md` › Create).

#### "Filters" button
- **Tag:** — (icon only, no tooltip and no `aria-label`, by team decision)
- **Component:** `p-button`
- **Icon:** `pi pi-filter`
- **CSS:** `btn--md btn--neutral header-btn`; 48 × 32px, with PrimeNG's default width for an
  icon-only button.
- **Behavior:** on click, opens or closes the filter panel.
- **Rules:** with the panel open, the element that wraps the button gets `filter-toggle-active` (light-blue border, `#ECF3FF` background and blue icon) and the button tells
  screen readers that it is expanded. With the panel closed, the button does not
  change, even with an active filter.

#### "Sort" button
- **Tag:** — (icon only, no tooltip and no `aria-label`, by team decision)
- **Component:** `p-button`
- **Icon:** `pi pi-sort-amount-down`
- **CSS:** `btn--md btn--neutral header-btn`; 48 × 32px, with PrimeNG's default width for an
  icon-only button.
- **Behavior:** on click, opens or closes the sort panel.
- **Rules:** with the panel open, the element that wraps the button gets `filter-toggle-active` (light-blue border, `#ECF3FF` background and blue icon) and the button tells
  screen readers that it is expanded.

#### "Refresh" button
- **Tag:** `portal.generic.button.refresh`
- **Component:** `p-button`
- **Icon:** `pi pi-refresh`
- **CSS:** `btn--md btn--primary header-btn`
- **Behavior:** on click, applies what is filled in on the filter panel and fetches the
  list again, keeping the sort. If the filter changed, it goes back to page 1; if not, it
  keeps the page (and goes back to page 1 if that page no longer exists).
- **Rules:** while loading, it shows the loading indicator and is disabled.

#### Filter panel
- **Component:** `app-object-trigger-filter`
- **Rules:** shown with the filter panel open (fields and "Selected filters") or, with the
  panel closed, when some filter is filled in (only the "Selected filters" row); above the
  sort panel.

#### Sort panel
- **Component:** `app-icl-generic-ordering` (the product's generic sort component; its look
  and internal behavior are its own, with no styling of its own on this page)
- **Behavior:** opens on clicking the "Sort" button with the panel closed and closes on
  clicking it again; choosing a field or a direction does not close the panel. Closing the
  panel keeps the chosen sort.
- **Rules:**
  - It receives only the fields that can be sorted, in this order: Status
    (`portal.generic.label.status`) and Description (`iclass.generic.label.description`).
  - By Status, ascending order follows the `ObjectTriggerStatus` enum: Editing, Active and
    Inactive; descending is the reverse. By Description, alphabetical order.
  - It sits at the top of the content, right below the filter panel when both are open;
    both can be open at the same time.
  - When the sort changes, the list goes back to page 1.

#### Card list
- **Component:** `app-object-trigger-card`, one per trigger on the current page
- **CSS:** `list-stack`; 10px between cards.
- **Rules:** triggers appear filtered and sorted according to the panels; with no
  choice, sorted by description, ascending.
- **Data source:** `ObjectTriggerDTO[]` (list endpoint not documented yet; ⚠ P1)

#### Paginator
- **Component:** `p-paginator`
- **CSS:** `reduce-paginator-size` on the element that wraps the paginator; aligned to the
  right, with 32px buttons and PrimeNG's white background.
- **Behavior:** on changing page, shows the cards of the chosen page.

#### Empty list message
- **Tag:** `portal.generic.label.empty-trigger-list`
- **Icon:** `pi pi-folder-open`
- **CSS:** `req-empty`
- **Rules:** only in the Empty state (nothing registered).

#### No results message
- **Tag:** `portal.generic.results-not-found`
- **Icon:** `pi pi-search`
- **CSS:** `req-empty`
- **Rules:** only in the No results state (with filter).

### Layout
The page is a column with a `#FAFAFA` background and the minimum height of the available
space, split into two sections:

1. **Header (`page-header`; fixed at the top on scroll):** title on the left;
   "New", "Filters", "Sort" and "Refresh" buttons on the right (`page-header__actions`), in that order, with 8px between them.
2. **Content (`page-content`; below the header, full width, 16px between
   blocks):** open panels (filter above sort, in `list-stack`, with 10px
   between them), card list and paginator.

### States
| State                      | When                                                                   | What is shown |
| -------------------------- | ---------------------------------------------------------------------- | ------------- |
| Loading                    | On opening the page and during "Refresh"                               | 7 skeleton cards (`reg-card`, with `flex align-items-center gap-3 px-3 py-3`, PrimeFlex: the same columns as the card: on the left, a 72 × 14px `p-skeleton` in place of the chip; in the center, a 64 × 12px label and a 260 × 14px value stacked with 8px between them), hidden from screen readers, in the area with `aria-busy="true"`; "Refresh" with indicator and disabled |
| With results               | Load finished and at least one trigger after the filter               | Cards of the current page and paginator |
| Empty (nothing registered) | No trigger registered                                                  | `pi pi-folder-open` icon and `portal.generic.label.empty-trigger-list`, centered |
| No results (with filter)   | There are registered triggers, but none matches the applied filter    | `pi pi-search` icon and `portal.generic.results-not-found`, centered |
| Error                      | Fetching the list failed                                               | Error toast with the title `portal.generic.label.error-loading-data` and the text `portal.generic.label.unable-load-triggers`. On the first load, the list area stays empty (neither cards nor empty message); on "Refresh", the cards already on screen stay |

### CSS
| Class                                | Definition |
| ------------------------------------ | ---------- |
| :host                                | display: block;<br>min-height: 100%;<br>background: #FAFAFA; |
