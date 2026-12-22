import styles from "@/speed-and-gearing/style.module.css";
import React from "react";
import Presets from "@/speed-and-gearing/presets";
import FinalDrive from "@/speed-and-gearing/final-drive";
import TransmissionRatios from "@/speed-and-gearing/transmission-ratios";
import Tires from "@/shared/tires/";
import CalculationRange from "@/speed-and-gearing/calculation-range";
import Controls from "@/speed-and-gearing/controls";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import {TireSpec} from "@/lib/tire-spec";

type Props = {
  id: string;
  index: number;
}

export default function CarInputs({id, index}: Props) {
  const carSpecContext = useCarSpec();

  function setTireSpec(tireSpec: TireSpec) {
    carSpecContext.carSpec.tireSpec = tireSpec
  }

  return (
    <>
      <div className={styles.inputPresets}>
        <Presets id={id} index={index} />
        <Controls id={id} index={index} />
      </div>
      <div className={styles.inputs}>
        <div className={styles.inputGroup}>
          <FinalDrive id={id} index={index} />
          <TransmissionRatios id={id} index={index} />
        </div>
        <div className={styles.inputGroup}>
          <Tires id={id} index={index} tireSpec={carSpecContext.carSpec.tireSpec} setTireSpec={setTireSpec} recompute={carSpecContext.recompute}/>
          <CalculationRange id={id} index={index} />
        </div>
      </div>
    </>
  );
}
