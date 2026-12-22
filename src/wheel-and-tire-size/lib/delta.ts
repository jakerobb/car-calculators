import WheelTireBrakeSet from "@/wheel-and-tire-size/lib/wheelTireBrakeSet";

export default class Delta {
  baseline: WheelTireBrakeSet;
  modified: WheelTireBrakeSet;

  backspacingDeltaInches: number = 0;
  offsetDeltaMillimeters: number = 0;
  offsetSameAsBaseline: boolean = false;
  tireCircumferenceSameAsBaseline: boolean = false;
  tireSizeDeltaRatio: number = 0;

  constructor(baseline: WheelTireBrakeSet, modified: WheelTireBrakeSet) {
    this.baseline = baseline;
    this.modified = modified;
    this.compute();
  }

  compute() {
    if (!this.baseline.tireSpec.tireCircumferenceMillimeters) {
      throw new Error("Baseline tire circumference is not defined");
    }
    if (!this.modified.tireSpec.tireCircumferenceMillimeters) {
      throw new Error("Modified tire circumference is not defined");
    }
    this.backspacingDeltaInches = this.modified.wheelSpec.wheelBackspacingInches - this.baseline.wheelSpec.wheelBackspacingInches;
    this.offsetDeltaMillimeters = this.modified.wheelSpec.wheelOffsetMillimeters - this.baseline.wheelSpec.wheelOffsetMillimeters;
    this.offsetSameAsBaseline = this.offsetDeltaMillimeters <= 0.1;

    const baselineOverallDiameter = this.baseline.tireSpec.tireCircumferenceMillimeters;
    const modifiedOverallDiameter = this.modified.tireSpec.tireCircumferenceMillimeters;
    this.tireSizeDeltaRatio = baselineOverallDiameter / modifiedOverallDiameter;
    this.tireCircumferenceSameAsBaseline = Math.abs(this.tireSizeDeltaRatio) < 0.0001;
  }
}
