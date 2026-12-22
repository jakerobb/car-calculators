export type OutputGraphData = {
  originX: number;
  originY: number;
  canvasHeight: number;
  canvasWidth: number;
  /** Whether there's too little room for labels with units. */
  compact: boolean;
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
