import {Group, Text} from "react-konva";
import React, {RefObject, useRef} from "react";
import Konva from "konva";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";
import {GearLine} from "@/speed-and-gearing/output-graph/gear-line";
import {computeGearData, GearData} from "@/speed-and-gearing/output-graph/gear-data";
import GearLabels from "@/speed-and-gearing/output-graph/gear-labels";

type Props = {
  data: OutputGraphData;
}

export const colors = ['#ff0000', '#00cc00', '#0000ff', '#ffaa00', '#ff00ff', '#00cccc', '#880088', '#888800', '#ff0088', '#888888'];

export default function Gears({data}: Props) {
  const {carSpec} = useCarSpec();
  const gears = carSpec.gears!;

  const textSizeCache = useRef<Map<[string, number], [number, number]>>(new Map());
  const textMeasureRef: RefObject<Konva.Text | null> = useRef<Konva.Text>(null);
  const idleLabelBoundsByY = useRef<Map<number, number>>(new Map());

  const yBaselineForIdleRpm = data.getYValueForRpm(carSpec.minimumRpm);
  idleLabelBoundsByY.current = new Map();

  function allocateIdleLabelY(x: number, textWidth: number): number {
    const hPadding = 5;
    const vPadding = 5;
    const lineHeight = 14;
    let line = 0;
    while (true) {
      const y = yBaselineForIdleRpm + vPadding - line * lineHeight;
      const currentRightEdge = idleLabelBoundsByY.current.get(y) ?? 0;
      if (x - textWidth / 2 > currentRightEdge + hPadding) {
        idleLabelBoundsByY.current.set(y, x + textWidth / 2); // ✅ no re-render
        return y;
      }
      line++;
    }
  }

  function measureText(text: string, fontSize: number): [number, number] {
    const key: [string, number] = [text, fontSize];

    // check cache first -- this is necessary to avoid infinite render loop
    const cached = textSizeCache.current.get(key);
    if (cached) return cached;

    if (!textMeasureRef.current) {
      return [text.length * 8, fontSize]; // fallback
    }

    // set font size and text content before measuring
    const textMeasure = textMeasureRef.current
    if (textMeasure) {
      textMeasure.fontSize(fontSize);
      textMeasure.text(text);

      const width = textMeasureRef.current.getTextWidth();
      const height = textMeasureRef.current.height();
      // console.log(`"${text}" (size ${fontSize}) measures ${width} x ${height}px`);

      const result: [number, number] = [width, height];
      textSizeCache.current.set(key, result);
      return result;
    } else {
      return [0, 0]; // in case we're not ready yet
    }
  }

  const props = {
    data,
    compact: data.compact,
    getIdleLabelY: allocateIdleLabelY,
    measureText,
  }

  const gearDatas: GearData[] = gears.map((gear, gearIndex) => {
    return computeGearData(carSpec, gears, gearIndex, data)!;
  }).filter((d): d is GearData => d !== null);

  return (
    <Group>
      {
        gearDatas.map((gearData) => (
          <GearLine key={`gear-line-${gearData.gearIndex}`} gearData={gearData} {...props} />
        ))
      }
      {
        gearDatas.map((gearData) => (
          <GearLabels key={`gear-label-${gearData.gearIndex}`} gearData={gearData} {...props} />
        ))
      }
      <Text
        ref={textMeasureRef}
        text=""
        fontSize={10}
        visible={false} // we are just using this to measure rendered text
      />
    </Group>
  );
}
