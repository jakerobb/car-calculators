import styles from "./style.module.css";
import {useCallback, useEffect, useState} from "react";
import {CarSpec} from "@/speed-and-gearing/lib/car-spec";
import Card from "@/shared/card";
import CarInputs from "@/speed-and-gearing/car-inputs";
import CarOutputs from "@/speed-and-gearing/car-outputs";
import {usePreferences} from "@/speed-and-gearing/preferences";
import {CarSpecContext} from "@/speed-and-gearing/car-spec-context";

type Props = {
  id: string;
  index: number;
  carSpec: CarSpec;
}

export default function Car({id, index, carSpec}: Props) {
  const {preferences} = usePreferences();
  const [output, setOutput] = useState(carSpec.compute(preferences));
  const [version, setVersion] = useState(1);
  const recompute = useCallback((prefs = preferences) => {
    setOutput(carSpec.compute(prefs));
    setVersion(v => v + 1);
  }, [carSpec, preferences]);

  useEffect(() => {
    recompute(preferences);
  }, [preferences, recompute]);

  if (carSpec.gears === undefined) {
    return <p>No gears defined for this car.</p>;
  }

  return (
    <CarSpecContext.Provider value={{carSpec, output, recompute, version}}>
      <Card className={styles.car}>
        <CarInputs id={id} index={index}/>
        <CarOutputs id={id} index={index} />
      </Card>
    </CarSpecContext.Provider>
  )
}
