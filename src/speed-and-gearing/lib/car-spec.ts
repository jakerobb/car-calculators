import {TireSpec} from "@/lib/tire-spec";
import {GearSpec} from "@/speed-and-gearing/lib/gear-spec";
import {SpeedAndGearingPreferences} from "@/speed-and-gearing/lib/preferences";
import {MphEntry, MphRow, SpeedAndGearingOutput} from "@/speed-and-gearing/lib/output";
import {arraysEqual} from "@/lib/arrays";
import {v4 as uuidv4} from "uuid";

export class CarSpec {
  static presets: Record<string, CarSpec> = {
    "LS1 T56 Camaro Z28 / Trans Am": new CarSpec(TireSpec.fromPassengerCarStandard(245, 50, 16, "W"), [2.66, 1.78, 1.30, 1.0, 0.74, 0.50], [3.42], 700, 6200),
    "LS1 T56 Camaro SS / Trans Am WS6": new CarSpec(TireSpec.fromPassengerCarStandard(275, 40, 17, "Y"), [2.66, 1.78, 1.30, 1.0, 0.74, 0.50], [3.42], 700, 6200),
    "LS1 GTO M6": new CarSpec(TireSpec.fromPassengerCarStandard(225, 50, 17, "Y"), [2.97, 2.07, 1.43, 1.0, 0.87, 0.57], [3.46], 700, 6200),
    "C5 Z06": new CarSpec(TireSpec.fromPassengerCarStandard(295, 35, 18, "Y"), [2.97, 2.07, 1.43, 1.0, 0.84, 0.56], [3.42], 700, 6500),
    "997 911 Carrera": new CarSpec(TireSpec.fromPassengerCarStandard(265, 40, 18, "Y"), [3.91, 2.32, 1.64, 1.28, 1.08, 0.88], [3.44], 700, 7300),
    "2016 Camaro SS M6": new CarSpec(TireSpec.fromPassengerCarStandard(275, 35, 20, "Y"), [2.66, 1.78, 1.30, 1.0, 0.74, 0.50], [3.73], 700, 6600),
    "2016 Camaro SS A8": new CarSpec(TireSpec.fromPassengerCarStandard(275, 35, 20, "Y"), [4.56, 2.97, 2.08, 1.69, 1.27, 1.0, 0.85, 0.65], [2.77], 700, 6600),
    "2017 ZL1 Auto": new CarSpec(TireSpec.fromPassengerCarStandard(305, 30, 20, "(Y)"), [4.70, 2.99, 2.15, 1.8, 1.52, 1.28, 1.0, 0.85, 0.69, 0.64], [2.85], 700, 6600),
    "2018 ZL1 1LE": new CarSpec(TireSpec.fromPassengerCarStandard(325, 30, 19, "(Y)"), [2.66, 1.78, 1.30, 1.0, 0.74, 0.68], [3.73], 700, 6600),
    "AP1 S2000": new CarSpec(TireSpec.fromPassengerCarStandard(225, 50, 16, "W"), [3.133, 2.045, 1.481, 1.161, 0.971, 0.811], [4.1, 1.16], 800, 9000),
    "AP2 S2000": new CarSpec(TireSpec.fromPassengerCarStandard(245, 40, 17, "W"), [3.133, 2.045, 1.481, 1.161, 0.942, 0.763], [4.1, 1.208], 800, 8200),
    "AP2 S2000 CR": new CarSpec(TireSpec.fromPassengerCarStandard(255, 40, 17, "W"), [3.133, 2.045, 1.481, 1.161, 0.942, 0.763], [4.1, 1.208], 800, 8200),
    "Neon SRT4": new CarSpec(TireSpec.fromPassengerCarStandard(205, 50, 17, "(Y)"), [3.65, 2.05, 1.37, 0.97, 0.76], [3.53], 700, 6500),
    "S550 Mustang MT82": new CarSpec(TireSpec.fromPassengerCarStandard(305, 30, 19, "Y"), [3.657, 2.430, 1.686, 1.315, 1, 0.651], [3.55], 700, 8000),
    "Gordon Murray Automotive T.50": new CarSpec(TireSpec.fromPassengerCarStandard(295, 30, 20, "(Y)"), [2.833, 2.095, 1.577, 1.226, 0.971, 0.744], [3.176, 1.688], 700, 12400),
    "Gordon Murray Automotive T.50 with optional sixth gear": new CarSpec(TireSpec.fromPassengerCarStandard(295, 30, 20, "(Y)"), [2.833, 2.095, 1.577, 1.226, 0.971, 0.595], [3.176, 1.688], 700, 12400)
  };

  id: string = uuidv4();
  tireSpec: TireSpec;
  gearRatios: number[];
  gears?: GearSpec[];
  finalDriveRatios: number[];
  combinedFinalDriveRatio?: number;
  minimumRpm: number;
  maximumRpm: number;

  private computeGears() {
    this.gears = [];
    let gearSpec: GearSpec | undefined = undefined;
    for (let gearIndex = 0; gearIndex < this.gearRatios.length; gearIndex++) {
      const gearRatio: number = this.gearRatios[gearIndex];
      gearSpec = new GearSpec(gearSpec, gearRatio, this);
      // gearSpec.print();
      this.gears.push(gearSpec);
    }
  }

  constructor(tireSpec: TireSpec, gearRatios: number[], finalDriveRatios: number[], minimumRpm: number, maximumRpm: number) {
    this.tireSpec = tireSpec;
    this.gearRatios = gearRatios;
    this.finalDriveRatios = finalDriveRatios;
    this.minimumRpm = minimumRpm;
    this.maximumRpm = maximumRpm;
  }

  static copy(from: CarSpec) {
    return new CarSpec(TireSpec.copy(from.tireSpec), [...from.gearRatios], [...from.finalDriveRatios], from.minimumRpm, from.maximumRpm);
  }

  applyPreset(presetName: string) {
    const preset = CarSpec.presets[presetName];
    if (preset) {
      this.tireSpec = TireSpec.copy(preset.tireSpec);
      this.gearRatios = [...preset.gearRatios];
      this.finalDriveRatios = [...preset.finalDriveRatios];
      this.minimumRpm = preset.minimumRpm;
      this.maximumRpm = preset.maximumRpm;
    } else {
      console.log("Unknown preset: " + presetName);
    }
  }

  topSpeed() {
    const topGear = this.topGear();
    if (topGear === undefined) {
      return 0;
    }
    if (this.tireSpec.speedRating?.plus) {
      return topGear.getMphForRpm(this.maximumRpm);
    } else {
      return Math.min(topGear.getMphForRpm(this.maximumRpm), this.tireSpec.speedRating?.maxMph || Infinity);
    }
  }

  topGear(): GearSpec | undefined {
    if (this.gears === undefined || this.gears.length === 0) {
      return undefined;
    }
    return this.gears[this.gears.length - 1];
  }

  roundRpmToLandOnATableRow(rpm: number, preferences: SpeedAndGearingPreferences) {
    return Math.round((rpm) / preferences.rpmInterval) * preferences.rpmInterval; // round to nearest value we'll actually calculate for
  }


  computeMphTable(preferences: SpeedAndGearingPreferences): MphRow[] {
    const table: MphRow[] = [];
    let avoidRpm = -1;
    if (preferences.avoidRpm) {
      avoidRpm = this.roundRpmToLandOnATableRow(preferences.avoidRpm, preferences)
    }
    const roundedMinimumRpm = this.roundRpmToLandOnATableRow(this.minimumRpm, preferences);
    let startingRpm = roundedMinimumRpm;
    if (roundedMinimumRpm !== this.minimumRpm) {
      this.addRowForRpm(this.minimumRpm, this.gears!, avoidRpm, table);
      if (startingRpm <= this.minimumRpm) {
        startingRpm += preferences.rpmInterval;
      }
    }
    for (let rpm = startingRpm; rpm <= this.maximumRpm; rpm += preferences.rpmInterval) {
      this.addRowForRpm(rpm, this.gears!, avoidRpm, table);
    }
    if (table[table.length - 1].rpm < this.maximumRpm) {
      const roundedMaxRpm = this.roundRpmToLandOnATableRow(this.maximumRpm, preferences);
      if (avoidRpm === roundedMaxRpm) {
        avoidRpm = this.maximumRpm;
      }
      this.addRowForRpm(this.maximumRpm, this.gears!, avoidRpm, table);
    }
    return table;
  }

  addRowForRpm(rpm: number, gears: GearSpec[], avoidRpm: number, table: MphRow[]) {
    const mphByGear: MphEntry[] = [];
    for (let gearIndex = 0; gearIndex < gears.length; gearIndex++) {
      const gear: GearSpec = gears[gearIndex];
      const mph = gear.getMphForRpm(rpm);
      mphByGear.push({gear, mph, overSpeed: this.tireSpec.speedRating?.isOverSpeed(mph) || "false"});
    }
    const mphRow: MphRow = {rpm, mphByGear, avoid: avoidRpm === rpm};
    // mphRow.print();
    table.push(mphRow);
  }

  compute(preferences: SpeedAndGearingPreferences): SpeedAndGearingOutput {
    this.combinedFinalDriveRatio = this.finalDriveRatios.reduce((a, b) => a * b);
    this.tireSpec.recompute();
    this.computeGears();

    let topGearCruiseRpm: number | undefined = undefined;
    let roundedTopGearCruiseRpm: number | undefined = undefined;
    if (preferences.topGearCruiseMph) {
      topGearCruiseRpm = this.topGear()!.computeTopGearCruiseRpm(preferences.topGearCruiseMph);
      roundedTopGearCruiseRpm = this.roundRpmToLandOnATableRow(topGearCruiseRpm, preferences);
    }
    const mphTable = this.computeMphTable(preferences);
    return {
      carSpec: this,
      topGearCruiseRpm: topGearCruiseRpm,
      roundedTopGearCruiseRpm: roundedTopGearCruiseRpm,
      mphTable: mphTable
    };
  }

  equals(other: CarSpec): boolean {
    return (
      this.minimumRpm === other.minimumRpm &&
      this.maximumRpm === other.maximumRpm &&
      arraysEqual(this.gearRatios, other.gearRatios) &&
      arraysEqual(this.finalDriveRatios, other.finalDriveRatios) &&
      this.tireSpec.equals(other.tireSpec)
    );
  }
}
