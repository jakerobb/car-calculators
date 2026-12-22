import {OutputDiagramData} from "@/wheel-and-tire-size/output-diagram/data";
import {useSet} from "@/wheel-and-tire-size/set-context";
import {Line} from "react-konva";
import React from "react";

export default function Wheel({data}: { data: OutputDiagramData }) {
  const {set: {wheelSpec}} = useSet();
  if (!data || !wheelSpec) return <></>;

  // todo: on wheel size change, make sure backspacing is less than wheel width

  const strokeWidth = data.millimetersToPixels(data.wheelWallThicknessMillimeters);
  const halfStrokeWidth = strokeWidth / 2;
  const hubFaceTop = data.drawingCenterY - data.millimetersToPixels(data.hubFaceDiameterMillimeters) / 2;
  const hubFaceBottom = data.drawingCenterY + data.millimetersToPixels(data.hubFaceDiameterMillimeters) / 2;
  const hubFaceX = data.drawingCenterX - data.millimetersToPixels(wheelSpec.wheelOffsetMillimeters) - halfStrokeWidth;
  const spokeFaceX = hubFaceX - data.millimetersToPixels(data.wheelHubFaceToSpokeOffsetMillimeters) + halfStrokeWidth;
  const hoopRadiusPixels = data.inchesToPixels(wheelSpec.wheelDiameterInches) / 2;

  const wheelDropCenterOffsetMillimeters = wheelSpec.wheelOffsetMillimeters + data.wheelHubFaceToSpokeOffsetMillimeters - data.wheelDropCenterInnerWidthMillimeters / 2; // from centerline. positive = toward outside
  const dropCenterOffsetPixels = data.millimetersToPixels(wheelDropCenterOffsetMillimeters);
  const dropCenterHalfInnerWidthPixels = data.millimetersToPixels(data.wheelDropCenterInnerWidthMillimeters) / 2;
  const dropCenterHalfOuterWidthPixels = data.millimetersToPixels(data.wheelDropCenterOuterWidthMillimeters) / 2;
  const dropCenterDepthPixels = data.millimetersToPixels(data.wheelDropCenterDepthMillimeters);
  const dropCenterCenter = data.drawingCenterX - dropCenterOffsetPixels;
  const wheelBeadWidthPixels = data.millimetersToPixels(data.wheelBeadWidthMillimeters);
  const wheelRimWidthHalfPixels = data.millimetersToPixels(wheelSpec.wheelWidthMillimeters) / 2;

  const topOfWheelHoop = data.drawingCenterY - hoopRadiusPixels;
  const bottomOfWheelHoop = data.drawingCenterY + hoopRadiusPixels;
  const topOfUpperSpoke = topOfWheelHoop + dropCenterDepthPixels;
  const bottomOfLowerSpoke = data.drawingCenterY + hoopRadiusPixels - dropCenterDepthPixels;

  // todo render the ISO J-contour with proper angles and curves
  // https://www.tirerack.com/upgrade-garage/matching-wheel-diameters-and-bead-seat-contours

  const wheelHubFaceToSpokeRadiusPixels = data.millimetersToPixels(data.wheelHubFaceToSpokeRadiusMillimeters);
  return (
    <>
      {/* top portion */}
      <Line points={[
        data.drawingCenterX - wheelRimWidthHalfPixels, topOfWheelHoop - wheelBeadWidthPixels,
        data.drawingCenterX - wheelRimWidthHalfPixels, topOfWheelHoop,
        dropCenterCenter - dropCenterHalfOuterWidthPixels, topOfWheelHoop,
        dropCenterCenter - dropCenterHalfInnerWidthPixels, topOfWheelHoop + dropCenterDepthPixels,
        dropCenterCenter + dropCenterHalfInnerWidthPixels, topOfWheelHoop + dropCenterDepthPixels,
        dropCenterCenter + dropCenterHalfOuterWidthPixels, topOfWheelHoop,
        data.drawingCenterX + wheelRimWidthHalfPixels, topOfWheelHoop,
        data.drawingCenterX + wheelRimWidthHalfPixels, topOfWheelHoop - wheelBeadWidthPixels,
      ]} stroke={data.wheelColor} strokeWidth={strokeWidth} bezier tension={0.05}/>

      {/* bottom portion */}
      <Line points={[
        data.drawingCenterX - wheelRimWidthHalfPixels, bottomOfWheelHoop + wheelBeadWidthPixels,
        data.drawingCenterX - wheelRimWidthHalfPixels, bottomOfWheelHoop,
        dropCenterCenter - dropCenterHalfOuterWidthPixels, bottomOfWheelHoop,
        dropCenterCenter - dropCenterHalfInnerWidthPixels, bottomOfWheelHoop - dropCenterDepthPixels,
        dropCenterCenter + dropCenterHalfInnerWidthPixels, bottomOfWheelHoop - dropCenterDepthPixels,
        dropCenterCenter + dropCenterHalfOuterWidthPixels, bottomOfWheelHoop,
        data.drawingCenterX + wheelRimWidthHalfPixels, bottomOfWheelHoop,
        data.drawingCenterX + wheelRimWidthHalfPixels, bottomOfWheelHoop + wheelBeadWidthPixels,
      ]} stroke={data.wheelColor} strokeWidth={strokeWidth} bezier tension={0.05}/>

      {/* spokes and center section*/}
      <Line points={[
        spokeFaceX, topOfUpperSpoke,
        spokeFaceX, hubFaceTop - wheelHubFaceToSpokeRadiusPixels,
        hubFaceX, hubFaceTop,
        hubFaceX, hubFaceBottom,
        spokeFaceX, hubFaceBottom + wheelHubFaceToSpokeRadiusPixels,
        spokeFaceX, bottomOfLowerSpoke
      ]}
            stroke={data.wheelColor}
            strokeWidth={strokeWidth}
            bezier
            tension={0.01}
      />
    </>
  );
}
