import {createContext, useContext} from "react";
import {CarSpec} from "./lib/car-spec";
import {SpeedAndGearingOutput} from "./lib/output";
import {SpeedAndGearingPreferences} from "@/speed-and-gearing/lib/preferences";

export type CarSpecContextType = {
  carSpec: CarSpec;
  output: SpeedAndGearingOutput;
  recompute: (preferences?: SpeedAndGearingPreferences) => void;
  version: number;
};

export const CarSpecContext = createContext<CarSpecContextType | undefined>(undefined);

export function useCarSpec() {
  const context = useContext(CarSpecContext);
  if (!context) throw new Error("useCarSpec must be used within a CarSpecContext");
  return context;
}
