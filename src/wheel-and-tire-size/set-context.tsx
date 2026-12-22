import {createContext, useContext} from "react";
import WheelTireBrakeSet from "./lib/wheelTireBrakeSet";

export type SetContextType = {
  set: WheelTireBrakeSet;
  recompute: () => void;
  version: number;
};

export const SetContext = createContext<SetContextType | undefined>(undefined);

export function useSet() {
  const context = useContext(SetContext);
  if (!context) throw new Error("useWheelTireBrake must be used within a WheelTireBrakeProvider");
  return context;
}
