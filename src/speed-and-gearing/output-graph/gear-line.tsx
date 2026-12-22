import {Group, Line} from "react-konva";
import React from "react";
import {GearData} from "@/speed-and-gearing/output-graph/gear-data";

type Props = {
  gearData: GearData;
}

export function GearLine({gearData}: Props) {
  const {x1, x2, x3, y1, y2, y3, maxAccelStartRpm, color} = gearData;

  return (
    <Group>
      <Line
        points={[x1, y1, x3, y3]}
        stroke={color}
        strokeWidth={1}
      />
      {maxAccelStartRpm > 0 && (<Line
        points={[x2, y2, x3, y3]}
        stroke={color}
        strokeWidth={3}
      />)}
    </Group>
  );
}
