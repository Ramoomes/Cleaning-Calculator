# Acceptance criteria

The demo is considered complete when all items below are true.

## Build and setup

- App runs with `npm install` and `npm run dev`.
- App builds successfully with `npm run build`.
- No paid APIs are required.
- No backend is required for version 1.
- The project is suitable for Cloudflare Pages deployment.

## Layout

- Desktop has a two-column layout.
- Left side explains the demo and business value.
- Right side contains the working quote/booking form.
- Mobile layout stacks correctly.
- On mobile, the information panel appears first and the form appears below.
- Inputs and buttons are comfortable on mobile.

## Form functionality

- The form has 6 steps.
- User can move forward and backward.
- Required fields are validated.
- Validation messages are friendly and not aggressive.
- Add-ons can be selected and unselected.
- Recurring frequency appears only when recurring cleaning is selected.
- The summary screen displays all selected data.
- Submit Booking Request moves to the success screen.

## Pricing

- Pricing rules are stored separately.
- Estimated price range updates based on user selections.
- Price is shown as a range, not an exact final price.
- Recurring weekly discount is applied.
- Recurring bi-weekly discount is applied.
- A clear disclaimer says final pricing is confirmed by the business.

## Success screen

- Success screen confirms the request was received.
- It clearly says the business will contact the customer to confirm availability.
- It does not imply the booking is confirmed.
- It shows a mock owner notification preview.
- Owner preview includes customer contact info, service details, home details, add-ons, preferred date/time, notes, and estimated price range.

## SEO basics

- `index.html` has a relevant title.
- `index.html` has a relevant meta description.
- The page uses semantic headings.
- Visible text includes relevant residential cleaning and local service language.

## Visual quality

- UI looks modern, clean, and trustworthy.
- Navy / dark blue is used for the information panel or header.
- White cards are used for the form.
- Blue CTA is clear.
- Pink is used only as a small accent.
- Layout is not overloaded.
- The demo can be understood in 1–2 minutes by a potential client.

## Out of scope

The demo must not include:

- real payment;
- live calendar availability;
- login/authentication;
- database;
- full admin dashboard;
- complex CRM;
- full website redesign.
