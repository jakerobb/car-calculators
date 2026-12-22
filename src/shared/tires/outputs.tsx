import styles from "@/wheel-and-tire-size/style.module.css";
import {TireSpec} from "@/lib/tire-spec";

type Params = {
  tireSpec: TireSpec;
}

export default function TireOutputs({tireSpec}: Params) {
  return (
    <div className={styles.tireOutputs}>
      <div>
        <span className={styles.tireOutputLabel}>Section Width:</span>
        <span className={styles.tireOutput}>
          {tireSpec.sectionWidthInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {tireSpec.sectionWidthMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
        </span>
      </div>
      <div>
        <span className={styles.tireOutputLabel}>Profile Height:</span>
        <span className={styles.tireOutput}>
          {tireSpec.profileHeightInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {tireSpec.profileHeightMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
          <span>
            &nbsp;({tireSpec.profileHeightPercentage?.toFixed(1)}
            <span className={styles.tireOutputUnit}>%</span>)
          </span>
        </span>
      </div>
      <div>
        <span className={styles.tireOutputLabel}>Diameter:</span>
        <span className={styles.tireOutput}>
          {tireSpec.tireDiameterInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {tireSpec.tireDiameterMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
        </span>
      </div>
      <div>
        <span className={styles.tireOutputLabel}>Circumference:</span>
        <span className={styles.tireOutput}>
          {tireSpec.tireCircumferenceInches?.toFixed(2)}
          <span className={styles.tireOutputUnit}> inches</span>
          <span className={styles.specDivider}> / </span>
          {tireSpec.tireCircumferenceMillimeters?.toFixed(1)}
          <span className={styles.tireOutputUnit}> mm</span>
        </span>
      </div>
    </div>
  );
}
