import React, {createContext, useContext, useState, useEffect, ReactNode} from "react";
import {CarSpec} from "@/speed-and-gearing/lib/car-spec";
import {usePreferences} from "@/speed-and-gearing/preferences";

type CarsContextType = {
  cars: CarSpec[];
  setCars: React.Dispatch<React.SetStateAction<CarSpec[]>>;
  recomputeAll: () => void;
};

export const CarsContext = createContext<CarsContextType | undefined>(undefined);

export function useCars() {
  const context = useContext(CarsContext);
  if (!context) {
    throw new Error("useCars must be used within a CarsProvider");
  }
  return context;
}

export function CarsProvider({children}: { children: ReactNode }) {
  const {preferences} = usePreferences();
  const [cars, setCars] = useState<CarSpec[]>([
    CarSpec.copy(CarSpec.presets["LS1 T56 Camaro SS / Trans Am WS6"])
  ]);

  const recomputeAll = () => {
    setCars(prev =>
      prev.map(car => {
        car.compute(preferences);
        return car;
      })
    );
  };

  useEffect(() => {
    recomputeAll();
  }, [preferences]);

  return (
    <CarsContext.Provider value={{cars, setCars, recomputeAll}}>
      {children}
    </CarsContext.Provider>
  );
}
