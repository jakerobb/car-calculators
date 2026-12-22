import {CarSpec} from "@/speed-and-gearing/lib/car-spec";

export class GearSpec {
  gearNumber: number;
  gearRatio: number;
  tireRevsPerEngineRev: number;
  mphPerRpm: number;
  mphAtMaxRpm: number;
  ratioSpreadFromPreviousGear: number;
  shiftFromPreviousGearRpm: number;

  constructor(previousGear: GearSpec | undefined, gearRatio: number, carSpec: CarSpec) {
    this.gearNumber = previousGear === undefined ? 1 : previousGear.gearNumber + 1;
    this.gearRatio = gearRatio;
    this.tireRevsPerEngineRev = 1 / (gearRatio * (carSpec.combinedFinalDriveRatio || 1));
    this.mphPerRpm = this.tireRevsPerEngineRev * (carSpec.tireSpec.tireCircumferenceInches || 1) * 60 / (5280 * 12);
    this.mphAtMaxRpm = this.getMphForRpm(carSpec.maximumRpm);
    this.ratioSpreadFromPreviousGear = previousGear === undefined ? 0 : previousGear.gearRatio / gearRatio;
    this.shiftFromPreviousGearRpm = previousGear === undefined ? 0 : this.getRpmForMph(previousGear.mphAtMaxRpm);
  }

  getMphForRpm(rpm: number) {
    return this.mphPerRpm * rpm;
  }

  getRpmForMph(desiredMph: number) {
    return desiredMph / this.mphPerRpm;
  }

  computeTopGearCruiseRpm(topGearCruiseMph: number) {
    return this.getRpmForMph(topGearCruiseMph);
  }

  print() {
    console.log(this.gearNumber + ": " + this.gearRatio + ":1 -- " + this.tireRevsPerEngineRev + " tire revs per engine rev -- " + this.mphPerRpm + " per RPM");
  }
}
