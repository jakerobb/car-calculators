import {WheelSpec} from "@/wheel-and-tire-size/lib/wheel-spec";
import React from "react";
import {SpecProps} from "@/lib/spec-props";

export default function WheelOutputs({spec}: SpecProps<WheelSpec>) {
  return (
    <div>
      {/*<label>*/}
      {/*  Wheel Offset*/}
      {/*  <span>*/}
      {/*    <span>{spec.wheelOffsetMillimeters.toFixed(0)}</span>*/}
      {/*    <span>mm</span>*/}
      {/*  </span>*/}
      {/*</label>*/}
    </div>
  );
}
