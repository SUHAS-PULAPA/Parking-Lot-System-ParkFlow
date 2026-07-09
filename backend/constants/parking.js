const LIMITS = {
  bike: 5,
  car: 5,
  truck: 2
};

const FARE_RULES = {
  TIER_1: { maxHours: 3, fare: 30 },
  TIER_2: { maxHours: 6, fare: 85 },
  TIER_3: { fare: 120 }
};

module.exports = {
  LIMITS,
  FARE_RULES
};
