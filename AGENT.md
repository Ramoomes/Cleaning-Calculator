# AGENT.md — Instructions for Codex

You are building a temporary working demo app for a residential cleaning business.

## Core goal

Build a clean, modern, responsive React/Vite demo page that shows this customer journey:

**quick quote → estimated price range → booking request → contact capture → summary → success screen → mock owner notification preview**

This is **not** a full website redesign. This is a functional demo module that can later be added to an existing cleaning business website as a separate page, a homepage button, or an embedded form.

## Hard rules

- Booking must be presented as a **booking request**, not a confirmed booking.
- Pricing must be shown as an **estimated price range**, not a final exact price.
- Do not add real online payment.
- Do not add live calendar availability.
- Do not add login/authentication.
- Do not add a complex CRM.
- Do not use paid APIs.
- Do not overbuild the app.
- The first version should simulate submission on the frontend.
- Keep the code simple, readable, and easy to modify.
- Put pricing rules in a separate file or object so prices can be changed easily later.

## Tech stack

- React
- Vite
- Plain CSS
- No Tailwind unless explicitly requested later
- No backend for the first version
- Cloudflare Pages compatible

## Visual direction

Use a modern clean business style:

- navy / dark blue information panel;
- white form cards;
- blue primary CTA;
- subtle pink accent inspired by the client’s current logo;
- large readable fields;
- clear spacing;
- soft shadows;
- rounded cards;
- trustworthy and not overloaded.

Desktop layout:

- two-column layout;
- left side: demo explanation / business value;
- right side: interactive quote and booking request form.

Mobile layout:

- stack layout;
- information panel first;
- form below;
- inputs and buttons full width;
- avoid tiny text.

## Required user flow

1. Customer opens demo page.
2. Customer sees what the demo solves.
3. Step 1: Home Details.
4. Step 2: Cleaning Type.
5. Step 3: Add-ons.
6. Step 4: Contact Info.
7. Step 5: Preferred Date / Time.
8. Step 6: Estimate Summary.
9. Customer clicks “Submit Booking Request”.
10. Success screen appears.
11. Success screen shows a mock owner notification preview.

## Required form steps

### Step 1 — Home Details

Fields:

- bedrooms
- bathrooms
- home size / square footage
- ZIP code

### Step 2 — Cleaning Type

Options:

- Standard Cleaning
- Recurring Cleaning
- Deep Cleaning
- Move-In / Move-Out Cleaning
- Post-Construction Cleaning

If Recurring Cleaning is selected, show frequency:

- Weekly
- Bi-weekly
- Monthly

### Step 3 — Add-ons

Checkbox options:

- Oven cleaning
- Fridge cleaning
- Interior windows
- Pet hair / pet-related cleaning
- Inside cabinets

### Step 4 — Contact Info

Fields:

- Full Name
- Email Address
- Phone Number
- Address or ZIP Code

### Step 5 — Preferred Date / Time

Fields:

- Preferred Date
- Preferred Time Window
- Notes

Time window options:

- Morning
- Afternoon
- Evening
- Flexible

### Step 6 — Estimate Summary

Show:

- selected service;
- recurring frequency if selected;
- home details;
- selected add-ons;
- contact info;
- preferred date and time;
- notes;
- estimated price range;
- disclaimer: “This is an estimate only. Final pricing and availability are confirmed by the business.”

CTA:

- Submit Booking Request

## Required success screen

Show:

**Thank you. Your booking request has been received.**

Message:

**We will contact you shortly to confirm availability and final pricing.**

Then show a mock owner notification preview with:

- customer name;
- phone;
- email;
- service type;
- home details;
- selected add-ons;
- preferred date/time;
- estimated price range;
- notes.

Buttons:

- Start New Quote
- Back to Demo Overview

## Suggested file structure

```txt
src/
  App.jsx
  main.jsx
  data/
    pricingRules.js
  utils/
    calculateEstimate.js
  components/
    DemoInfoPanel.jsx
    QuoteForm.jsx
    ProgressSteps.jsx
    FormStepHomeDetails.jsx
    FormStepCleaningType.jsx
    FormStepAddOns.jsx
    FormStepContactInfo.jsx
    FormStepSchedule.jsx
    FormStepSummary.jsx
    SuccessScreen.jsx
    OwnerNotificationPreview.jsx
  styles/
    index.css
```

## State management

Use React `useState` only.

Keep all form data in a single object:

```js
const initialFormData = {
  bedrooms: "",
  bathrooms: "",
  homeSize: "",
  zipCode: "",
  cleaningType: "",
  recurringFrequency: "",
  addOns: [],
  name: "",
  email: "",
  phone: "",
  address: "",
  preferredDate: "",
  preferredTime: "",
  notes: ""
};
```

No external state library.

## Pricing logic

Create `src/data/pricingRules.js` and `src/utils/calculateEstimate.js`.

The calculation must return a price range, for example `$160–210`, not one exact price.

## Validation

Use simple frontend validation.

Required before moving forward:

Step 1:

- bedrooms
- bathrooms
- homeSize
- zipCode

Step 2:

- cleaningType
- recurringFrequency only if recurring is selected

Step 4:

- name
- email
- phone

Step 5:

- preferredDate
- preferredTime

Validation should be friendly and not visually aggressive.

## SEO basics

Update `index.html`:

Title:

`Residential Cleaning Quote Request Demo | Jovita’s Cleaning`

Meta description:

`Request an estimated residential cleaning price range and send a booking request for house cleaning services in Austin, TX.`

Use semantic headings:

- one clear h1;
- logical h2 sections;
- h3 for form step titles if needed.

Visible copy should include relevant phrases:

- residential cleaning;
- house cleaning;
- Austin, TX;
- quote request;
- booking request;
- deep cleaning;
- move-in / move-out cleaning;
- post-construction cleaning.

## Do not do

- Do not redesign the client’s full website.
- Do not copy the existing website exactly.
- Do not create many unrelated marketing sections.
- Do not add payment.
- Do not add real scheduling.
- Do not add authentication.
- Do not add database logic.
- Do not make the demo feel like a SaaS dashboard.
- Do not make the UI too colorful or overloaded.

## Final result expected

A simple but polished working demo that a potential cleaning business client can understand in 1–2 minutes.
