import React from "react";
import styles from "./style.module.css";
import Set from "./set";
import WheelTireBrakeSet from "@/wheel-and-tire-size/lib/wheelTireBrakeSet";
import {useSets} from "@/wheel-and-tire-size/sets-context";
import ui from "@/shared/ui.module.css";

export default function Sets() {
  const {sets, setSets} = useSets();

  function handleAddAnother() {
    const updated = [...sets];
    updated.push(new WheelTireBrakeSet())
    setSets(updated);
  }

  let baselineSet: WheelTireBrakeSet | undefined = undefined;
  if (sets.length > 0) {
    baselineSet = sets[0];
  }

  return (
    <div className={styles.cars}>
      {sets.map((set, index) => (
        <Set key={set.id} id={set.id} index={index} set={set} baselineSet={baselineSet} setCount={sets.length}/>
      ))}
      <button onClick={handleAddAnother} className={ui.button}>
        Add another
      </button>
    </div>
  );
}
