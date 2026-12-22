import {useSet} from "@/wheel-and-tire-size/set-context";
import {WheelSpec} from "@/wheel-and-tire-size/lib/wheel-spec";
import React from "react";
import WheelInputs from "@/wheel-and-tire-size/wheels/inputs";
import WheelOutputs from "@/wheel-and-tire-size/wheels/outputs";
import {Props} from "@/lib/spec-props";
import {TireSpec} from "@/lib/tire-spec";
import styles from "@/speed-and-gearing/style.module.css";

export default function Wheels({id, index}: Props) {
  const setContext = useSet();

  function setWheelSpec(wheelSpec: WheelSpec) {
    setContext.set.wheelSpec = wheelSpec;
    const wheelDiameterInches = wheelSpec.wheelDiameterInches;
    setContext.set.tireSpec = TireSpec.copy(setContext.set.tireSpec, {
      wheelDiameterInches: wheelDiameterInches,
    });
  }

  return (
    <div className={styles.inputSection}>
      <h3 className={styles.inputHeading}>Wheels</h3>
      <WheelInputs id={id} index={index}
                   spec={setContext.set.wheelSpec}
                   setSpec={setWheelSpec}
                   recompute={setContext.recompute}/>
      <WheelOutputs id={id}
                    index={index}
                    spec={setContext.set.wheelSpec}/>
    </div>
  );
}
