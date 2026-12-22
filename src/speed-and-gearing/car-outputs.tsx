import styles from "@/speed-and-gearing/style.module.css";
import OutputGraph from "@/speed-and-gearing/output-graph";
import {usePreferences} from "@/speed-and-gearing/preferences";
import OutputTable from "@/speed-and-gearing/output-table";

type Props = {
  id: string;
  index: number;
}

export default function CarOutputs(props: Props) {
  const prefs = usePreferences();
  return (
    <div className={styles.outputGraph}>
      {prefs.preferences.renderMode == "table" && (<OutputTable {...props} />)}
      {prefs.preferences.renderMode == "graph" && (<OutputGraph {...props} />)}
    </div>
  );
}
