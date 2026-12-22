import styles from "./style.module.css";
import {useState} from "react";
import WheelTireBrakeSet from "@/wheel-and-tire-size/lib/wheelTireBrakeSet";
import Card from "@/shared/card";
import SetInputs from "@/wheel-and-tire-size/set-inputs";
import SetOutputs from "@/wheel-and-tire-size/set-outputs";
import {SetContext, SetContextType} from "@/wheel-and-tire-size/set-context";
import Comparisons from "@/wheel-and-tire-size/comparisons";

type Props = {
  id: string;
  index: number;
  set: WheelTireBrakeSet;
  baselineSet?: WheelTireBrakeSet;
  setCount: number;
}

export default function Set({id, index, set, baselineSet, setCount}: Props) {
  const [version, setVersion] = useState(1);
  const recompute = () => {
    setVersion(v => v + 1);
  };

  // todo: support different measurements (metric, truck, etc)

  const carSpecContext: SetContextType = {
    set,
    recompute,
    version,
  };

  return (
    <SetContext.Provider value={carSpecContext}>
      <Card className={styles.car}>
        <SetInputs id={id} index={index}/>
        <Comparisons id={id} index={index} set={set} baselineSet={baselineSet} setCount={setCount} />
        <SetOutputs id={id} index={index}/>
      </Card>
    </SetContext.Provider>
  )
}
