import NumericInput from "@/shared/numeric-input";
import styles from "./style.module.css";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import clsx from "clsx";

type Props = {
  id: string;
  index: number;
}

export default function TransmissionRatios({index}: Props) {
  const {carSpec, recompute} = useCarSpec();
  return (
    <div className={clsx(styles.inputSection, styles.transmissionRatios)}>
      <h3 className={styles.inputHeading}>Transmission Ratios</h3>
      {carSpec.gearRatios.map((ratio, i) => (
        <div key={`gear${index}-${i}`}>
          <label htmlFor={`gear${index}-${i}`}>{i + 1}:</label>
          <NumericInput
            id={`gear${index}-${i}`}
            value={ratio}
            onChange={(v) => {
              const newRatios = [...carSpec.gearRatios];
              newRatios[i] = v;
              carSpec.gearRatios = newRatios;
              recompute();
            }}
            unitLabel=":1"
            min={0.01}
            max={10.0}
            step={0.01}
            decimalPlaces={2}
            size={7}
            className={styles.gearInput}
          />
          <button
            onClick={() => {
              if (carSpec.gearRatios.length > 1) {
                carSpec.gearRatios = carSpec.gearRatios.filter((_, idx) => idx !== i);
                recompute();
              }
            }}
            disabled={carSpec.gearRatios.length < 2}
            className={styles.iconButton}
          >❌
          </button>
        </div>
      ))}
      <div>
        <button
          onClick={() => {
            const last = carSpec.gearRatios[carSpec.gearRatios.length - 1];
            const ratio = last / 1.3;
            carSpec.gearRatios = [...carSpec.gearRatios, Math.round(ratio * 100) / 100];
            recompute();
          }}
          disabled={carSpec.gearRatios[carSpec.gearRatios.length - 1] === 0.01}
        >
          Add a gear
        </button>
      </div>
    </div>
  );
}
