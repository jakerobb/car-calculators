import "@/shared/konva-global";
import {Layer, Stage} from 'react-konva';
import {useSet} from "@/wheel-and-tire-size/set-context";
import styles from "@/wheel-and-tire-size/style.module.css";
import React, {useSyncExternalStore} from "react";
import {useFittedWidth} from "@/shared/use-fitted-width";
import {OutputDiagramData} from "@/wheel-and-tire-size/output-diagram/data";
import Axes from "@/wheel-and-tire-size/output-diagram/axes";
import Wheel from "@/wheel-and-tire-size/output-diagram/wheel";
import Tire from "@/wheel-and-tire-size/output-diagram/tire";
import Brake from "@/wheel-and-tire-size/output-diagram/brake";

type Props = {
  index: number;
}

// The ratio changes with the browser's zoom, which also fires a resize. Pages are prerendered, where there is no
// window, so the server's value is 1.
function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getDevicePixelRatio() {
  return window.devicePixelRatio || 1;
}

export default function OutputDiagram({index}: Props) {
  const {set: {tireSpec, wheelSpec}} = useSet();

  const devicePixelRatio = useSyncExternalStore(subscribeToResize, getDevicePixelRatio, () => 1);

  const leftMarginInches = 1.5;
  const rightMarginInches = 1;
  const drawingWidthMillimeters = Math.max(tireSpec?.sectionWidthMillimeters ?? 0, wheelSpec.wheelWidthMillimeters)
    + (leftMarginInches + rightMarginInches) * 25.4;
  const fullScaleFactor = devicePixelRatio * 1.5;
  const {ref, style, fittedWidth} = useFittedWidth(drawingWidthMillimeters * fullScaleFactor);

  if (tireSpec?.sectionWidthMillimeters === undefined ||
    tireSpec?.tireDiameterMillimeters === undefined) {
    return <p>Insufficient information to render.</p>;
  }

  const totalTireHeightMillimeters = tireSpec.tireDiameterMillimeters;
  const totalTireWidthMillimeters = tireSpec.sectionWidthMillimeters;
  const totalWheelWidthMillimeters = wheelSpec.wheelWidthMillimeters;

  const scaleFactor = Math.min(fullScaleFactor, fittedWidth / drawingWidthMillimeters);

  function millimetersToPixels(millimeters: number): number {
    return millimeters * scaleFactor;
  }

  function inchesToPixels(inches: number): number {
    return millimetersToPixels(inches * 25.4);
  }

  function pixelsToMillimeters(pixels: number): number {
    return pixels / scaleFactor;
  }

  function pixelsToInches(pixels: number): number {
    return pixelsToMillimeters(pixels) / 25.4;
  }

  const oneInchInPixels = inchesToPixels(1);
  const bottomMargin = oneInchInPixels;
  const leftMargin = oneInchInPixels * leftMarginInches;
  const topMargin = oneInchInPixels * 1.5;
  const rightMargin = oneInchInPixels * rightMarginInches;

  let canvasWidth: number;
  const canvasHeight = millimetersToPixels(totalTireHeightMillimeters) + topMargin + bottomMargin;

  let drawingCenterX: number;
  if (totalTireWidthMillimeters > totalWheelWidthMillimeters) {
    canvasWidth = millimetersToPixels(totalTireWidthMillimeters) + leftMargin + rightMargin;
    drawingCenterX = leftMargin + millimetersToPixels(totalTireWidthMillimeters) / 2;
  } else {
    canvasWidth = millimetersToPixels(totalWheelWidthMillimeters) + leftMargin + rightMargin;
    drawingCenterX = leftMargin + millimetersToPixels(totalWheelWidthMillimeters) / 2;
  }

  const drawingCenterY = topMargin + millimetersToPixels(totalTireHeightMillimeters) / 2;

  // todo: make most of these user-configurable
  const padThicknessMillimeters = 10;
  const caliperThicknessMillimeters = 20;
  const caliperSpanThicknessMillimeters = 10;
  const rotorHatHeightMillimeters = 25;
  const hubFaceDiameterMillimeters = 120;
  const wheelWallThicknessMillimeters = 10;
  const wheelHubFaceToSpokeRadiusMillimeters = 10;
  const wheelHubFaceToSpokeOffsetMillimeters = 30;
  const wheelMountingFaceThicknessMillimeters = 120;
  const wheelDropCenterDepthMillimeters = 20;
  const wheelDropCenterOuterWidthMillimeters = 40;
  const wheelDropCenterInnerWidthMillimeters = 30;
  const wheelBeadWidthMillimeters = 15;
  const wheelColor = "#cccccc";
  const wheelSpokeCount = 5;
  const wheelSpokeShape = "straight";
  const caliperColor = "#FF0000";
  const rotorColor = "#666666";
  const axesColor = "#777777";
  const centerlineColor = "#555555";

  const data: OutputDiagramData = {
    bottomMargin,
    topMargin,
    canvasHeight,
    canvasWidth,
    drawingCenterX,
    drawingCenterY,
    leftMargin,
    rightMargin,
    padThicknessMillimeters,
    caliperThicknessMillimeters,
    caliperSpanThicknessMillimeters,
    rotorHatHeightMillimeters,
    hubFaceDiameterMillimeters,
    wheelWallThicknessMillimeters,
    wheelHubFaceToSpokeRadiusMillimeters,
    wheelHubFaceToSpokeOffsetMillimeters,
    wheelMountingFaceThicknessMillimeters,
    wheelDropCenterDepthMillimeters,
    wheelDropCenterOuterWidthMillimeters,
    wheelDropCenterInnerWidthMillimeters,
    wheelBeadWidthMillimeters,
    wheelColor,
    wheelSpokeCount,
    wheelSpokeShape,
    caliperColor,
    rotorColor,
    scaleFactor,
    axesColor,
    centerlineColor,
    millimetersToPixels,
    inchesToPixels,
    pixelsToMillimeters,
    pixelsToInches
  }

  return (
    <div id={`mphAtRpm${index}`} className={`${styles.outputDiagram}`} ref={ref} style={style}>
      <Stage width={canvasWidth} height={canvasHeight}>
        <Layer>
          <Wheel data={data}/>
          <Tire data={data}/>
          <Brake data={data}/>
          <Axes data={data}/>
        </Layer>
      </Stage>
    </div>
  );
}
