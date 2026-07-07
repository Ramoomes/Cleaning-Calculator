export const bedroomOptions = [
  { value: "studio", label: "Studio / 1 bedroom" },
  { value: "two", label: "2 bedrooms" },
  { value: "three", label: "3 bedrooms" },
  { value: "four", label: "4 bedrooms" },
  { value: "fivePlus", label: "5+ bedrooms" }
];

export const bathroomOptions = [
  { value: "one", label: "1 bathroom" },
  { value: "two", label: "2 bathrooms" },
  { value: "three", label: "3 bathrooms" },
  { value: "fourPlus", label: "4+ bathrooms" }
];

export const homeSizeOptions = [
  { value: "under1000", label: "Under 1,000 sq ft" },
  { value: "from1000to1500", label: "1,000-1,500 sq ft" },
  { value: "from1500to2000", label: "1,500-2,000 sq ft" },
  { value: "from2000to2500", label: "2,000-2,500 sq ft" },
  { value: "over2500", label: "2,500+ sq ft" }
];

export const cleaningTypeOptions = [
  {
    value: "standard",
    label: "Standard Cleaning",
    description: "Regular upkeep for a lived-in home."
  },
  {
    value: "recurring",
    label: "Recurring Cleaning",
    description: "Ongoing weekly, bi-weekly, or monthly visits."
  },
  {
    value: "deep",
    label: "Deep Cleaning",
    description: "Detailed cleaning for extra attention."
  },
  {
    value: "moveInOut",
    label: "Move-In / Move-Out Cleaning",
    description: "For empty homes before or after moving."
  },
  {
    value: "postConstruction",
    label: "Post-Construction Cleaning",
    description: "For dust after renovation or construction."
  }
];

export const recurringFrequencyOptions = [
  { value: "weekly", label: "Weekly" },
  { value: "biWeekly", label: "Bi-weekly" },
  { value: "monthly", label: "Monthly" }
];

export const addOnOptions = [
  { value: "oven", label: "Oven cleaning" },
  { value: "fridge", label: "Fridge cleaning" },
  { value: "windows", label: "Interior windows" },
  { value: "pets", label: "Pet hair / pet-related cleaning" },
  { value: "cabinets", label: "Inside cabinets" }
];

export const timeWindowOptions = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "flexible", label: "Flexible" }
];

export function labelFor(options, value) {
  return options.find((option) => option.value === value)?.label || "Not selected";
}
