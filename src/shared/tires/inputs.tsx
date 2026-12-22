import styles from "@/speed-and-gearing/style.module.css";
import NumericInput from "@/shared/numeric-input";
import {SpeedRating, SpeedRatingSymbol} from "@/lib/speed-rating";
import {TireSpec, TireSpecType} from "@/lib/tire-spec";

type Props = {
  id: string,
  index: number,
  tireSpec: TireSpec,
  setTireSpec: (tireSpec: TireSpec) => void,
  recompute: () => void,
  showSpeedRating?: boolean | undefined
}

export default function TireInputs({index, tireSpec, setTireSpec, recompute, showSpeedRating}: Props) {
  return (
    <>
      <span className={styles.inputField}>
        <label htmlFor={`specType${index}`}>
          Spec Type
        </label>
        <select
          id={`specType${index}`}
          className={styles.specType}
          value={tireSpec.specType}
          onChange={(e) => {
            const newSpecType = e.target.value as TireSpecType;
            const defaults = TireSpec.defaults[newSpecType];
            setTireSpec(TireSpec.copy(tireSpec, {
              specType: newSpecType,
              ...defaults,
            } as TireSpec));
            recompute();
          }}
        >
          <option value="passengerCarStandard">Passenger car standard (e.g. 275/40R17)</option>
          <option value="metricMeasurements">Metric (e.g. 275/645R17)</option>
          <option value="inchMeasurements">Inch (e.g. 31/10.5R15)</option>
        </select>
      </span>
      {tireSpec.specType === 'passengerCarStandard' && (
        <div>
          <NumericInput id={`sectionWidthMillimeters${index}`}
                        value={tireSpec.sectionWidthMillimeters || 0}
                        onChange={v => {
                          setTireSpec(TireSpec.copy(tireSpec, {sectionWidthMillimeters: v}));
                          recompute();
                        }}
                        unitLabel="/ "
                        min={135}
                        max={415}
                        step={10}
                        decimalPlaces={0}
                        size={5}/>
          <NumericInput id={`profileHeightPercentage${index}`}
                        value={tireSpec.profileHeightPercentage || 0}
                        onChange={v => {
                          setTireSpec(TireSpec.copy(tireSpec, {profileHeightPercentage: v}));
                          recompute();
                        }}
                        unitLabel="R "
                        min={10}
                        max={90}
                        step={5}
                        decimalPlaces={0}
                        size={4}/>
          <NumericInput id={`wheelDiameterInches${index}`} value={tireSpec.wheelDiameterInches} onChange={v => {
            setTireSpec(TireSpec.copy(tireSpec, {wheelDiameterInches: v}));
            recompute();
          }} min={13} max={30} step={1} decimalPlaces={0} size={4}/>
        </div>
      )}
      {tireSpec.specType === 'metricMeasurements' && (
        <div>
          <NumericInput id={`sectionWidthMillimeters${index}`}
                        value={tireSpec.sectionWidthMillimeters || 0}
                        onChange={v => {
                          setTireSpec(TireSpec.copy(tireSpec, {sectionWidthMillimeters: v}));
                          recompute();
                        }}
                        unitLabel="/"
                        min={135}
                        max={415}
                        step={5}
                        decimalPlaces={0}
                        size={5}/>
          <NumericInput id={`tireDiameterMillimeters${index}`}
                        value={tireSpec.tireDiameterMillimeters || 0}
                        onChange={v => {
                          setTireSpec(TireSpec.copy(tireSpec, {tireDiameterMillimeters: v}));
                          recompute();
                        }}
                        unitLabel="R"
                        min={100}
                        max={1000}
                        step={5}
                        decimalPlaces={0}
                        size={5}/>
          <NumericInput id={`wheelDiameterInches${index}`} value={tireSpec.wheelDiameterInches} onChange={v => {
            setTireSpec(TireSpec.copy(tireSpec, {wheelDiameterInches: v}));
            recompute();
          }} min={13} max={30} step={1} decimalPlaces={0} size={4}/>
        </div>
      )}
      {tireSpec.specType === 'inchMeasurements' && (
        <div>
          <NumericInput id={`tireDiameterInches${index}`} value={tireSpec.tireDiameterInches || 0} onChange={v => {
            setTireSpec(TireSpec.copy(tireSpec, {tireDiameterInches: v}));
            recompute();
          }} unitLabel="/" min={4} max={60} step={0.5} decimalPlaces={2} size={6}/>
          <NumericInput id={`sectionWidthInches${index}`} value={tireSpec.sectionWidthInches || 0} onChange={v => {
            setTireSpec(TireSpec.copy(tireSpec, {sectionWidthInches: v}));
            recompute();
          }} unitLabel="R" min={4} max={16} step={0.5} decimalPlaces={2} size={6}/>
          <NumericInput id={`wheelDiameterInches${index}`} value={tireSpec.wheelDiameterInches} onChange={v => {
            setTireSpec(TireSpec.copy(tireSpec, {wheelDiameterInches: v}));
            recompute();
          }} min={13} max={30} step={1} decimalPlaces={0} size={4}/>
        </div>
      )}
      {showSpeedRating !== false ? (
        <label>
          Speed Rating
          <select
            value={tireSpec.speedRatingSymbol}
            onChange={(e) => {
              setTireSpec(TireSpec.copy(tireSpec, {speedRatingSymbol: e.target.value as SpeedRatingSymbol}));
              recompute();
            }}
          >
            {SpeedRating.all.map((sr) => (
              <option key={sr.symbol} value={sr.symbol}>
                {sr.symbol} ({sr.maxMph}
                {sr.plus ? '+' : ''} mph)
              </option>
            ))}
          </select>
        </label>
      ) : null}
    </>
  );
}
