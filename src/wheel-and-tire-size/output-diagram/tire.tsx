import {OutputDiagramData} from "@/wheel-and-tire-size/output-diagram/data";
import {useSet} from "@/wheel-and-tire-size/set-context";
import {Arc, Line, Shape} from "react-konva";
import React from "react";

export default function Tire({data}: { data: OutputDiagramData }) {
  const {set: {wheelSpec, tireSpec}} = useSet();
  if (!data) return null;

  if (!tireSpec.sectionWidthMillimeters) return null;
  if (!tireSpec.profileHeightInches) return null;

  // potentially customizable dimensions
  const tireCrossSectionThickness = data.millimetersToPixels(10);
  const tireTreadEdgeArcRadius = data.inchesToPixels(0.5);
  const bezierCurveInfluenceFactor = 2;

  // dimension calculations
  const halfTireCrossSectionThickness = tireCrossSectionThickness / 2
  const tireWidthPixels = data.millimetersToPixels(tireSpec.sectionWidthMillimeters);
  const tireProfileHeightPixels = data.inchesToPixels(tireSpec.profileHeightInches);
  const wheelDiameterPixels = data.inchesToPixels(tireSpec.wheelDiameterInches);
  const wheelRadiusPixels = wheelDiameterPixels / 2
  const bottomOfTopOfTire = data.drawingCenterY - wheelRadiusPixels;
  const topOfBottomOfTire = data.drawingCenterY + wheelRadiusPixels;
  const topOfTire = bottomOfTopOfTire - tireProfileHeightPixels;
  const bottomOfTire = topOfBottomOfTire + tireProfileHeightPixels;
  const leftOfTire = data.drawingCenterX - (tireWidthPixels / 2);
  const rightOfTire = data.drawingCenterX + (tireWidthPixels / 2);

  const bezierControlPointOffsets = tireProfileHeightPixels / bezierCurveInfluenceFactor;

  const wheelWidth = data.inchesToPixels(wheelSpec.wheelWidthInches);

  const leftOfWheel = data.drawingCenterX - (wheelWidth / 2);
  const rightOfWheel = leftOfWheel + wheelWidth;

  return (
    <>
      {/* Top left Bézier curve */}
      <Shape
        sceneFunc={(ctx, shape) => {
          ctx.beginPath();
          ctx.moveTo(leftOfWheel + tireCrossSectionThickness, bottomOfTopOfTire - halfTireCrossSectionThickness);
          ctx.bezierCurveTo(
            leftOfWheel, topOfTire + bezierControlPointOffsets,
            leftOfTire, bottomOfTopOfTire - bezierControlPointOffsets,
            leftOfTire, topOfTire + tireTreadEdgeArcRadius
          );
          ctx.strokeShape(shape);
        }}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Top left shoulder arc */}
      <Arc
        x={leftOfTire + tireTreadEdgeArcRadius}
        y={topOfTire + tireTreadEdgeArcRadius}
        innerRadius={tireTreadEdgeArcRadius}
        outerRadius={tireTreadEdgeArcRadius}
        angle={90}
        rotation={180}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Top flat tread line */}
      <Line
        points={[
          leftOfTire + tireTreadEdgeArcRadius,
          topOfTire,
          rightOfTire - tireTreadEdgeArcRadius,
          topOfTire,
        ]}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Top right shoulder arc */}
      <Arc
        x={rightOfTire - tireTreadEdgeArcRadius}
        y={topOfTire + tireTreadEdgeArcRadius}
        innerRadius={tireTreadEdgeArcRadius}
        outerRadius={tireTreadEdgeArcRadius}
        angle={90}
        rotation={270}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}

      />

      {/* Top right Bézier curve */}
      <Shape
        sceneFunc={(ctx, shape) => {
          ctx.beginPath();
          ctx.moveTo(rightOfTire, topOfTire + tireTreadEdgeArcRadius);
          ctx.bezierCurveTo(
            rightOfTire, bottomOfTopOfTire - bezierControlPointOffsets,
            rightOfWheel, topOfTire + bezierControlPointOffsets,
            rightOfWheel - tireCrossSectionThickness, bottomOfTopOfTire - halfTireCrossSectionThickness
          );
          ctx.strokeShape(shape);
        }}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Bottom left Bézier curve */}
      <Shape
        sceneFunc={(ctx, shape) => {
          ctx.beginPath();
          ctx.moveTo(leftOfWheel + tireCrossSectionThickness, topOfBottomOfTire + halfTireCrossSectionThickness);
          ctx.bezierCurveTo(
            leftOfWheel, bottomOfTire - bezierControlPointOffsets,
            leftOfTire, topOfBottomOfTire + bezierControlPointOffsets,
            leftOfTire, bottomOfTire - tireTreadEdgeArcRadius
          );
          ctx.strokeShape(shape);
        }}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Bottom left shoulder arc */}
      <Arc
        x={leftOfTire + tireTreadEdgeArcRadius}
        y={bottomOfTire - tireTreadEdgeArcRadius}
        innerRadius={tireTreadEdgeArcRadius}
        outerRadius={tireTreadEdgeArcRadius}
        angle={90}
        rotation={90}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Bottom flat tread line */}
      <Line
        points={[
          leftOfTire + tireTreadEdgeArcRadius,
          bottomOfTire,
          rightOfTire - tireTreadEdgeArcRadius,
          bottomOfTire,
        ]}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

      {/* Bottom right shoulder arc */}
      <Arc
        x={rightOfTire - tireTreadEdgeArcRadius}
        y={bottomOfTire - tireTreadEdgeArcRadius}
        innerRadius={tireTreadEdgeArcRadius}
        outerRadius={tireTreadEdgeArcRadius}
        angle={90}
        rotation={0}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}

      />

      {/* Bottom right Bézier curve */}
      <Shape
        sceneFunc={(ctx, shape) => {
          ctx.beginPath();
          ctx.moveTo(rightOfTire, bottomOfTire - tireTreadEdgeArcRadius);
          ctx.bezierCurveTo(
            rightOfTire, topOfBottomOfTire + bezierControlPointOffsets,
            rightOfWheel, bottomOfTire - bezierControlPointOffsets,
            rightOfWheel - tireCrossSectionThickness, topOfBottomOfTire + halfTireCrossSectionThickness
          );
          ctx.strokeShape(shape);
        }}
        stroke="#000"
        strokeWidth={tireCrossSectionThickness}
      />

    </>
  )
}
