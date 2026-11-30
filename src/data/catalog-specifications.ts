export const technicalKeys = [
  "voltage", "coolingCapacity", "boxVolume", "refrigerant", "dimensions", "weight",
  "evaporatorDimensions", "condenserDimensions", "evaporatorWeight", "condenserWeight", "standby",
] as const;

type TechnicalKey = typeof technicalKeys[number];
export type Technical = Partial<Record<TechnicalKey, string>>;

const standardVoltage = "12 / 24 V";
const r134a = "R134a";
const r404a = "R404a";

function climate(page: number, technical: Technical) {
  return { page, technical: { voltage: standardVoltage, refrigerant: r134a, ...technical } };
}

function refrigeration(
  page: number, voltage: string, refrigerant: string, boxVolume: string,
  evaporatorDimensions: string, condenserDimensions: string, evaporatorWeight: string, condenserWeight: string, standby?: string,
) {
  return { page, technical: { voltage, refrigerant, boxVolume, evaporatorDimensions, condenserDimensions, evaporatorWeight, condenserWeight, standby } };
}

// Page numbers refer to the PDF viewer, including the cover.
export const catalogSpecifications: Record<string, { page: number; technical: Technical } | undefined> = {
  kronos: climate(6, { coolingCapacity: "5 kW", evaporatorDimensions: "400 × 170 × 375 mm", weight: "5,9 kg" }),
  artemis: climate(7, { coolingCapacity: "9 kW", dimensions: "464 × 532 × 193 mm" }),
  apollon: climate(8, { coolingCapacity: "13 kW", dimensions: "464 × 933 × 193 mm" }),
  zeus: climate(9, { coolingCapacity: "13 kW", voltage: "12 V", dimensions: "1150 × 1040 × 205 mm", weight: "26 kg" }),
  "hrp6-isuzu-dashboard": climate(10, { dimensions: "570 × 355 × 230 mm", weight: "6,8 kg" }),
  "hrp3e-monoblok": climate(11, { dimensions: "965 × 745 × 180 mm", weight: "30 kg" }),
  "hrp13-split": climate(12, { coolingCapacity: "13 kW", evaporatorDimensions: "860 × 385 × 175 mm", condenserDimensions: "1195 × 1240 × 210 mm", weight: "32,1 kg" }),
  "hrp16-split": climate(13, { coolingCapacity: "16 kW", evaporatorDimensions: "1225 × 330 × 200 mm", condenserDimensions: "1280 × 1585 × 215 mm", weight: "44,5 kg" }),
  "hrp13-monoblok": climate(14, { coolingCapacity: "13 kW", dimensions: "1600 × 1280 × 170 mm", weight: "40 kg" }),
  "hrp16-monoblok": climate(15, { coolingCapacity: "16 kW", dimensions: "1600 × 1280 × 170 mm", weight: "40 kg" }),
  "hrp20-monoblok": climate(16, { coolingCapacity: "20 kW", dimensions: "1800 × 1250 × 250 mm", weight: "62 kg" }),
  cr220: refrigeration(20, standardVoltage, r134a, "6 / 9 / 12 m³", "810 × 495 × 180 mm", "775 × 550 × 265 mm", "9,5 kg", "18,9 kg"),
  cr220d: refrigeration(21, standardVoltage, r404a, "6 / 9 / 12 m³", "810 × 495 × 180 mm", "775 × 550 × 265 mm", "11 kg", "18,9 kg"),
  cr250: refrigeration(22, standardVoltage, r134a, "13 / 16 / 20 m³", "1080 × 520 × 165 mm", "775 × 550 × 265 mm", "13,8 kg", "18,9 kg"),
  cr250d: refrigeration(23, standardVoltage, r404a, "13 / 16 / 20 m³", "1080 × 520 × 165 mm", "775 × 550 × 265 mm", "14 kg", "18,9 kg"),
  cr280: refrigeration(24, "12 V", r404a, "18 / 20 / 22 m³", "1080 × 630 × 190 mm", "1170 × 1100 × 350 mm", "33,5 kg", "30,5 kg"),
  cr280e: refrigeration(25, "12 V", r404a, "18 / 20 / 22 m³", "1067 × 597 × 142 mm", "1746 × 1105 × 259 mm", "21,5 kg", "73 kg", "3 kW · 380 V · 50 Hz"),
  cr350: refrigeration(26, standardVoltage, r404a, "20 / 23 / 26 m³", "1090 × 715 × 235 mm", "1545 × 445 × 455 mm", "24,6 kg", "41 kg"),
  cr350e: refrigeration(26, standardVoltage, r404a, "20 / 23 / 26 m³", "1090 × 715 × 235 mm", "1545 × 445 × 455 mm", "24,6 kg", "86,5 kg", "4 kW · 380 V · 50 Hz"),
  cr550: refrigeration(27, standardVoltage, r404a, "32 / 40 / 50 m³", "1360 × 775 × 245 mm", "1545 × 445 × 455 mm", "37 kg", "45 kg"),
  cr550e: refrigeration(27, standardVoltage, r404a, "32 / 40 / 50 m³", "1360 × 775 × 245 mm", "1545 × 445 × 455 mm", "37 kg", "90 kg", "4 kW · 380 V · 50 Hz"),
};
