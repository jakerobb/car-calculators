import {Group, Line, Text} from "react-konva";
import React from "react";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";

type Props = {
  data: OutputGraphData;
}

export default function Axes({data}: Props) {
  // Y axis ticks and labels
  const yAxisTicks = [];
  for (let rpm = data.rpmTickIncrement; rpm <= data.topOfRpmScale; rpm += data.rpmTickIncrement) {
    const y = data.getYValueForRpm(rpm);
    yAxisTicks.push({
      rpm,
      y,
      isLabel: rpm % data.rpmLabelIncrement === 0,
    });
  }

  // X axis ticks and labels
  const xAxisTicks = [];
  for (let mph = data.mphTickIncrement; mph <= data.topOfMphScale; mph += data.mphTickIncrement) {
    const x = data.getXValueForMph(mph);
    xAxisTicks.push({
      mph,
      x,
      isLabel: mph % data.mphLabelIncrement === 0,
    });
  }

  return (
    <Group>
      {/* Y Axis */}
      <Line
        points={[
          data.originX, data.originY,
          data.originX, data.topMargin
        ]}
        stroke="#000"
        strokeWidth={1}
      />
      {/* Y Axis ticks and labels */}
      {yAxisTicks.map(({rpm, y, isLabel}) => (
        <React.Fragment key={`y-tick-${rpm}`}>
          <Line
            points={[
              data.originX - 4, y,
              data.originX - 4 + 8, y
            ]}
            stroke="#000"
            strokeWidth={isLabel ? 3 : 1}
          />
          {isLabel && (
            <Text
              text={rpm.toString()}
              x={data.originX - 4 - 6 - 40}
              y={y - 6}
              width={40}
              fontSize={12}
              fontFamily="sans-serif"
              fill="#000"
              align="right"
            />
          )}
        </React.Fragment>
      ))}
      {/* X Axis */}
      <Line
        points={[
          data.originX, data.originY,
          data.canvasWidth - data.rightMargin, data.originY
        ]}
        stroke="#000"
        strokeWidth={1}
      />
      {/* X Axis ticks and labels */}
      {xAxisTicks.map(({mph, x, isLabel}) => (
        <React.Fragment key={`x-tick-${mph}`}>
          <Line
            points={[
              x, data.originY - 4,
              x, data.originY - 4 + 8
            ]}
            stroke="#000"
            strokeWidth={isLabel ? 2 : 1}
          />
          {isLabel && (
            <Text
              text={mph.toString()}
              x={x - 20}
              y={data.originY + 8}
              width={40}
              fontSize={12}
              fontFamily="sans-serif"
              fill="#000"
              align="center"
            />
          )}
        </React.Fragment>
      ))}
    </Group>
  );
}
