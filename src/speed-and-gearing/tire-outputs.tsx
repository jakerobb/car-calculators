import styles from "@/speed-and-gearing/style.module.css";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";

export default function TireOutputs() {
  const {carSpec} = useCarSpec();
  const spec = carSpec.tireSpec;
  return (
    <div className={styles.tireOutputs}>
      <div>
        <span className={styles.tireOutputLabel}>Section Width:</span>
        <span>
          {spec.sectionWidthInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {spec.sectionWidthMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
        </span>
      </div>
      <div>
        <span className={styles.tireOutputLabel}>Profile Height:</span>
        <span>
          {spec.profileHeightInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {spec.profileHeightMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
          <span>
            &nbsp;({spec.profileHeightPercentage?.toFixed(1)}
            <span className={styles.tireOutputUnit}>%</span>)
          </span>
        </span>
      </div>
      <div>
        <span className={styles.tireOutputLabel}>Diameter:</span>
        <span>
          {spec.tireDiameterInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {spec.tireDiameterMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
        </span>
      </div>
      <div>
        <span className={styles.tireOutputLabel}>Circumference:</span>
        <span>
          {spec.tireCircumferenceInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {spec.tireCircumferenceMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
        </span>
      </div>
    </div>
  );
}
