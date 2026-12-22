import {useSet} from "@/wheel-and-tire-size/set-context";
import {BrakeSpec} from "@/wheel-and-tire-size/lib/brake-spec";
import React from "react";
import BrakeInputs from "./inputs";
import {Props} from "@/lib/spec-props";
import styles from "@/speed-and-gearing/style.module.css";

export default function Brakes({id, index}: Props) {
  const setContext = useSet();

  function setBrakeSpec(brakeSpec: BrakeSpec) {
    setContext.set.brakeSpec = brakeSpec;
  }

  return (
    <div className={styles.inputSection}>
      <h3 className={styles.inputHeading}>Brakes</h3>
      <BrakeInputs id={id} index={index}
                   spec={setContext.set.brakeSpec}
                   setSpec={setBrakeSpec}
                   recompute={setContext.recompute}/>
      {/*<BrakeOutputs id={id}*/}
      {/*              index={index}*/}
      {/*              spec={setContext.set.brakeSpec}/>*/}
    </div>
  );
}
