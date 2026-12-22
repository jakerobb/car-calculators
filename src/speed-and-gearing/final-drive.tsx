import styles from "./style.module.css";
import NumericInput from "@/shared/numeric-input";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";

type Props = {
  id: string;
  index: number;
}

export default function FinalDrive({index}: Props) {
  const {carSpec, recompute} = useCarSpec();
  return (
    <div className={styles.inputSection}>
      <h3 className={styles.inputHeading}>Final Drive</h3>
      {carSpec.finalDriveRatios.map((ratio, i) => (
        <div key={`finalDrive${index}-${i}`}>
          {i > 0 && <label htmlFor={`finalDrive${index}-${i}`}>{i}:</label>}
          <NumericInput
            id={`finalDrive${index}-${i}`}
            value={ratio}
            onChange={(v) => {
              const newRatios = [...carSpec.finalDriveRatios];
              newRatios[i] = v;
              carSpec.finalDriveRatios = newRatios;
              recompute();
            }}
            unitLabel=":1"
            min={0.01}
            max={10.0}
            step={0.01}
            size={7}
            decimalPlaces={2}
          />
          <button
            onClick={() => {
              if (carSpec.finalDriveRatios.length > 1) {
                carSpec.finalDriveRatios = carSpec.finalDriveRatios.filter((_, idx) => idx !== i);
                recompute();
              }
            }}
            disabled={carSpec.finalDriveRatios.length < 2}
            className={styles.iconButton}
          >❌
          </button>
        </div>
      ))}
      <div>
        <button
          onClick={() => {
            carSpec.finalDriveRatios = [...carSpec.finalDriveRatios, 2.00];
            recompute();
          }}
        >
          Add a gear reduction
        </button>
      </div>
    </div>
  );
}
