import {Text, Group} from "react-konva";
import React from "react";
import OutlinedText from "@/shared/outlined-text";
import {GearData} from "@/speed-and-gearing/output-graph/gear-data";

type Props = {
  gearData: GearData;
  measureText: (text: string, fontSize: number) => [number, number];
  getIdleLabelY: (x: number, textWidth: number) => number;
}

export default function GearLabels({gearData, measureText, getIdleLabelY}: Props) {
  const {gearIndex, x1, x2, x3, y2, y3, startRpm, startMph, maxAccelStartRpm, endMph, color, getXValueForMph, getMphForRpm} = gearData;

  const yPadding = 4;
  const maxMphFontSize = 14;
  const maxAccelStartRpmFontSize = 14;
  const idleLabelFontSize = 10;

  const startMphText = `${Math.round(startMph)} mph`;
  const maxAccelStartRpmText = `${Math.round(maxAccelStartRpm)} rpm`;
  const maxMphText = `${Math.round(endMph)} mph`;

  const [idleLabelWidth, idleLabelHeight] = measureText(startMphText, idleLabelFontSize);
  const [maxAccelStartRpmLabelWidth] = measureText(maxAccelStartRpmText, maxAccelStartRpmFontSize);
  const [maxLabelWidth, maxLabelHeight] = measureText(maxMphText, maxMphFontSize);
  const idleLabelY = getIdleLabelY(x1, idleLabelWidth);
  const rpmForYValue = gearData.getRpmForYValue(idleLabelY + idleLabelHeight / 2);
  const idleLabelX = rpmForYValue < startRpm ? x1 : getXValueForMph(getMphForRpm(rpmForYValue));

  return (
    <Group key={`gear-${gearIndex}`}>
      <Text
        text={maxMphText}
        x={x3 - maxLabelWidth / 2}
        y={y3 - maxLabelHeight - yPadding}
        fontSize={14}
        fontStyle="bold"
        fontFamily="sans-serif"
        fill={color}
      />

      <OutlinedText
        text={startMphText}
        x={idleLabelX - idleLabelWidth / 2}
        y={idleLabelY}
        fontSize={10}
        fontStyle="bold"
        fontFamily="sans-serif"
        color={color}
      />
      {gearIndex > 0 && maxAccelStartRpm > 0 && (
        <OutlinedText
          text={maxAccelStartRpmText}
          x={x2 - maxAccelStartRpmLabelWidth / 2}
          y={y2 + yPadding}
          fontSize={14}
          fontFamily="sans-serif"
          color={color}
        />)}
    </Group>
  );
}
