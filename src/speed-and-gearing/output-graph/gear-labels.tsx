import {Text, Group} from "react-konva";
import React from "react";
import OutlinedText from "@/shared/outlined-text";
import {GearData} from "@/speed-and-gearing/output-graph/gear-data";

type Props = {
  compact: boolean;
  gearData: GearData;
  measureText: (text: string, fontSize: number) => [number, number];
  getIdleLabelY: (x: number, textWidth: number) => number;
}

export default function GearLabels({compact, gearData, measureText, getIdleLabelY}: Props) {
  const {gearIndex, x1, x2, x3, y2, y3, startRpm, startMph, maxAccelStartRpm, endMph, color, getXValueForMph, getMphForRpm} = gearData;

  const yPadding = 4;
  const maxMphFontSize = compact ? 11 : 14;
  const maxAccelStartRpmFontSize = compact ? 11 : 14;
  const idleLabelFontSize = 10;

  const mphUnit = compact ? "" : " mph";
  const startMphText = `${Math.round(startMph)}${mphUnit}`;
  const maxAccelStartRpmText = `${Math.round(maxAccelStartRpm)}${compact ? "" : " rpm"}`;
  const maxMphText = `${Math.round(endMph)}${mphUnit}`;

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
        fontSize={maxMphFontSize}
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
          fontSize={maxAccelStartRpmFontSize}
          fontFamily="sans-serif"
          color={color}
        />)}
    </Group>
  );
}
