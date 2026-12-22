import {WheelSpec} from "@/wheel-and-tire-size/lib/wheel-spec";
import NumericInput from "@/shared/numeric-input";
import React from "react";
import {UpdatableSpecProps} from "@/lib/spec-props";
import styles from "../style.module.css";

export default function WheelInputs({index, spec, setSpec, recompute}: UpdatableSpecProps<WheelSpec>) {
  return (
    <div className={styles.wheelInputs}>
      <div>
        <label>
          <span className={styles.labelText}>
            Wheel Diameter
          </span>
          <NumericInput id={`wheelDiameterInches${index}`}
                        value={spec.wheelDiameterInches || 0}
                        onChange={v => {
                          setSpec(WheelSpec.copy(spec, {wheelDiameterInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={10}
                        max={30}
                        step={1}
                        decimalPlaces={0}
                        size={4}/>
          <span className={styles.postLabelDivider}>
            /
          </span>
          <NumericInput id={`wheelDiameterMillimeters${index}`}
                        value={spec.wheelDiameterMillimeters || 0}
                        onChange={v => {
                          setSpec(WheelSpec.copy(spec, {wheelDiameterMillimeters: v}));
                          recompute();
                        }}
                        unitLabel="mm"
                        min={254}
                        max={762}
                        step={25.4}
                        decimalPlaces={1}
                        size={6}/>
        </label>
      </div>
      <div>
        <label>
          <span className={styles.labelText}>
            Wheel Width
          </span>
          <NumericInput id={`wheelWidthInches${index}`}
                        value={spec.wheelWidthInches || 0}
                        onChange={v => {
                          setSpec(WheelSpec.copy(spec, {wheelWidthInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={3}
                        max={20}
                        step={0.5}
                        decimalPlaces={1}
                        size={5} />
          <span className={styles.postLabelDivider}>
            /
          </span>
          <NumericInput id={`wheelWidthMillimeters${index}`}
                        value={spec.wheelWidthMillimeters || 0}
                        onChange={v => {
                          setSpec(WheelSpec.copy(spec, {wheelWidthMillimeters: v}));
                          recompute();
                        }}
                        unitLabel="mm"
                        min={76.2}
                        max={508}
                        step={25.4}
                        decimalPlaces={1}
                        size={6}/>
        </label>
      </div>
      <div>
        <label>
          <span className={styles.labelText}>
            Wheel Backspacing
          </span>
          <NumericInput id={`wheelBackspacingInches${index}`}
                        value={spec.wheelBackspacingInches || 0}
                        onChange={v => {
                          setSpec(WheelSpec.copy(spec, {wheelBackspacingInches: v}));
                          recompute();
                        }}
                        unitLabel="in"
                        min={-10}
                        max={10}
                        step={0.05}
                        decimalPlaces={2}
                        size={6} />
          <span className={styles.offset}>
            <span className={styles.postLabelDivider}>
              / Offset
            </span>
            <NumericInput id={`wheelOffsetMillimeters${index}`}
                          value={spec.wheelOffsetMillimeters || 0}
                          onChange={v => {
                            setSpec(WheelSpec.copy(spec, {wheelOffsetMillimeters: v}));
                            recompute();
                          }}
                          unitLabel="mm"
                          min={-200}
                          max={200}
                          step={1}
                          decimalPlaces={0}
                          size={4}/>
          </span>
        </label>
      </div>
    </div>
  );
}
