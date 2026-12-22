import {inchesToMillimeters, millimetersToInches} from "@/lib/conversions";

export type WheelSpecType = 'metric' | 'inch';

export class WheelSpec {
  specType: WheelSpecType;
  wheelDiameterInches: number = 0;
  wheelWidthInches: number = 0;
  wheelBackspacingInches: number = 0;
  wheelDiameterMillimeters: number = 0;
  wheelWidthMillimeters: number = 0;
  wheelOffsetMillimeters: number = 0;

  recompute() {
    switch (this.specType) {
      case 'metric':
        this.wheelDiameterInches = millimetersToInches(this.wheelDiameterMillimeters)
        this.wheelWidthInches = millimetersToInches(this.wheelDiameterMillimeters)
        this.calculateBackspacingFromOffset();
        break;
      case 'inch':
        this.wheelDiameterMillimeters = inchesToMillimeters(this.wheelDiameterInches)
        this.wheelWidthMillimeters = inchesToMillimeters(this.wheelWidthInches)
        this.calculateOffsetFromBackspacing();
        break;
      default:
        throw "Unrecognized wheel spec type " + this.specType;
    }
  };

  calculateBackspacingFromOffset() {
    const centerlineMillimeters = this.wheelWidthMillimeters / 2;
    const backspacingMillimeters = centerlineMillimeters + this.wheelOffsetMillimeters;
    this.wheelBackspacingInches = millimetersToInches(backspacingMillimeters);
  }

  calculateOffsetFromBackspacing() {
    const backspacingMM = inchesToMillimeters(this.wheelBackspacingInches);
    const centerlineMM = this.wheelWidthMillimeters / 2;
    this.wheelOffsetMillimeters = backspacingMM - centerlineMM;
  }

  constructor(specType: WheelSpecType,
              diameter: number,
              width: number,
              backspacingOrOffset: number) {
    this.specType = specType;
    switch (specType) {
      case 'metric':
        this.wheelWidthMillimeters = width;
        this.wheelDiameterMillimeters = diameter;
        this.wheelOffsetMillimeters = backspacingOrOffset;
        this.recompute();
        break;
      case 'inch':
        this.wheelWidthInches = width;
        this.wheelDiameterInches = diameter;
        this.wheelBackspacingInches = backspacingOrOffset;
        this.recompute();
        break;
      default:
        throw "Unrecognized wheel spec type " + specType;
    }
  }

  static fromMetricMeasurements(wheelWidthMillimeters: number, wheelDiameterMillimeters: number, wheelOffsetMillimeters: number): WheelSpec {
    return new WheelSpec('metric', wheelDiameterMillimeters, wheelWidthMillimeters, wheelOffsetMillimeters);
  }

  static fromInchMeasurements(wheelWidthInches: number, wheelDiameterInches: number, wheelBackspacingInches: number): WheelSpec {
    return new WheelSpec('inch', wheelDiameterInches, wheelWidthInches, wheelBackspacingInches);
  }

  static copy(from: WheelSpec, updates?: Partial<WheelSpec>) {
    const copy = new WheelSpec(from.specType, from.getWheelDiameter(), from.getWheelWidth(), from.getBackspacingOrOffset());
    if (updates) {
      Object.assign(copy, updates);
      if (updates.wheelOffsetMillimeters !== undefined && updates.wheelBackspacingInches === undefined) {
        copy.calculateBackspacingFromOffset();
      }
      if (updates.wheelBackspacingInches !== undefined && updates.wheelOffsetMillimeters === undefined) {
        copy.calculateOffsetFromBackspacing();
      }
      if (updates.wheelDiameterInches !== undefined && updates.wheelDiameterMillimeters === undefined) {
        copy.wheelDiameterMillimeters = inchesToMillimeters(updates.wheelDiameterInches);
      }
      if (updates.wheelDiameterMillimeters !== undefined && updates.wheelDiameterInches === undefined) {
        copy.wheelDiameterInches = millimetersToInches(updates.wheelDiameterMillimeters);
      }
    }
    copy.recompute();
    return copy;
  }

  equals(other: WheelSpec): boolean {
    return (
      this.specType === other.specType &&
      this.wheelDiameterInches === other.wheelDiameterInches &&
      this.wheelWidthInches === other.wheelWidthInches &&
      this.wheelBackspacingInches === other.wheelBackspacingInches &&
      this.wheelDiameterMillimeters === other.wheelDiameterMillimeters &&
      this.wheelWidthMillimeters === other.wheelWidthMillimeters &&
      this.wheelOffsetMillimeters === other.wheelOffsetMillimeters
    );
  }

  static default(): WheelSpec {
    return new WheelSpec('inch', 17, 9, 6.95);
  }

  private getWheelWidth() {
    return this.specType == 'metric' ? this.wheelWidthMillimeters : this.wheelWidthInches;
  }

  private getWheelDiameter() {
    return this.specType == 'metric' ? this.wheelDiameterMillimeters : this.wheelDiameterInches;
  }

  private getBackspacingOrOffset() {
    return this.specType == 'metric' ? this.wheelOffsetMillimeters : this.wheelBackspacingInches;
  }
}
