import {WheelSpec} from "@/wheel-and-tire-size/lib/wheel-spec";
import {TireSpec} from "@/lib/tire-spec";
import {BrakeSpec} from "@/wheel-and-tire-size/lib/brake-spec";
import {v4 as uuidv4} from "uuid";

export default class WheelTireBrakeSet {
  id: string = uuidv4();
  wheelSpec: WheelSpec;
  tireSpec: TireSpec;
  brakeSpec: BrakeSpec;


  constructor(wheelSpec?: WheelSpec, tireSpec?: TireSpec, brakeSpec?: BrakeSpec) {
    this.wheelSpec = wheelSpec || WheelSpec.default();
    this.tireSpec = tireSpec || TireSpec.default();
    this.brakeSpec = brakeSpec || BrakeSpec.default();
  }

  compute(): WheelTireBrakeSet {
    return this;
  }

  static copy(from: WheelTireBrakeSet) {
    return new WheelTireBrakeSet(WheelSpec.copy(from.wheelSpec), TireSpec.copy(from.tireSpec), BrakeSpec.copy(from.brakeSpec));
  }

}
