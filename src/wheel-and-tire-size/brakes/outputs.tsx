import {BrakeSpec} from "@/wheel-and-tire-size/lib/brake-spec";
import React from "react";
import {SpecProps} from "@/lib/spec-props";

export default function BrakeOutputs({spec}: SpecProps<BrakeSpec>) {
  return (
    <>
      <div>
        <label>
          Brake Rotor Diameter
          <span>
            <span>{spec.rotorDiameterMillimeters.toFixed(0)}</span>
            <span>mm</span>
          </span>
        </label>
      </div>
      <div>
        <label>
          Brake Rotor Thickness
          <span>
            <span>{spec.rotorThicknessMillimeters.toFixed(0)}</span>
            <span>mm</span>
          </span>
        </label>
      </div>
    </>
  );
}
