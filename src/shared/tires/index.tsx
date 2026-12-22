import {TireSpec} from "@/lib/tire-spec";
import TireInputs from "./inputs";
import TireOutputs from "./outputs";
import styles from "@/speed-and-gearing/style.module.css";

type Props = {
  id: string,
  index: number,
  tireSpec: TireSpec,
  setTireSpec: (tireSpec: TireSpec) => void,
  recompute: () => void,
  showSpeedRating?: boolean
}

export default function Tires({id, index, tireSpec, setTireSpec, recompute, showSpeedRating}: Props) {
  return (
    <div className={styles.inputSection}>
      <h3 className={styles.inputHeading}>Tires</h3>
      <TireInputs id={id} index={index} tireSpec={tireSpec} setTireSpec={setTireSpec} recompute={recompute} showSpeedRating={showSpeedRating} />
      <TireOutputs tireSpec={tireSpec}/>
    </div>
  );
}
