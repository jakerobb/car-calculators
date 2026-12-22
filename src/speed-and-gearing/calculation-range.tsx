import styles from "@/speed-and-gearing/style.module.css";
import NumericInput from "@/shared/numeric-input";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import clsx from "clsx";

type Props = {
  id: string;
  index: number;
}

export default function CalculationRange({index}: Props) {
  const {carSpec, recompute} = useCarSpec();
  return (
    <div className={clsx(styles.inputSection, styles.calculationRange)}>
      <h3 className={styles.inputHeading}>Calculation Range</h3>
      <div>
        <label htmlFor={`minimumRpm${index}`}>Minimum RPM:</label>
        <NumericInput
          id={`minimumRpm${index}`}
          value={carSpec.minimumRpm}
          onChange={(v) => {
            carSpec.minimumRpm = v;
            recompute();
          }}
          unitLabel="rpm"
          min={0}
          max={5000}
          step={50}
          size={8}
          decimalPlaces={0}
        />
      </div>
      <div>
        <label htmlFor={`maximumRpm${index}`}>Maximum RPM:</label>
        <NumericInput
          id={`maximumRpm${index}`}
          value={carSpec.maximumRpm}
          onChange={(v) => {
            carSpec.maximumRpm = v;
            recompute();
          }}
          unitLabel="rpm"
          min={1000}
          max={20000}
          step={50}
          size={8}
          decimalPlaces={0}
        />
      </div>
    </div>
  );
}
