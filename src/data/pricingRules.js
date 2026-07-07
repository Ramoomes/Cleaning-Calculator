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
    biWeekly: 0.1,
    monthly: 0
  }
};
