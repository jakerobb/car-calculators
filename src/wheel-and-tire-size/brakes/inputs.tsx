import React from "react";
import styles from "../style.module.css";
import {BrakeSpec} from "../lib/brake-spec";
import {UpdatableSpecProps} from "@/lib/spec-props";
import NumericInput from "@/shared/numeric-input";

export default function BrakeInputs({index, spec, setSpec, recompute}: UpdatableSpecProps<BrakeSpec>) {
  // todo: pad thickness
  // todo: pad height (inner radius to outer radius)
  // todo: caliper thickness
  // todo: caliper span thickness
  // todo: rotor hat height
  // todo: hub face diameter
  // todo: wheel wall thickness
  // todo: wheel hub face-to-spoke radius
  // todo: wheel hub face-to-spoke offset
  // todo: wheel mounting face thickness
  // todo: wheel color
  // todo: wheel spoke count
  // todo: wheel spoke shape -- straight, curved, tapered, tapered pair
  // todo: caliper color
  // todo: rotor color (user selects material? -- bare iron, plated, carbon)

  return (
    <>
      <div className={styles.brakeInputs}>
        <label>
          <span className={styles.labelText}>
            Rotor diameter
          </span>
          <NumericInput id={`rotorDiameterInches${index}`}
                        value={spec.rotorDiameterInches || 0}
                        onChange={v => {
                          setSpec(BrakeSpec.copy(spec, {rotorDiameterInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={9}
                        max={20}
                        step={0.1}
                        decimalPlaces={1}
                        size={6}/>
          <span className={styles.postLabelDivider}>
            /
          </span>
          <span>
            <span>{spec.rotorDiameterMillimeters.toFixed(0)}</span>
            <span> mm</span>
          </span>
        </label>
        <label>
          <span className={styles.labelText}>
            Rotor thickness
          </span>
          <NumericInput id={`rotorThicknessInches${index}`}
                        value={spec.rotorThicknessInches || 0}
                        onChange={v => {
                          setSpec(BrakeSpec.copy(spec, {rotorThicknessInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={0.40}
                        max={2.00}
                        step={0.05}
                        decimalPlaces={2}
                        size={6}/>
          <span className={styles.postLabelDivider}>
            /
          </span>
          <span>
            <span>{spec.rotorThicknessMillimeters.toFixed(0)}</span>
            <span> mm</span>
          </span>
        </label>
        <label>
          <span className={styles.labelText}>
            Hat diameter
          </span>
          <NumericInput id={`hatDiameterInches${index}`}
                        value={spec.hatDiameterInches || 0}
                        onChange={v => {
                          setSpec(BrakeSpec.copy(spec, {hatDiameterInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={4.00}
                        max={8.00}
                        step={0.1}
                        decimalPlaces={1}
                        size={6}/>
          <span className={styles.postLabelDivider}>
            /
          </span>
          <span>
            <span>{spec.hatDiameterMillimeters.toFixed(0)}</span>
            <span> mm</span>
          </span>
        </label>
        <label>
          <span className={styles.labelText}>
            Hat depth
          </span>
          <NumericInput id={`hatDepthInches${index}`}
                        value={spec.hatDepthInches || 0}
                        onChange={v => {
                          setSpec(BrakeSpec.copy(spec, {hatDepthInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={0.40}
                        max={2.00}
                        step={0.05}
                        decimalPlaces={2}
                        size={6}/>
          <span className={styles.postLabelDivider}>
            /
          </span>
          <span>
            <span>{spec.hatDepthMillimeters.toFixed(0)}</span>
            <span> mm</span>
          </span>
        </label>
      </div>
    </>
  );
}
