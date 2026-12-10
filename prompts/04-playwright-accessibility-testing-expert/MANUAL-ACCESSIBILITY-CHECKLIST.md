# Manual Accessibility Checklist

Automated axe scans do not replace these checks. Record the browser, OS, assistive technology, viewport/zoom, page state, tester, and date.

## Keyboard
- [ ] All interactive controls can be reached using Tab / Shift+Tab.
- [ ] Focus order follows the meaningful reading and interaction order.
- [ ] Focus indicator is visible and not obscured.
- [ ] No keyboard trap exists.
- [ ] Enter/Space activate controls according to their role.
- [ ] Escape closes dialogs/menus where expected.
- [ ] Dialog focus is managed on open and restored on close.
- [ ] Skip link and main-content navigation work.

## Screen reader
- [ ] Page title, landmarks, headings, and reading order are meaningful.
- [ ] Controls expose appropriate name, role, value, and state.
- [ ] Form errors are associated with fields and announced.
- [ ] Dynamic status updates (search/cart/validation) are announced.
- [ ] Images have appropriate alternatives or are correctly decorative.

## Visual / responsive
- [ ] Text resizing and browser zoom preserve content and functionality.
- [ ] Content reflows at required narrow viewport widths.
- [ ] Contrast is reviewed in default, hover, focus, disabled, and error states.
- [ ] Motion-sensitive interactions respect reduced-motion preferences where applicable.
- [ ] Focus is not hidden behind sticky headers, dialogs, or overlays.

## Transactional journeys (when applicable)
- [ ] Search suggestions and result counts are understandable.
- [ ] Cart quantity/remove controls have clear names and state.
- [ ] Shipping/pickup/delivery choices are operable and understandable.
- [ ] Checkout validation and payment errors are announced and associated.
- [ ] Confirmation and asynchronous updates are communicated.
