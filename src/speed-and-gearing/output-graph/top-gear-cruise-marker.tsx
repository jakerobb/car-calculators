import {Group, Arc} from "react-konva";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";
import {usePreferences} from "@/speed-and-gearing/preferences";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import OutlinedText from "@/shared/outlined-text";

type Props = {
  data: OutputGraphData;
}

export default function TopGearCruiseMarker({data}: Props) {
  const {preferences} = usePreferences();
  const {output} = useCarSpec();

  if (!preferences.topGearCruiseMph || !output.topGearCruiseRpm) {
    return null;
  }

  const yCoordinateOffset = data.originY - data.getYValueForRpm(100);

  const topGearCruiseXCoordinate = data.getXValueForMph(preferences.topGearCruiseMph!);
  const topGearCruiseYCoordinate = data.getYValueForRpm(output.topGearCruiseRpm!);
  const topGearCruiseXTextCoordinate = topGearCruiseXCoordinate + 10;
  let topGearCruiseYTextCoordinate = topGearCruiseYCoordinate + 10;

  if (preferences.avoidRpm) {
    const avoidRpmYCoordinate = data.getYValueForRpm(preferences.avoidRpm);
    const yPositionDifference = topGearCruiseYCoordinate - avoidRpmYCoordinate + yCoordinateOffset;
    if (yPositionDifference < yCoordinateOffset && yPositionDifference > 0 - (yCoordinateOffset + data.lineHeight)) {
      // move it to avoid overlap with the avoid RPM band
      topGearCruiseYTextCoordinate -= data.lineHeight * 2;
    }
  }

  const text = preferences.topGearCruiseMph + 'mph @ ' + Math.round(output.topGearCruiseRpm!) + 'rpm';
  return (
    <Group>
      <Arc x={topGearCruiseXCoordinate}
           y={topGearCruiseYCoordinate}
            innerRadius={5}
            outerRadius={0}
            angle={360}
           stroke="#00cc00"
            fill="#00cc00" />
      <OutlinedText text={text}
                   x={topGearCruiseXTextCoordinate}
                   y={topGearCruiseYTextCoordinate}
                   color="#00cc00"
      />
    </Group>
  )
}
