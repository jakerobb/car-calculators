import {createContext, useContext} from "react";
import {RenderMode} from "@/speed-and-gearing/index";
import {SpeedAndGearingPreferences} from "@/speed-and-gearing/lib/preferences";
import NumericInput from "@/shared/numeric-input";
import styles from "@/speed-and-gearing/style.module.css";
import ToggleSwitch from "@/shared/toggle-switch";
import ui from "@/shared/ui.module.css";

export type PreferencesContextType = {
  preferences: SpeedAndGearingPreferences;
  setRpmInterval: (value: number) => void;
  setTopGearCruiseMph: (value: number | null) => void;
  setAvoidRpm: (value: number | null) => void;
  setRenderMode: (mode: RenderMode) => void;
};

export const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within a PreferencesProvider");
  }
  if (context.preferences === undefined) {
    context.preferences = {
      rpmInterval: 500,
      topGearCruiseMph: 77,
      avoidRpm: 2000,
      renderMode: "table"
    }
  }
  return context;
}

export default function Preferences() {
  const {
    preferences: {
      rpmInterval,
      topGearCruiseMph,
      avoidRpm,
      renderMode
    },
    setRpmInterval,
    setTopGearCruiseMph,
    setAvoidRpm,
    setRenderMode
  } = usePreferences();

  return (
    <div className={styles.preferences}>
      <div className={styles.preferenceItem}>
        <label htmlFor="rpmInterval">
          RPM interval
          <span className={ui.tooltipTarget}>
            ❓
            <span className={ui.tooltip}>
              We&apos;ll calculate values for each RPM at this interval. For more detail, enter a smaller number here.
            </span>
          </span>
        </label>
        <div className={styles.preferenceItemContent}>
          <NumericInput id="rpmInterval" value={rpmInterval} onChange={setRpmInterval} min={50} max={2000} step={10}
                        size={7} unitLabel="rpm"/>
        </div>
      </div>
      <div className={styles.preferenceItem}>
        <label htmlFor="topGearCruiseMph">
          Top Gear Cruise
          <span className={ui.tooltipTarget}>
            ❓
            <span className={ui.tooltip}>
              If this is a street-driven car, you probably have a speed you like to go on the highway. If you do, put it here. It will be highlighted in green for you below.
            </span>
          </span>
        </label>
        <div className={styles.preferenceItemContent}>
          <input
            id="topGearCruiseMphCheckbox"
            type="checkbox"
            checked={topGearCruiseMph !== null}
            onChange={(e) =>
              setTopGearCruiseMph(e.target.checked ? 77 : null)
            }
          />
          <NumericInput id="topGearCruiseMph" value={topGearCruiseMph ?? 0} onChange={setTopGearCruiseMph} min={10} max={200} step={1}
                        size={7} unitLabel="mph" disabled={topGearCruiseMph === null}/>
        </div>
      </div>
      <div className={styles.preferenceItem}>
        <label htmlFor="avoidRpm">
          Avoid RPM
          <span className={ui.tooltipTarget}>
            ❓
            <span className={ui.tooltip}>
              Maybe your exhaust drones at a certain RPM, or something in your interior resonates, or whatever. If there&apos;s an RPM you&apos;d like to avoid, put it here. It will be highlighted in red for you below.
            </span>
          </span>
        </label>
        <div className={styles.preferenceItemContent}>
          <input
            id="avoidRpmCheckbox"
            type="checkbox"
            checked={avoidRpm !== null}
            onChange={(e) => setAvoidRpm(e.target.checked ? 2000 : null)}
          />
          <NumericInput id="avoidRpm" value={avoidRpm ?? 0} onChange={setAvoidRpm} min={500} max={8000} step={100}
                        size={7} unitLabel="rpm" disabled={avoidRpm === null}/>
        </div>
      </div>
      <fieldset className={styles.preferenceItem}>
        <legend>Render as</legend>
        <div className={styles.preferenceItemContent}>
          <ToggleSwitch id={renderMode} checked={renderMode === "table"} onChange={(e) => setRenderMode(e.target.checked ? "table" : "graph")} checkedLabel="Table" uncheckedLabel="Graph" />
        </div>
      </fieldset>
    </div>
  );
}
