import {Group, Line} from "react-konva";
import React from "react";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";

type Props = {
  data: OutputGraphData;
}

export default function SpeedLimit({data}: Props) {
  const {carSpec} = useCarSpec();
  const speedRating = carSpec.tireSpec.speedRating!;
  const xValueForMaxMph = data.getXValueForMph(speedRating.maxMph);
  if (!speedRating.plus) {
    // Draw a dashed vertical line at the max MPH
    return (
      <Group>
        <Line
          points={[xValueForMaxMph, data.originY, xValueForMaxMph, data.topMargin]}
          stroke="#cccccc"
          strokeWidth={1}
          dash={[7, 5]}
        />
      </Group>
    );
  } else {
    // Draw a translucent red rectangle from max MPH to top of MPH scale
    const xValueForRightSide = data.getXValueForMph(data.topOfMphScale);
    return (
      <Group>
        <Line
          points={[xValueForMaxMph, data.originY, xValueForMaxMph, data.topMargin]}
          stroke="#cc0000"
          strokeWidth={1}
          dash={[4, 4]}
          opacity={0.3}
        />
        <Line
          points={[xValueForRightSide, data.originY, xValueForRightSide, data.topMargin]}
          stroke="#cc0000"
          strokeWidth={1}
          dash={[4, 4]}
          opacity={0.3}
        />
        {/* Rectangle/Polygon for shaded area */}
        <Line
          points={[
            xValueForMaxMph, data.topMargin,
            xValueForRightSide, data.topMargin,
            xValueForRightSide, data.originY,
            xValueForMaxMph, data.originY,
            xValueForMaxMph, data.topMargin
          ]}
          closed={true}
          stroke="#cc0000"
          fill="#cc0000"
          opacity={0.1}
        />
      </Group>
    );
  }
}
