import React from "react";
import Tires from "@/shared/tires";
import Controls from "@/wheel-and-tire-size/controls";
import {TireSpec} from "@/lib/tire-spec";
import {useSet} from "@/wheel-and-tire-size/set-context";
import Wheels from "./wheels";
import Brakes from "@/wheel-and-tire-size/brakes";
import {WheelSpec} from "@/wheel-and-tire-size/lib/wheel-spec";

type Props = {
  id: string;
  index: number;
}

export default function SetInputs({id, index}: Props) {
  const setContext = useSet();

  function setTireSpec(tireSpec: TireSpec) {
    setContext.set.tireSpec = tireSpec
    const wheelDiameterInches = tireSpec.wheelDiameterInches;
    setContext.set.wheelSpec  = WheelSpec.copy(setContext.set.wheelSpec, {
      wheelDiameterInches: wheelDiameterInches,
    });
  }

  return (
    <>
      <Controls id={id} index={index}/>
      <Tires id={id}
             index={index}
             tireSpec={setContext.set.tireSpec}
             setTireSpec={setTireSpec}
             recompute={setContext.recompute}
             showSpeedRating={false}
      />
      <Wheels id={id} index={index}/>
      <Brakes id={id} index={index}/>
    </>
  );
}
