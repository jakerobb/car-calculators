import {OutputDiagramData} from "@/wheel-and-tire-size/output-diagram/data";
import {useSet} from "@/wheel-and-tire-size/set-context";
import React from "react";
import {Line, Text} from "react-konva";

export default function Axes({data}: { data: OutputDiagramData }) {
  const {set: {tireSpec}} = useSet();
  if (!data) return null;

  if (!tireSpec.tireDiameterMillimeters) return null;
  if (!tireSpec.tireDiameterInches) return null;
  if (!tireSpec.sectionWidthInches) return null;

  const oneInchInPixels = data.millimetersToPixels(25.4);
  const tireHeightHalfPixels = data.millimetersToPixels(tireSpec.tireDiameterMillimeters / 2);

  // Where the inches are close together, every other one gets a label.
  const labelInterval = oneInchInPixels < 36 ? 2 : 1;

  const horizontalTickMarks = 1 + data.pixelsToInches(data.canvasWidth);
  const verticalTickMarks = 1 + data.pixelsToInches(data.canvasHeight);

  return (
    <>
      {Array.from({length: horizontalTickMarks}).map((_, i) => (
        <React.Fragment key={i}>
          <Line points={[
            data.leftMargin + oneInchInPixels * i, 15,
            data.leftMargin + oneInchInPixels * i, 23,
          ]} stroke={data.axesColor} strokeWidth={1}/>
          {i % labelInterval === 0 && data.leftMargin + oneInchInPixels * i + 20 <= data.canvasWidth && (
            <Text x={data.leftMargin + oneInchInPixels * i - 10}
                  y={0}
                  fontSize={12}
                  fill={data.axesColor}
                  text={`${i} in`}/>
          )}
        </React.Fragment>
      ))}
      {Array.from({length: verticalTickMarks}).map((_, i) => (
        <React.Fragment key={i}>
          <Line points={[
            25, data.drawingCenterY - tireHeightHalfPixels + oneInchInPixels * i,
            33, data.drawingCenterY - tireHeightHalfPixels + oneInchInPixels * i
          ]} stroke={data.axesColor} strokeWidth={1}/>
          {/* todo right align this text */}
          <Text x={0}
                y={data.drawingCenterY - tireHeightHalfPixels + oneInchInPixels * i - 6}
                fontSize={12}
                fill={data.axesColor}
                text={`${i} in`}/>
        </React.Fragment>
      ))}
      <Line points={[
        data.drawingCenterX, 30,
        data.drawingCenterX, data.canvasHeight - 20,
      ]} stroke={data.centerlineColor} strokeWidth={1} dash={[4,10]}/>
    </>
  )
}
