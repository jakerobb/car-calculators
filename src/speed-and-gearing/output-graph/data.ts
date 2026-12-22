export type OutputGraphData = {
  originX: number;
  originY: number;
  canvasHeight: number;
  canvasWidth: number;
  topMargin: number;
  bottomMargin: number;
  leftMargin: number
  rightMargin: number;
  fastestMph: number;
  topOfMphScale: number;
  topOfRpmScale: number;
  mphTickIncrement: number;
  mphLabelIncrement: number;
  rpmTickIncrement: number;
  rpmLabelIncrement: number;
  lineHeight: number;
  getXValueForMph: (mph: number) => number;
  getYValueForRpm: (rpm: number) => number;
  getRpmForYValue: (yValue: number) => number;
}
