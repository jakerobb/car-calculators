import React, {createContext, useContext, useState, ReactNode} from "react";
import WheelTireBrakeSet from "@/wheel-and-tire-size/lib/wheelTireBrakeSet";

type CarsContextType = {
  sets: WheelTireBrakeSet[];
  setSets: React.Dispatch<React.SetStateAction<WheelTireBrakeSet[]>>;
  recomputeAll: () => void;
};

export const SetsContext = createContext<CarsContextType | undefined>(undefined);

export function useSets() {
  const context = useContext(SetsContext);
  if (!context) {
    throw new Error("useSets must be used within a SetsProvider");
  }
  return context;
}

export function SetsProvider({children}: { children: ReactNode }) {
  const [sets, setSets] = useState<WheelTireBrakeSet[]>([
    new WheelTireBrakeSet()
  ]);

  const recomputeAll = () => {
    setSets(prev =>
      prev.map(set => {
        set.compute();
        return set;
      })
    );
  };

  return (
    <SetsContext.Provider value={{sets, setSets, recomputeAll}}>
      {children}
    </SetsContext.Provider>
  );
}
