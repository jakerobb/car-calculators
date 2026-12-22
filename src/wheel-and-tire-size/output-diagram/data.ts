export type OutputDiagramData = {
  canvasHeight: number;
  canvasWidth: number;
  topMargin: number;
  bottomMargin: number;
  leftMargin: number
  rightMargin: number;
  padThicknessMillimeters: number;
  caliperThicknessMillimeters: number;
  caliperSpanThicknessMillimeters: number;
  rotorHatHeightMillimeters: number;
  hubFaceDiameterMillimeters: number;
  wheelWallThicknessMillimeters: number;
  wheelHubFaceToSpokeRadiusMillimeters: number;
  wheelHubFaceToSpokeOffsetMillimeters: number;
  wheelMountingFaceThicknessMillimeters: number;
  wheelDropCenterDepthMillimeters: number;
  wheelDropCenterOuterWidthMillimeters: number;
  wheelDropCenterInnerWidthMillimeters: number;
  wheelBeadWidthMillimeters: number;
  wheelColor: string | CanvasGradient;
  wheelSpokeCount: number;
  wheelSpokeShape: string;
  caliperColor: string | CanvasGradient;
  rotorColor: string | CanvasGradient;
  drawingCenterX: number;
  drawingCenterY: number;
  scaleFactor: number;
  axesColor: string | CanvasGradient;
  centerlineColor: string | CanvasGradient;
  millimetersToPixels: (millimeters: number) => number;
  inchesToPixels: (inches: number) => number;
  pixelsToMillimeters: (pixels: number) => number;
  pixelsToInches: (pixels: number) => number;
}
