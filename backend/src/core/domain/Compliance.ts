export const TARGET_INTENSITY = 89.3368;
export const MJ_PER_TON = 41000;

export function energyMJ(consumption: number) {
  return consumption * MJ_PER_TON;
}

export function computeCB(intensity: number, consumption: number) {
  return (TARGET_INTENSITY - intensity) * energyMJ(consumption);
}
