# Pricing logic

## Goal

The demo should show an estimated price range, not an exact final price.

This matters because cleaning prices can change depending on the real condition of the home, clutter, distance, special requests, and final confirmation by the business.

## Pricing rules

Create `src/data/pricingRules.js`.

Suggested structure:

```js
export const PRICING_RULES = {
  basePrice: 100,
  bedroom: {
    studio: 0,
    one: 20,
    two: 40,
    three: 60,
    four: 80,
    fivePlus: 110
  },
  bathroom: {
    one: 25,
    two: 50,
    three: 75,
    fourPlus: 110
  },
  homeSize: {
    under1000: 0,
    from1000to1500: 25,
    from1500to2000: 50,
    from2000to2500: 80,
    over2500: 120
  },
  serviceType: {
    standard: 0,
    recurring: 0,
    deep: 70,
    moveInOut: 90,
    postConstruction: 120
  },
  addOns: {
    oven: 35,
    fridge: 30,
    windows: 40,
    pets: 15,
    cabinets: 35
  },
  recurringDiscounts: {
    weekly: 0.15,
    biWeekly: 0.10,
    monthly: 0
  }
};
```

## Calculation rules

Create `src/utils/calculateEstimate.js`.

The calculation should:

1. Start with base price.
2. Add bedroom price.
3. Add bathroom price.
4. Add home size price.
5. Add service type extra.
6. Add selected add-ons.
7. Apply recurring discount if applicable.
8. Return a price range.

Suggested range:

```js
minEstimate = subtotal * 0.9;
maxEstimate = subtotal * 1.2;
```

Round both values to the nearest 5.

Return this shape:

```js
{
  subtotal,
  minEstimate,
  maxEstimate,
  label: "$160–210"
}
```

## Rounding helper

```js
function roundToNearest5(value) {
  return Math.round(value / 5) * 5;
}
```

## Example

User selected:

- 3 bedrooms
- 2 bathrooms
- 1,500–2,000 sq ft
- Deep cleaning
- Oven cleaning
- Pets

Calculation:

- Base: $100
- Bedrooms: $60
- Bathrooms: $50
- Home size: $50
- Deep cleaning: $70
- Oven: $35
- Pets: $15

Subtotal:

`$380`

Range:

- min: `$342`, rounded to `$340`
- max: `$456`, rounded to `$455`

UI should show:

`Estimated price range: $340–455`

Small disclaimer:

`This is an estimate only. Final pricing is confirmed after review.`
