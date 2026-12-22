import {Group, Rect, Text} from "react-konva";
import {OutputGraphData} from "@/speed-and-gearing/output-graph/data";
import {usePreferences} from "@/speed-and-gearing/preferences";

type Props = {
  data: OutputGraphData;
}

export default function AvoidRpmBand({data}: Props) {
  const {preferences} = usePreferences();

  const avoidRpmYCoordinate = data.getYValueForRpm(preferences.avoidRpm!);
  const yCoordinateOffset = data.originY - data.getYValueForRpm(100);
  const xCoordinateAtTopSpeed = data.getXValueForMph(data.topOfMphScale);

  const text = 'Avoid ' + preferences.avoidRpm + ' rpm';

  return (
    <Group>
      <Rect
        x={data.originX}
        y={avoidRpmYCoordinate - yCoordinateOffset}
        width={xCoordinateAtTopSpeed - data.originX}
        height={yCoordinateOffset * 2}
        fill="#ff0000"
        opacity={0.2}
      />
      <Text
        text={text}
        x={data.originX}
        y={avoidRpmYCoordinate - yCoordinateOffset}
        width={xCoordinateAtTopSpeed - data.originX}
        height={yCoordinateOffset * 2}
        fontSize={Math.round(yCoordinateOffset * 1.5)}
        fontFamily="sans-serif"
        align="center"
        verticalAlign="middle"
        fill="#ff0000"
      />
    </Group>
  );
}
