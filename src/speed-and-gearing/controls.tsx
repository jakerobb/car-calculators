import React from "react";
import styles from "./style.module.css";
import {useCars} from "@/speed-and-gearing/cars-context";
import {CarSpec} from "@/speed-and-gearing/lib/car-spec";
import clsx from "clsx";
import ui from "@/shared/ui.module.css";

type ControlsProps = {
  id: string;
  index: number;
};

export default function Controls({id}: ControlsProps) {
  const {cars, setCars} = useCars();
  const handleCopy = () => {
    const original = cars.find(car => car.id === id);
    if (!original) return;

    const copied = CarSpec.copy(original);
    setCars([...cars, copied]);
  };

  const handleRemove = () => {
    if (cars.length > 1) {
      const updated = cars.filter(car => car.id !== id);
      setCars(updated);
    }
  };

  return (
    <div className={styles.controls}>
      <button onClick={handleCopy} className={ui.button}>
        Copy
      </button>
      {cars.length > 1 && (
        <button onClick={handleRemove} className={clsx(ui.button, ui.danger)}>
          Remove
        </button>
      )}
    </div>
  );
}
