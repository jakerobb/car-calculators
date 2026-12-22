import styles from "./style.module.css";
import OutputDiagram from "./output-diagram";

type Props = {
  id: string;
  index: number;
}

export default function SetOutputs(props: Props) {
  return (
    <div className={styles.outputGraph}>
      <OutputDiagram {...props} />
    </div>
  );
}
