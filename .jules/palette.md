## 2026-09-18 - Skip to Content Link Accessibility Pattern
**Learning:** In static HTML single-page apps, adding a visually hidden `.skip-link` positioned off-screen until `:focus-visible` focused targeted to `<main id="main-content" tabindex="-1">` allows keyboard and screen reader users to skip repeated header navigation links efficiently (WCAG 2.4.1).
**Action:** Always include a skip to content link targeted to `<main id="main-content" tabindex="-1">` as the first element in `<body>`.

## 2026-09-18 - Action Button Focus Visible and Hover Tooltip Polish
**Learning:** In vanilla HTML/CSS age calculator layouts with icon-and-text action buttons, providing explicit `:focus-visible` offset outlines (`outline-offset: 2px`) and descriptive `title` attributes improves keyboard navigation accessibility and tooltip context without requiring external UI libraries.
**Action:** Ensure all interactive card action buttons have explicit focus-visible ring styles and descriptive title attributes.

## 2026-10-21 - Mobile Navigation Keyboard Dismissal & Focus Visible
**Learning:** When building responsive mobile navigation drawers in vanilla JS, handling the `Escape` key to close the menu and returning focus to the toggle button (`menuButton.focus()`) ensures WCAG 2.1 compliance for keyboard navigation, while outside-click and link-click event listeners provide intuitive UI dismissal behavior.
**Action:** Always bind `Escape` key press listeners and focus return logic on expandable mobile navigation menus alongside explicit `:focus-visible` outline styles for the hamburger toggle.

## 2026-10-27 - Action Button Success State CSS Specificity & Cascade
**Learning:** When applying temporary success feedback classes (e.g. `.is-success`) to UI buttons that feature variant styles (such as `.action-btn.primary-action`), ensure the success state selector has sufficient CSS specificity or appears after variant selectors in `styles.css` so green success background/border tints properly override default primary action colors.
**Action:** Always place `.is-success` state rules after primary/secondary variant button rules or target `.primary-action.is-success` explicitly in CSS.

## 2026-11-04 - Search & Filter Accessible Empty State Recovery
**Learning:** In client-side filtered grids, providing a dedicated empty state container (`role="status"`, `aria-live="polite"`) that dynamically quotes the active query and includes a focused "Reset Filters" action button prevents disorientation for keyboard and screen reader users when zero matches are returned.
**Action:** Always include live-region empty states with an inline filter reset action button for client-side search and category filtering views.

## 2026-11-12 - Form Validation Accessible Linking & Inline Error Recovery
**Learning:** Setting aria-invalid on input fields without matching CSS selectors leaves visual users without field-level error feedback; conversely, wiping aria-describedby on error dismissals breaks screen reader association with persistent helper notes. In addition, clearing error states on the 'input' event rather than waiting for 'change' provides immediate recovery feedback while users type or select dates.
**Action:** Always style input[aria-invalid="true"] with clear border and icon tints, preserve helper note IDs in aria-describedby across error states, and listen to 'input' to dismiss error alerts immediately upon user correction.

## 2026-11-15 - High-Resolution HTML5 Canvas 2D Export with CSS Aspect Ratio Synchronization
**Learning:** When building printable or shareable greeting cards with instant live previews, maintaining a synchronized 4:5 aspect ratio between CSS (`aspect-ratio: 4 / 5`) and the off-screen HTML5 Canvas (1200×1500px) ensures that line wraps, typography proportions, and border ornaments look identical in both the on-screen preview and the exported high-resolution PNG download without external dependencies.
**Action:** Design preview cards using fixed aspect ratio containers and implement high-resolution canvas text-wrapping with matching proportional line-heights and font hierarchies.

## 2026-11-20 - Clean Print Media Stylesheet for Document & Poster Generators
**Learning:** In utility and document generator web apps offering a "Print" action button, omitting `@media print` rules forces the entire page chrome (headers, footers, form inputs, toolbars, FAQs) into the print preview and physical paper output. Applying a concise `@media print` stylesheet that hides UI chrome while applying `page-break-inside: avoid;`, `break-inside: avoid;`, and `print-color-adjust: exact;` cleanly isolates the generated document for printing and PDF export.
**Action:** Always provide dedicated `@media print` rules whenever print actions or printable cards/posters are present, suppressing UI controls and preserving exact background colors/borders.

## 2026-11-25 - Custom ARIA Radiogroup Roving Tabindex & Arrow Key Traversal
**Learning:** When custom interactive buttons represent mutually exclusive choices styled with `role="radiogroup"` and `role="radio"`, omitting roving tabindex forces keyboard users to navigate through every single option via Tab instead of jumping across the group in a single Tab stop. Implementing WAI-ARIA roving tabindex (`tabindex="0"` for the active radio and `tabindex="-1"` for inactive peers) paired with directional arrow keys (`ArrowRight`/`ArrowDown` and `ArrowLeft`/`ArrowUp` with index wrap-around) provides intuitive keyboard operation and eliminates redundant tab stops.
**Action:** In custom `role="radiogroup"` components, always manage roving tabindex alongside `aria-checked` states and bind arrow key handlers to cycle and focus radio options.

## 2026-12-02 - WAI-ARIA Tablist Roving Tabindex in Category Filters
**Learning:** When category filter buttons are marked as `role="tablist"` and `role="tab"` to switch views or filter content, failing to manage roving tabindex leaves all tabs in the standard tab sequence (`tabindex="0"`). This breaks the expected tablist navigation pattern where the whole tablist is a single tab stop (`tabindex="0"` on the active tab, `tabindex="-1"` on inactive peers) traversable via directional arrow keys with wrap-around.
**Action:** For tablist filter navigation, initialize and dynamically synchronize roving `tabindex` with `aria-selected` and wire arrow key event listeners (`ArrowRight`/`ArrowDown`/`ArrowLeft`/`ArrowUp`) to activate and focus adjacent tabs with wrap-around.

## 2026-12-09 - Accessible Checkbox Disclosure Synchronization with aria-controls & aria-expanded
**Learning:** When a form checkbox functions as a disclosure toggle controlling the visibility of an auxiliary badge or preview section, omitting `aria-controls` and dynamic `aria-expanded` attributes deprives assistive tech users of knowing which element is controlled or whether its content is currently expanded. Initializing `aria-controls="[id]"` and `aria-expanded="false"`, then synchronizing `aria-expanded` on `change` and form reset events provides clear, accessible disclosure state feedback.
**Action:** Always link toggle checkboxes to their controlled preview containers via `aria-controls` and dynamically update `aria-expanded` on state changes and resets.

## 2026-12-16 - Accessible Character Counter and Form Reset Announcer
**Learning:** In interactive customizers with character-limited text inputs, omitting the counter element ID from `aria-describedby` hides the constraint and current length from assistive technologies on focus. Pairing `aria-describedby="[helper-id] [counter-id]"` with `aria-live="polite"` and `aria-atomic="true"` on the counter communicates character limits, while dispatching status announcements to polite live regions on form resets prevents silent resets for non-sighted users.
**Action:** Always include character counter element IDs in form field `aria-describedby` alongside helper notes and announce reset actions via polite status live regions.
