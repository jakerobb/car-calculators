import {CarSpec} from "./car-spec";
import {GearSpec} from "@/speed-and-gearing/lib/gear-spec";

export type Overspeed = "true" | "false" | "maybe"

export type MphEntry = {
  gear: GearSpec;
  mph: number;
  overSpeed: Overspeed;
};

export type MphRow = {
  rpm: number;
  mphByGear: MphEntry[];
  avoid: boolean;
};

export type SpeedAndGearingOutput = {
  carSpec: CarSpec;
  mphTable: MphRow[];
  topGearCruiseRpm?: number;
  roundedTopGearCruiseRpm?: number;
};
