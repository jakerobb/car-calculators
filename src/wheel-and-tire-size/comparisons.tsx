import WheelTireBrakeSet from "./lib/wheelTireBrakeSet";
import Delta from "./lib/delta";
import styles from "./style.module.css";
import clsx from "clsx";

type Props = {
  id: string;
  index: number;
  set: WheelTireBrakeSet;
  baselineSet?: WheelTireBrakeSet;
  setCount: number;
}

export default function Comparisons({index, set, baselineSet, setCount}: Props) {
  const sizeRatioExampleSpeeds: number[] = [25, 50, 75, 100];
  const isBaseline = index === 0;

  if (!baselineSet || setCount <= 1) {
    return null;
  }

  const delta = new Delta(set, baselineSet);

  return (
    <div className={styles.comparisons}>
      <h1>Comparisons</h1>
      <div>
        <table className={clsx(isBaseline && styles.baseline)}>
          <tbody>
            <tr>
              <th>Offset / backspacing</th>
              <td>
                {
                  isBaseline ? (
                    <span className={styles.comparisonValue}>(baseline)</span>
                  ) : delta.offsetSameAsBaseline && !isBaseline ? (
                    <span className={styles.comparisonValue}>Effectively identical</span>
                  ) : (
                    <span className={styles.comparisonValue}>
                <span id={`backspacingDelta${index}`}>{Math.abs(delta.backspacingDeltaInches).toFixed(2)}</span>
                  <span> inches / </span>
                  <span id={`offsetDelta${index}`}>{Math.abs(delta.offsetDeltaMillimeters).toFixed(1)}</span>
                  <span> mm farther {delta.backspacingDeltaInches < 0 ? "inboard" : "outboard"}</span>
                </span>
                  )
                }
              </td>
            </tr>
            <tr>
              <th>Speedometer readings</th>
              <td>
                {
                  isBaseline ? (
                    <span className={styles.comparisonValue}>(baseline)</span>
                  ) : delta.tireCircumferenceSameAsBaseline && !isBaseline ? (
                    <span className={styles.comparisonValue}>Effectively identical</span>
                  ) : (
                    <span className={styles.comparisonValue}>
                      <span>{Math.abs(delta.tireSizeDeltaRatio * 100 - 100).toFixed(2)}</span>
                      <span>% {delta.tireSizeDeltaRatio < 1 ? "slower" : "faster"}</span>
                    </span>
                  )
                }
              </td>
            </tr>
            <tr className={clsx(styles.gapAbove, styles.hideIfBaseline)}>
              <th>When this speed is indicated</th>
              <th>You are actually traveling</th>
            </tr>
            { sizeRatioExampleSpeeds.map(exampleSpeed => (
              <tr className={styles.hideIfBaseline} key={`speed-comparison-${index}-${exampleSpeed}`}>
                <td>{exampleSpeed} mph</td>
                <td>{(exampleSpeed * (delta.tireSizeDeltaRatio)).toFixed(2)} mph</td>
              </tr>
            ))}
            <tr className={clsx(styles.gapAbove, styles.hideIfBaseline)}>
              <th>If you want to travel</th>
              <th>Look for an indicated</th>
            </tr>
            { sizeRatioExampleSpeeds.map(exampleSpeed => (
              <tr className={styles.hideIfBaseline} key={`speed-comparison-${index}-${exampleSpeed}`}>
                <td>{exampleSpeed} mph</td>
                <td>{(exampleSpeed / (delta.tireSizeDeltaRatio)).toFixed(2)} mph</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  /*

        <table>
        <tr *ngIf="sets.length > 1">
          <th class="inputLabel">Backspacing Delta</th>
          <td class="outputData">
            <span *ngIf="setIndex == 0" class="unitLabel baseline">(baseline)</span>
            <div *ngIf="setIndex > 0">
              <span id="backspacingDelta{{setIndex}}">{{set.wheel.backspacingDeltaInches | absoluteValue | number:'1.2-2'}}</span>
              <span class="unitLabel"> inches farther {{set.wheel.backspacingDeltaInches < 0 ? "inboard" : "outboard"}}</span>
            </div>
          </td>
        </tr>
        <tr *ngIf="sets.length > 1">
          <th class="inputLabel">Size Delta</th>
          <td class="outputData">
            <span *ngIf="setIndex == 0" class="unitLabel baseline">(baseline)</span>
            <div *ngIf="setIndex > 0">
              <div *ngIf="set.tire.sameAsBaseline">
                <div class="sizeDeltaExamples">This tire is effectively identical in size as it affects your speedometer.</div>
              </div>
              <div *ngIf="!set.tire.sameAsBaseline">
                <span id="sizeDelta{{setIndex}}">{{set.tire.sizeDeltaPercentage * 100 | absoluteValue | number:'1.2-2'}}</span>
                <span class="unitLabel">% {{set.tire.sizeDeltaPercentage < 0 ? "smaller" : "larger"}}</span>
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="2">
            <div *ngIf="setIndex > 0">
              <div *ngIf="!set.tire.sameAsBaseline" class="sizeRatioExampleSet">
                <table class="sizeDeltaExamples">
                  <tr>
                    <th>When this speed is indicated</th>
                    <th>You are actually traveling</th>
                  </tr>
                  <tr *ngFor="let speed of sizeRatioExampleSpeeds">
                    <td>{{speed}} mph</td><td>{{speed * set.tire.sizeRatio | number:'1.2-2'}} mph</td>
                  </tr>
                  <tr>
                    <th>If you want to travel</th>
                    <th>Look for an indicated</th>
                  </tr>
                  <tr *ngFor="let speed of sizeRatioExampleSpeeds">
                    <td>{{speed}} mph</td><td>{{speed / set.tire.sizeRatio | number:'1.2-2'}} mph</td>
                  </tr>
                </table>
              </div>
            </div>
          </td>
        </tr>
      </table>

   */
}
