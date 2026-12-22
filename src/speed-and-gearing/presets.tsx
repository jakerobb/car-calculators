import React, {useEffect} from "react";
import styles from "./style.module.css";
import {CarSpec} from "./lib/car-spec";
import {useCarSpec} from "./car-spec-context";
import ui from "@/shared/ui.module.css";

type PresetsProps = {
  id: string;
  index: number;
}

export default function Presets({index}: PresetsProps) {
  const {carSpec, recompute, version} = useCarSpec();
  const [selectedPreset, setSelectedPreset] = React.useState("");

  useEffect(() => {
    const match = Object.entries(CarSpec.presets).find(([_name, preset]) =>
      carSpec.equals(preset)
    );
    setSelectedPreset(match?.[0] || "");
  }, [carSpec, version]);

  return (
    <div className={styles.inputSection}>
      <label htmlFor={`carPresets${index}`} className={styles.inputLabel}>Presets</label>
      {/* todo make the tooltip show up next to the heading */}
      {/* todo show the tooltips for the other sections */}
      <span className={ui.tooltipTarget}>
        ❓
        <span className={ui.tooltip}>
          Want your car added to the presets? Email me and ask nicely, or submit a pull request.
          Specify as much detail as you can so I can get it right. You might need to do a bit of
          legwork to find my email address. 🙂
        </span>
      </span>
      <select
        id={`carPresets${index}`}
        value={selectedPreset}
        onChange={(e) => {
          setSelectedPreset(e.target.value);
          carSpec.applyPreset(e.target.value);
          recompute();
        }}
      >
        <option value="">Select a preset to prepopulate vehicle data</option>
        {Object.entries(CarSpec.presets).map(([key]) => (
          <option key={key} value={key}>{key}</option>
        ))}

      </select>
    </div>
  )
}
