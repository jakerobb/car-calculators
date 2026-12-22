import {OutputDiagramData} from "@/wheel-and-tire-size/output-diagram/data";
import {useSet} from "@/wheel-and-tire-size/set-context";
import {Rect} from "react-konva";
import React from "react";

export default function Brake({data}: { data: OutputDiagramData }) {
  const {set: {wheelSpec, brakeSpec}} = useSet();
  if (!data) return null;

  // potentially customizable dimensions
  const caliperSlideThickness = data.inchesToPixels(0.75);
  const caliperSlideClearance = data.millimetersToPixels(3);
  const caliperToHatClearance = data.inchesToPixels(0.25);
  const unsweptOuterRotorRadius = data.millimetersToPixels(4);
  const caliperExtentBeyondPad = data.inchesToPixels(0.25);
  const innerCaliperSideThickness = data.inchesToPixels(1);
  const outerCaliperSideThickness = data.inchesToPixels(1);
  const padThickness = data.inchesToPixels(0.5);

  // dimension calculations
  const leftOfBrakeRotorHat = data.drawingCenterX - data.millimetersToPixels(wheelSpec.wheelOffsetMillimeters);
  const rightOfBrakeRotorHat = leftOfBrakeRotorHat + data.millimetersToPixels(brakeSpec.hatDepthMillimeters);
  const hatRadiusPixels = data.inchesToPixels(brakeSpec.hatDiameterInches / 2);
  const topOfBrakeRotorHat = data.drawingCenterY - hatRadiusPixels;
  const bottomOfBrakeRotorHat = data.drawingCenterY + hatRadiusPixels;

  const leftOfBrakeRotor = rightOfBrakeRotorHat - 1;
  const rightOfBrakeRotor = leftOfBrakeRotor + data.millimetersToPixels(brakeSpec.rotorThicknessMillimeters);
  const rotorRadiusPixels = data.inchesToPixels(brakeSpec.rotorDiameterInches / 2);
  const topOfBrakeRotor = data.drawingCenterY - rotorRadiusPixels;
  const bottomOfBrakeRotor = data.drawingCenterY + rotorRadiusPixels;

  const leftOfCaliper = leftOfBrakeRotor - outerCaliperSideThickness - padThickness;
  const topOfCaliper = topOfBrakeRotor - caliperSlideThickness - caliperSlideClearance;
  const rightOfCaliper = rightOfBrakeRotor + innerCaliperSideThickness + padThickness;
  const bottomOfCaliper = topOfBrakeRotorHat - caliperToHatClearance;
  const bottomOfCaliperSlide = topOfCaliper + caliperSlideThickness;

  const topOfPads = topOfBrakeRotor + unsweptOuterRotorRadius;
  const bottomOfPads = bottomOfCaliper - caliperExtentBeyondPad;
  const leftOfLeftPad = leftOfBrakeRotor - padThickness;
  const rightOfRightPad = rightOfBrakeRotor + padThickness;

  return (
    <>
      {/* Brake rotor hat */}
      <Rect
        x={leftOfBrakeRotorHat}
        y={topOfBrakeRotorHat}
        width={rightOfBrakeRotorHat - leftOfBrakeRotorHat}
        height={bottomOfBrakeRotorHat - topOfBrakeRotorHat}
        fill="#A9A9A9"
        stroke="#A9A9A9"
      />

      {/* Brake rotor */}
      <Rect
        x={leftOfBrakeRotor}
        y={topOfBrakeRotor}
        width={rightOfBrakeRotor - leftOfBrakeRotor}
        height={bottomOfBrakeRotor - topOfBrakeRotor}
        fill="#A9A9A9"
        stroke="#A9A9A9"
      />

      {/* Brake caliper - left side */}
      <Rect
        x={leftOfCaliper}
        y={topOfCaliper}
        width={leftOfLeftPad - leftOfCaliper}
        height={bottomOfCaliper - topOfCaliper}
        fill="#CC0000"
      />

      {/* Brake caliper - center slide section */}
      <Rect
        x={leftOfLeftPad}
        y={topOfCaliper}
        width={rightOfRightPad - leftOfLeftPad}
        height={bottomOfCaliperSlide - topOfCaliper}
        fill="#CC0000"
      />

      {/* Brake caliper - right side */}
      <Rect
        x={rightOfRightPad}
        y={topOfCaliper}
        width={rightOfCaliper - rightOfRightPad}
        height={bottomOfCaliper - topOfCaliper}
        fill="#CC0000"
      />

      {/* Brake pad - left */}
      <Rect
        x={leftOfLeftPad}
        y={topOfPads}
        width={leftOfBrakeRotor - leftOfLeftPad}
        height={bottomOfPads - topOfPads}
        fill="#555555"
      />

      {/* Brake pad - right */}
      <Rect
        x={rightOfBrakeRotor}
        y={topOfPads}
        width={rightOfRightPad - rightOfBrakeRotor}
        height={bottomOfPads - topOfPads}
        fill="#555555"
      />
    </>
  );
}
