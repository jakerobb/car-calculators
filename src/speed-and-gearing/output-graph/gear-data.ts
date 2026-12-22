import {colors} from "@/speed-and-gearing/output-graph/gears";
import {CarSpec} from "@/speed-and-gearing/lib/car-spec";
import {GearSpec} from "@/speed-and-gearing/lib/gear-spec";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";

export type GearData = {
  gearIndex: number;
  x1: number;
  x2: number;
  x3: number;
  y1: number;
  y2: number;
  y3: number;
  startMph: number;
  startRpm: number;
  maxAccelStartMph: number;
  maxAccelStartRpm: number;
  endMph: number;
  endRpm: number;
  color: string;
  getRpmForYValue(position: number): number;
  getXValueForMph(mph: number): number;
  getMphForRpm(rpm: number): number;
}

export function computeGearData(carSpec: CarSpec, gears: GearSpec[], gearIndex: number, data: OutputGraphData): GearData | null {
  function getStartMph(gear: GearSpec, gearIndex: number, maxAccel: boolean): number {
    const previousGear = gears[gearIndex - 1];
    if (previousGear === undefined || !maxAccel) {
      if (carSpec.minimumRpm === 0) {
        return 0;
      } else {
        return gear.getMphForRpm(carSpec.minimumRpm);
      }
    } else {
      return previousGear.getMphForRpm(carSpec.maximumRpm);
    }
  }

  const gear = carSpec.gears![gearIndex];
  const color = colors[gearIndex % colors.length];

  const startMph = getStartMph(gear, gearIndex, false);
  const startRpm = gear.getRpmForMph(startMph);

  let maxAccelStartMph = getStartMph(gear, gearIndex, true);
  let maxAccelStartRpm = gear.getRpmForMph(maxAccelStartMph);

  const mphAtRedline = gear.getMphForRpm(carSpec.maximumRpm);
  const isSpeedLimited = mphAtRedline > data.fastestMph;
  const endMph = isSpeedLimited ? data.fastestMph : mphAtRedline;
  const endRpm = gear.getRpmForMph(endMph);

  if (maxAccelStartMph >= data.fastestMph) {
    // this means we hit our top speed in a previous gear.
    maxAccelStartMph = 0;
    maxAccelStartRpm = 0;
  }

  if (startMph > endMph) {
    console.warn(`Gear ${gearIndex} has startMph ${startMph} greater than endMph ${endMph}. Something is wrong!`);
    return null;
  }

  if (maxAccelStartMph > endMph) {
    console.warn(`Gear ${gearIndex} has maxAccelStartMph ${maxAccelStartMph} greater than endMph ${endMph}. Something is wrong!`);
    return null;
  }

  const x1 = data.getXValueForMph(startMph);
  const x2 = data.getXValueForMph(maxAccelStartMph);
  const x3 = data.getXValueForMph(endMph);
  const y1 = data.getYValueForRpm(startRpm);
  const y2 = data.getYValueForRpm(maxAccelStartRpm);
  const y3 = data.getYValueForRpm(endRpm);

  return {
    gearIndex,
    color,
    x1,
    x2,
    x3,
    y1,
    y2,
    y3,
    startMph,
    startRpm,
    maxAccelStartMph,
    maxAccelStartRpm,
    endMph,
    endRpm,
    getRpmForYValue: data.getRpmForYValue,
    getMphForRpm: gear.getMphForRpm.bind(gear),
    getXValueForMph: data.getXValueForMph,
  };
}
