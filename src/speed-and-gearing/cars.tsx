import React from "react";
import styles from "./style.module.css";
import Car from "./car";
import {useCars} from "@/speed-and-gearing/cars-context";
import {CarSpec} from "@/speed-and-gearing/lib/car-spec";
import ui from "@/shared/ui.module.css";

export default function Cars() {
  const {cars, setCars} = useCars();

  function handleAddAnother() {
    const updated = [...cars];
    updated.push(CarSpec.copy(CarSpec.presets["LS1 T56 Camaro Z28 / Trans Am"]))
    setCars(updated);
  }

  return (
    <div className={styles.cars}>
      {cars.map((carSpec, index) => (
        <Car key={carSpec.id} id={carSpec.id} index={index} carSpec={carSpec}/>
      ))}
      <button onClick={handleAddAnother} className={ui.button}>
        Add another car
      </button>
    </div>
  );
}
