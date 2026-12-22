import {RenderMode} from "@/speed-and-gearing";

export type SpeedAndGearingPreferences = {
  rpmInterval: number;
  topGearCruiseMph: number | null;
  avoidRpm: number | null;
  renderMode: RenderMode;
};
