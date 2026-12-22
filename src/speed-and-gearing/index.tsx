import {useState} from "react";
import Preferences, {
  PreferencesContext,
  PreferencesContextType
} from "@/speed-and-gearing/preferences";
import Cars from "@/speed-and-gearing/cars";
import {CarsProvider} from "./cars-context";

export type RenderMode = "graph" | "table";

export function SpeedAndGearingCalculator() {
  const [rpmInterval, setRpmInterval] = useState(100);
  const [topGearCruiseMph, setTopGearCruiseMph] = useState<number | null>(null);
  const [avoidRpm, setAvoidRpm] = useState<number | null>(null);
  const [renderMode, setRenderMode] = useState<RenderMode>("graph");

  const preferences: PreferencesContextType = {
    preferences: {
      rpmInterval,
      topGearCruiseMph,
      avoidRpm,
      renderMode
    },
    setRpmInterval,
    setTopGearCruiseMph: setTopGearCruiseMph,
    setAvoidRpm,
    setRenderMode
  };

  return (
    <PreferencesContext.Provider value={preferences}>
      <CarsProvider>
        <div>
          <Preferences/>
          <Cars />
        </div>
      </CarsProvider>
    </PreferencesContext.Provider>
  );
}
