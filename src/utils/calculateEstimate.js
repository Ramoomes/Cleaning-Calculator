import { PRICING_RULES } from "../data/pricingRules";

function roundToNearest5(value) {
  return Math.round(value / 5) * 5;
}

export function calculateEstimate(formData) {
  let subtotal = PRICING_RULES.basePrice;

  subtotal += PRICING_RULES.bedroom[formData.bedrooms] || 0;
  subtotal += PRICING_RULES.bathroom[formData.bathrooms] || 0;
  subtotal += PRICING_RULES.homeSize[formData.homeSize] || 0;
  subtotal += PRICING_RULES.serviceType[formData.cleaningType] || 0;

  formData.addOns.forEach((addOn) => {
    subtotal += PRICING_RULES.addOns[addOn] || 0;
  });

  if (formData.cleaningType === "recurring" && formData.recurringFrequency) {
    const discount = PRICING_RULES.recurringDiscounts[formData.recurringFrequency] || 0;
    subtotal *= 1 - discount;
  }

  const minEstimate = roundToNearest5(subtotal * 0.9);
  const maxEstimate = roundToNearest5(subtotal * 1.2);

  return {
    subtotal: roundToNearest5(subtotal),
    minEstimate,
    maxEstimate,
    label: `$${minEstimate}–${maxEstimate}`
  };
}
