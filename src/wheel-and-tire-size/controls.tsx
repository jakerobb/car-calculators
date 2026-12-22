import React from "react";
import styles from "./style.module.css";
import {useSets} from "@/wheel-and-tire-size/sets-context";
import WheelTireBrakeSet from "@/wheel-and-tire-size/lib/wheelTireBrakeSet";
import clsx from "clsx";
import ui from "@/shared/ui.module.css";

type ControlsProps = {
  id: string;
  index: number;
};

export default function Controls({id}: ControlsProps) {
  const {sets, setSets} = useSets();
  const handleCopy = () => {
    const original = sets.find(car => car.id === id);
    if (!original) return;

    const copied = WheelTireBrakeSet.copy(original);
    setSets([...sets, copied]);
  };

  const handleRemove = () => {
    if (sets.length > 1) {
      const updated = sets.filter(car => car.id !== id);
      setSets(updated);
    }
  };

  return (
    <div className={styles.controls}>
      <button onClick={handleCopy} className={ui.button}>
        Copy
      </button>
      {sets.length > 1 && (
        <button onClick={handleRemove} className={clsx(ui.button, ui.danger)}>
          Remove
        </button>
      )}
    </div>
  );
}
