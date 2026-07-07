# Design reference and visual rules

## Reference image

Use this image as the general visual direction:

`reference/quote-demo-reference.png`

Do not copy it exactly. Use it to understand the layout and mood.

## Desired layout

Desktop:

- large two-column layout;
- left side is an information panel for the business owner;
- right side is the interactive quote/booking form;
- form should look like a clean white card;
- use generous spacing and strong readability.

Mobile:

- information panel goes first;
- form goes below;
- buttons and fields become full width;
- spacing remains comfortable.

## Mood

The UI should feel:

- clean;
- trustworthy;
- modern;
- practical;
- easy to understand;
- business-oriented;
- not decorative for no reason.

## Colors

Suggested palette:

- Navy background: `#071524` or `#0b1c2e`
- Slightly lighter navy card/header: `#10243a`
- Primary blue CTA: `#1769e0` or `#1d6ff2`
- Pink accent: `#f05a9d` or similar
- Page background: `#f4f7fb`
- Text dark: `#162033`
- Text muted: `#687386`
- Border: `#d9e1ec`
- White card: `#ffffff`

Pink should be an accent only. Do not make the whole UI pink.

## Typography

- Use a clean system font stack or Inter if available.
- Keep headings clear and readable.
- Avoid overly thin text.
- Avoid tiny form labels.

Suggested font stack:

```css
font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

## UI elements to include

### 1. Progress indicator

Show the user where they are in the flow.

Example:

`Step 2 of 6 — Cleaning Type`

On desktop, a small visual progress row is good. On mobile, a compact step label is enough.

### 2. Trust/clarity badges

Examples:

- Estimated price range
- Booking request only
- No payment required
- Owner confirms availability

### 3. Live estimate card

A small card can show the current estimated range as the user progresses.

Text example:

`Current estimate: $160–210`

Small disclaimer:

`Final pricing is confirmed by the business.`

### 4. Owner notification preview

On the success screen, show what the business owner receives. This is one of the most important sales elements of the demo.

## What to avoid

- Do not make a complex SaaS dashboard.
- Do not add too many animations.
- Do not use heavy glassmorphism.
- Do not make the page look like a generic AI template.
- Do not overcrowd the form.
- Do not make the left panel too long on mobile.
- Do not hide the fact that booking is only a request.
