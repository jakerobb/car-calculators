import {SpeedRating, SpeedRatingSymbol} from "./speed-rating";
import { arraysEqual } from "@/lib/arrays";
import {circumferenceFromDiameter, inchesToMillimeters, millimetersToInches} from "@/lib/conversions";

export type TireSpecType = 'passengerCarStandard' | 'metricMeasurements' | 'inchMeasurements';

export class TireSpec {
  specType: TireSpecType;
  specParameters: number[];
  wheelDiameterInches: number;
  speedRating?: SpeedRating;
  sectionWidthInches?: number;
  sectionWidthMillimeters?: number;
  tireDiameterInches?: number;
  tireDiameterMillimeters?: number;
  profileHeightInches?: number;
  profileHeightMillimeters?: number;
  profileHeightPercentage?: number;
  tireCircumferenceInches?: number;
  tireCircumferenceMillimeters?: number;

  static defaults: Record<TireSpecType, Partial<TireSpec>> = {
    passengerCarStandard: {
      sectionWidthMillimeters: 275,
      profileHeightPercentage: 40,
      wheelDiameterInches: 17,
    },
    metricMeasurements: {
      sectionWidthMillimeters: 275,
      tireDiameterMillimeters: 650,
      wheelDiameterInches: 17,
    },
    inchMeasurements: {
      tireDiameterInches: 31,
      sectionWidthInches: 10.5,
      wheelDiameterInches: 15,
    },
  }

  recompute() {
    switch (this.specType) {
      case 'passengerCarStandard':
        this.specParameters = [];
        this.specParameters[0] = this.sectionWidthMillimeters || 0;
        this.specParameters[1] = this.profileHeightPercentage || 0;

        this.sectionWidthInches = millimetersToInches(this.sectionWidthMillimeters || 0);

        this.profileHeightInches = (this.sectionWidthMillimeters || 0) * ((this.profileHeightPercentage || 0) / 100) / 25.4;
        this.profileHeightMillimeters = inchesToMillimeters(this.profileHeightInches);

        this.tireDiameterInches = (2 * this.profileHeightInches) + this.wheelDiameterInches;
        this.tireDiameterMillimeters = inchesToMillimeters(this.tireDiameterInches);

        this.tireCircumferenceInches = circumferenceFromDiameter(this.tireDiameterInches);
        this.tireCircumferenceMillimeters = inchesToMillimeters(this.tireCircumferenceInches)

        break;
      case 'inchMeasurements':
        this.specParameters[0] = this.sectionWidthInches || 0;
        this.specParameters[1] = this.tireDiameterInches || 0;

        this.sectionWidthMillimeters = inchesToMillimeters(this.sectionWidthInches || 0);
        this.tireDiameterMillimeters = inchesToMillimeters(this.tireDiameterInches || 0);

        this.profileHeightInches = ((this.tireDiameterInches || 0) - this.wheelDiameterInches) / 2;
        this.profileHeightMillimeters = inchesToMillimeters(this.profileHeightInches);
        this.profileHeightPercentage = this.profileHeightInches / (this.sectionWidthInches || 1) * 100;

        this.tireCircumferenceInches = circumferenceFromDiameter(this.tireDiameterInches || 0);
        this.tireCircumferenceMillimeters = inchesToMillimeters(this.tireCircumferenceInches);

        break;
      case 'metricMeasurements':
        this.specParameters[0] = this.sectionWidthMillimeters || 0;
        this.specParameters[1] = this.tireDiameterMillimeters || 0;

        this.sectionWidthInches = millimetersToInches(this.sectionWidthMillimeters || 0);
        this.tireDiameterInches = millimetersToInches(this.tireDiameterMillimeters || 0);

        this.profileHeightInches = (this.tireDiameterInches - this.wheelDiameterInches) / 2;
        this.profileHeightMillimeters = inchesToMillimeters(this.profileHeightInches);
        this.profileHeightPercentage = this.profileHeightInches / this.sectionWidthInches * 100;

        this.tireCircumferenceInches = circumferenceFromDiameter(this.tireDiameterInches);
        this.tireCircumferenceMillimeters = inchesToMillimeters(this.tireCircumferenceInches);

        break;
      default:
        throw "Unrecognized tire spec type " + this.specType;
    }
  };

  private constructor(specType: TireSpecType, specParameters: number[], wheelDiameterInches: number, speedRatingSymbol: SpeedRatingSymbol) {
    this.specType = specType;
    this.specParameters = [...specParameters];
    this.wheelDiameterInches = wheelDiameterInches;
    this.speedRatingSymbol = speedRatingSymbol;

  }

  static fromPassengerCarStandard(sectionWidthMillimeters: number, profileHeightPercentage: number, wheelDiameterInches: number, speedRatingSymbol: SpeedRatingSymbol): TireSpec {
    const tireSpec = new TireSpec('passengerCarStandard', [sectionWidthMillimeters, profileHeightPercentage], wheelDiameterInches, speedRatingSymbol);
    tireSpec.sectionWidthMillimeters = sectionWidthMillimeters;
    tireSpec.profileHeightPercentage = profileHeightPercentage;
    tireSpec.recompute();
    return tireSpec;
  }

  static fromMetricMeasurements(sectionWidthMillimeters: number, tireDiameterMillimeters: number, wheelDiameterInches: number, speedRatingSymbol: SpeedRatingSymbol): TireSpec {
    const tireSpec = new TireSpec('metricMeasurements', [sectionWidthMillimeters, tireDiameterMillimeters], wheelDiameterInches, speedRatingSymbol);
    tireSpec.sectionWidthMillimeters = sectionWidthMillimeters;
    tireSpec.tireDiameterMillimeters = tireDiameterMillimeters;
    tireSpec.recompute();
    return tireSpec;
  }

  static fromInchMeasurements(tireDiameterInches: number, sectionWidthInches: number, wheelDiameterInches: number, speedRatingSymbol: SpeedRatingSymbol): TireSpec {
    const tireSpec = new TireSpec('inchMeasurements', [tireDiameterInches, sectionWidthInches], wheelDiameterInches, speedRatingSymbol);
    tireSpec.sectionWidthInches = sectionWidthInches;
    tireSpec.tireDiameterInches = tireDiameterInches;
    tireSpec.recompute();
    return tireSpec;
  }

  set speedRatingSymbol(symbol: SpeedRatingSymbol) {
    this.speedRating = SpeedRating.fromSymbol(symbol);
  }

  get speedRatingSymbol(): SpeedRatingSymbol | undefined {
    return this.speedRating?.symbol;
  }

  static copy(from: TireSpec, updates?: Partial<TireSpec>) {
    const copy = new TireSpec(from.specType, from.specParameters || [], from.wheelDiameterInches, from.speedRating?.symbol || 'S');
    switch (from.specType) {
      case 'passengerCarStandard':
        copy.sectionWidthMillimeters = from.specParameters[0];
        copy.profileHeightPercentage = from.specParameters[1];

        break;
      case 'inchMeasurements':
        copy.sectionWidthInches = from.specParameters[0];
        copy.tireDiameterInches = from.specParameters[1];

        break;
      case 'metricMeasurements':
        copy.sectionWidthMillimeters = from.specParameters[0];
        copy.tireDiameterMillimeters = from.specParameters[1];

        break;
      default:
        throw "Unrecognized tire spec type " + from.specType;
    }
    if (updates) {
      Object.assign(copy, updates);
    }
    copy.recompute();
    return copy;
  }

  equals(other: TireSpec): boolean {
    return (
      this.specType === other.specType &&
      this.wheelDiameterInches === other.wheelDiameterInches &&
      this.speedRatingSymbol === other.speedRatingSymbol &&
      arraysEqual(this.specParameters, other.specParameters)
    );
  }

  static default(): TireSpec {
    const defaults = TireSpec.defaults.passengerCarStandard;
    const result = new TireSpec('passengerCarStandard', [0, 0], defaults.wheelDiameterInches || 15, 'S');
    Object.assign(result, defaults);
    result.recompute();
    return result;
  }
}
