import styles from "@/speed-and-gearing/style.module.css";
import clsx from "clsx";
import {useCarSpec} from "@/speed-and-gearing/car-spec-context";
import {usePreferences} from "@/speed-and-gearing/preferences";
import ui from "@/shared/ui.module.css";

type Props = {
  index: number;
}

export default function OutputTable({index}: Props) {
  const { preferences } = usePreferences();
  const { output } = useCarSpec();
  const gears = output.carSpec.gears;
  if (gears === undefined) {
    return <p>No gears defined for this car.</p>;
  }
  const rows = output.mphTable;
  const roundedCruiseRpm = output.roundedTopGearCruiseRpm;
  const cruiseRpm = output.topGearCruiseRpm;

  function ordinalFromNumber(number: number): string {
    if (number % 10 == 1 && number != 11) {
      return number + "st";
    }
    if (number % 10 == 2 && number != 12) {
      return number + "nd";
    }
    if (number % 10 == 3 && number != 13) {
      return number + "rd";
    }
    return number + "th";
  }

  return (
    <div className={styles.outputTableScroller}>
      <table id={`mphAtRpm${index}`} className={`${styles.outputTable}`}>
        <thead>
        <tr>
          <th>Gear</th>
          {gears.map((gear) => (
            <th key={`head-gear-${gear.gearNumber}`} className={styles.gearNumber}>{gear.gearNumber}</th>
          ))}
        </tr>
        <tr>
          <th>Ratio :1</th>
          {gears.map((gear) => (
            <td key={`ratio-${gear.gearNumber}`} className={styles.gearRatio}>{gear.gearRatio.toFixed(3)}</td>
          ))}
        </tr>
        <tr>
          <th>Tire Revs / Engine Rev</th>
          {gears.map((gear) => (
            <td key={`tireRevs-${gear.gearNumber}`}
                className={styles.tireRevsPerEngineRev}>{gear.tireRevsPerEngineRev.toFixed(3)}</td>
          ))}
        </tr>
        <tr>
          <th>MPH / RPM</th>
          {gears.map((gear) => (
            <td key={`mphPerRpm-${gear.gearNumber}`} className={styles.mphPerRpm}>{gear.mphPerRpm.toFixed(3)}</td>
          ))}
        </tr>
        <tr>
          <th>Ratio Spread</th>
          {gears.map((gear) => (
            <td
              key={`spread-${gear.gearNumber}`}
              className={`${styles.ratioSpread} ${gear.ratioSpreadFromPreviousGear === 0 ? styles.notApplicable : ''}`}
            >
              {gear.ratioSpreadFromPreviousGear === 0 ? "–" : gear.ratioSpreadFromPreviousGear.toFixed(3)}
            </td>
          ))}
        </tr>
        </thead>
        <tbody>
        <tr>
          <th className={styles.rpm}>RPM</th>
          {gears.map((gear) => (
            <th key={`rpm-gear-${gear.gearNumber}`} className={styles.gearNumber}>{gear.gearNumber}</th>
          ))}
        </tr>
        {rows.map((mphRow, rowIndex) => {
          const avoid = mphRow.avoid;
          return (
            <tr
              key={`row-${mphRow.rpm}`}
              className={clsx(styles.mphRow, avoid && styles.avoid)}
            >
              <th className={styles.rpm}>
                { avoid && (
                  <span className={ui.tooltipTarget}>
                    {mphRow.rpm}
                    <span className={ui.tooltip}>
                      <span className={styles.tooltipText}>
                        Avoid {mphRow.rpm} rpm.
                      </span>
                    </span>
                  </span>
                ) }
                { !avoid && mphRow.rpm }
              </th>
              {mphRow.mphByGear.map((entry, gearIndex) => {
                let avoidMph = 0;
                if (preferences.avoidRpm !== null && preferences.avoidRpm > 0) {
                  avoidMph = entry.gear.getMphForRpm(preferences.avoidRpm);
                }
                const topGearCruise = roundedCruiseRpm === mphRow.rpm && gearIndex === mphRow.mphByGear.length - 1;
                const maxAccel = mphRow.rpm >= entry.gear.shiftFromPreviousGearRpm;
                const overSpeed = entry.overSpeed === 'true';
                const maybeOverspeed = entry.overSpeed === 'maybe';
                const classes = clsx(
                  styles.mph,
                  topGearCruise && styles.topGearCruise,
                  maxAccel && styles.maxAccel,
                  overSpeed && styles.overSpeed,
                  maybeOverspeed && styles.maybeOverSpeed
                );

                const tooltip = overSpeed || maybeOverspeed || topGearCruise || maxAccel || avoid;

                return (
                  <td key={`mph-${rowIndex}-${gearIndex}`} id={`mph-${rowIndex}-${gearIndex}`} className={classes}>
                      <span className={ui.tooltipTarget}>
                        {entry.mph.toFixed(2)}
                        {tooltip && (<span className={ui.tooltip}>
                          {maxAccel && !overSpeed && (
                            <span className={styles.tooltipText}>
                              Maximum acceleration!!
                            </span>
                          )}
                          {overSpeed && (
                            <span className={styles.tooltipText}>
                              {entry.mph.toFixed(0)} mph is too fast for your tires.
                            </span>
                          )}
                          {maybeOverspeed && (
                            <span className={styles.tooltipText}>
                              {entry.mph.toFixed(0)} mph might be too fast for your tires.
                            </span>
                          )}
                          {topGearCruise && (
                            <span className={styles.tooltipText}>
                              Your top-gear cruising speed will be at about {cruiseRpm!.toFixed(0)} rpm.
                            </span>
                          )}
                          {avoid && (
                            <span className={styles.tooltipText}>
                              Avoid ~{avoidMph.toFixed(0)} mph in {ordinalFromNumber(entry.gear.gearNumber)} gear.
                            </span>
                          )}
                        </span>)}
                      </span>
                  </td>
                );
              })}
            </tr>
          );
        })}
        <tr className={styles.bottomGearRow}>
          <th className={styles.gear}>Gear</th>
          {gears.map((gear) => (
            <th key={`bottom-${gear.gearNumber}`} className={styles.gearNumber}>{gear.gearNumber}</th>
          ))}
        </tr>
        </tbody>
      </table>
    </div>
  );
}
