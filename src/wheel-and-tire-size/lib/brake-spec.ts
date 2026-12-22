import {inchesToMillimeters, millimetersToInches} from "@/lib/conversions";

export type BrakeSpecType = 'metric' | 'inch';

export class BrakeSpec {
  specType: BrakeSpecType;
  rotorDiameterInches: number = 13;
  rotorThicknessInches: number = 1.5;
  hatDiameterInches: number = 5;
  hatDepthInches: number = 1;
  rotorDiameterMillimeters: number = 330;
  rotorThicknessMillimeters: number = 38;
  hatDiameterMillimeters: number = 127;
  hatDepthMillimeters: number = 25.4;

  recompute() {
    switch (this.specType) {
      case 'metric':
        this.rotorDiameterInches = millimetersToInches(this.rotorDiameterMillimeters);
        this.rotorThicknessInches = millimetersToInches(this.rotorDiameterMillimeters);
        this.hatDiameterInches = millimetersToInches(this.hatDiameterMillimeters);
        this.hatDepthInches = millimetersToInches(this.hatDepthMillimeters);
        break;
      case 'inch':
        this.rotorDiameterMillimeters = inchesToMillimeters(this.rotorDiameterInches);
        this.rotorThicknessMillimeters = inchesToMillimeters(this.rotorThicknessInches);
        this.hatDiameterMillimeters = inchesToMillimeters(this.hatDiameterInches);
        this.hatDepthMillimeters = inchesToMillimeters(this.hatDepthInches);
        break;
      default:
        throw "Unrecognized brake spec type " + this.specType;
    }
  };

  private constructor(specType: BrakeSpecType,
              diameter: number,
              width: number) {
    this.specType = specType;
    switch (specType) {
      case 'metric':
        this.rotorThicknessMillimeters = width;
        this.rotorDiameterMillimeters = diameter;
        this.recompute();
        break;
      case 'inch':
        this.rotorThicknessInches = width;
        this.rotorDiameterInches = diameter;
        this.recompute();
        break;
      default:
        throw "Unrecognized brake spec type " + specType;
    }
  }

  static fromMetricMeasurements(rotorThicknessMillimeters: number, rotorDiameterMillimeters: number): BrakeSpec {
    return new BrakeSpec('metric', rotorDiameterMillimeters, rotorThicknessMillimeters);
  }

  static fromInchMeasurements(rotorThicknessInches: number, rotorDiameterInches: number): BrakeSpec {
    return new BrakeSpec('inch', rotorDiameterInches, rotorThicknessInches);
  }

  static copy(from: BrakeSpec, updates?: Partial<BrakeSpec>) {
    const copy = new BrakeSpec(from.specType, from.getRotorDiameter(), from.getRotorThickness());
    if (updates) {
      Object.assign(copy, updates);
    }
    copy.recompute();
    return copy;
  }

  equals(other: BrakeSpec): boolean {
    return (
      this.specType === other.specType &&
      this.rotorDiameterInches === other.rotorDiameterInches &&
      this.rotorThicknessInches === other.rotorThicknessInches &&
      this.rotorDiameterMillimeters === other.rotorDiameterMillimeters &&
      this.hatDepthMillimeters === other.hatDepthMillimeters &&
      this.hatDepthInches === other.hatDepthInches &&
      this.hatDiameterMillimeters === other.hatDiameterMillimeters &&
      this.hatDiameterInches === other.hatDiameterInches
    );
  }

  static default(): BrakeSpec {
    return new BrakeSpec('inch', 13, 1.5);
  }

  private getRotorThickness() {
    return this.specType == 'metric' ? this.rotorThicknessMillimeters : this.rotorThicknessInches;
  }

  private getRotorDiameter() {
    return this.specType == 'metric' ? this.rotorDiameterMillimeters : this.rotorDiameterInches;
  }
}
