import "@/shared/konva-global";
import {Layer, Stage} from 'react-konva';
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import styles from "@/speed-and-gearing/style.module.css";
import React from "react";
import SpeedLimit from "@/speed-and-gearing/output-graph/speed-limit";
import Axes from "@/speed-and-gearing/output-graph/axes";
import Gears from "@/speed-and-gearing/output-graph/gears";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";
import {useFittedWidth} from "@/shared/use-fitted-width";
import {usePreferences} from "@/speed-and-gearing/preferences";
import AvoidRpmBand from "@/speed-and-gearing/output-graph/avoid-rpm-band";
import TopGearCruiseMarker from "@/speed-and-gearing/output-graph/top-gear-cruise-marker";

type Props = {
  index: number;
}

export default function OutputGraph({index}: Props) {
  const {preferences} = usePreferences();
  const {carSpec, output} = useCarSpec();
  const {ref, style, fittedWidth: canvasWidth} = useFittedWidth(600);
  const gears = output.carSpec.gears;
  if (gears === undefined) {
    return <p>No gears defined for this car.</p>;
  }
  // Constants

  // todo: replace these with textMetrics once it's widely supported https://stackoverflow.com/questions/1134586/how-can-you-find-the-height-of-text-on-an-html-canvas
  const lineHeight = 16;

  const canvasHeight = 400;
  const compact = canvasWidth < 480;
  const bottomMargin = 20;
  const leftMargin = 40;
  const topMargin = 20;
  const rightMargin = 30;
  const rpmTickIncrement = 200;
  const rpmLabelIncrement = 1000;
  const mphTickIncrement = 10;
  const mphLabelIncrement = 50;

  const fastestMph = carSpec.topSpeed();
  const maxRpm = carSpec.maximumRpm;

  // Axis origin
  const originX = leftMargin;
  const originY = canvasHeight - bottomMargin;

  // Scales
  const topOfMphScale = Math.ceil(fastestMph / mphTickIncrement) * mphTickIncrement;
  const topOfRpmScale = Math.ceil(maxRpm / rpmTickIncrement) * rpmTickIncrement;

  // Helpers for mapping data to canvas coordinates
  function getYValueForRpm(rpm: number): number {
    const chartableHeightInPixels = canvasHeight - topMargin - bottomMargin;
    return canvasHeight - bottomMargin - (rpm / (topOfRpmScale / chartableHeightInPixels));
  }

  function getXValueForMph(mph: number): number {
    const chartableWidthInPixels = canvasWidth - rightMargin - leftMargin;
    return leftMargin + (mph / (topOfMphScale / chartableWidthInPixels));
  }

  function getRpmForYValue(yValue: number): number {
    const chartableHeightInPixels = canvasHeight - topMargin - bottomMargin;
    return Math.round((canvasHeight - bottomMargin - yValue) * (topOfRpmScale / chartableHeightInPixels));
  }

  const data: OutputGraphData = {
    originX,
    originY,
    bottomMargin,
    topMargin,
    canvasHeight,
    canvasWidth,
    compact,
    leftMargin,
    rightMargin,
    fastestMph,
    topOfMphScale,
    topOfRpmScale,
    mphTickIncrement,
    mphLabelIncrement,
    rpmTickIncrement,
    rpmLabelIncrement,
    lineHeight,
    getXValueForMph,
    getYValueForRpm,
    getRpmForYValue,
  }

  return (
    <div id={`mphAtRpm${index}`} className={`${styles.mphAtRpm} ${styles.outputGraph}`}
         ref={ref} style={style}>
      <Stage width={canvasWidth} height={canvasHeight}>
        <Layer>
          <Axes data={data} />
          <SpeedLimit data={data} />
          <Gears data={data} />
          {preferences.topGearCruiseMph && <TopGearCruiseMarker data={data} />}
          {preferences.avoidRpm && <AvoidRpmBand data={data} />}
        </Layer>
      </Stage>
    </div>
  );
}
