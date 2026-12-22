import React, {useEffect, useState} from 'react';
import styles from "./style.module.css";
import NumericInput from "@/shared/numeric-input";
import Card from "@/shared/card";
import ToggleSwitch from "@/shared/toggle-switch";
import ui from "@/shared/ui.module.css";

type TrackFuelEconomyInput = {
  lapLength: number;
  lapDurationMinutes: number;
  lapDurationSeconds: number;
  sessionDurationHours: number;
  sessionDurationMinutes: number;
  sessionDurationSeconds: number;
  sessionsPerEvent: number;
  averageFuelEconomy: number;
  tankSize: number;
  fuelCost: number;
};

type TrackFuelEconomyResult = {
  totalLapDurationSeconds: number;
  totalSessionDurationSeconds: number;
  lapsPerSession: number;
  distancePerSession: number;
  sessionConsumption: number;
  sessionsPerTank: number;
  sessionFuelRemaining: number;
  sessionCost: number;
  totalFuelUsed: number;
  totalFuelCost: number;
  additionalFuelNeeded: number;
};

const currencyMap: Record<string, { symbol: string; label: string; selectionLabel: string }> = {
  USD: { symbol: '$', label: 'dollars', selectionLabel: 'Dollars (US/CA/AU)' },
  GBP: { symbol: '£', label: 'pounds', selectionLabel: 'Pounds' },
  EUR: { symbol: '€', label: 'euros', selectionLabel: 'Euros' },
};

export default function TrackFuelEconomy() {
  const [useImperial, setUseMetric] = useState(false);
  const [currency, setCurrency] = useState('USD');

  const [input, setInput] = useState<TrackFuelEconomyInput>({
    lapLength: 2.0,
    lapDurationMinutes: 1,
    lapDurationSeconds: 35,
    sessionDurationHours: 0,
    sessionDurationMinutes: 20,
    sessionDurationSeconds: 0,
    sessionsPerEvent: 6,
    averageFuelEconomy: 4.5,
    tankSize: 16.8,
    fuelCost: 3.499,
  });

  const [result, setResult] = useState<TrackFuelEconomyResult>({
    totalLapDurationSeconds: 0,
    totalSessionDurationSeconds: 0,
    lapsPerSession: 0,
    distancePerSession: 0,
    sessionConsumption: 0,
    sessionsPerTank: 0,
    sessionFuelRemaining: 0,
    sessionCost: 0,
    totalFuelUsed: 0,
    totalFuelCost: 0,
    additionalFuelNeeded: 0,
  });

  useEffect(() => {
    const totalLapDurationSeconds = input.lapDurationMinutes * 60 + input.lapDurationSeconds;
    const totalSessionDurationSeconds =
      input.sessionDurationHours * 3600 +
      input.sessionDurationMinutes * 60 +
      input.sessionDurationSeconds;
    const lapsPerSession = totalLapDurationSeconds > 0 ? totalSessionDurationSeconds / totalLapDurationSeconds : 0;

    let sessionConsumption: number;

    const distancePerSession = lapsPerSession * input.lapLength; // kilometers

    if (useImperial) {
      // averageFuelEconomy is L/100km, so fuel used = (L/100km) * km / 100
      sessionConsumption = input.averageFuelEconomy > 0 ? (distancePerSession * input.averageFuelEconomy) / 100 : 0; // liters
    } else {
      // averageFuelEconomy is mpg, so fuel used = miles / mpg
      sessionConsumption = input.averageFuelEconomy > 0 ? distancePerSession / input.averageFuelEconomy : 0; // gallons
    }
    const sessionsPerTank = sessionConsumption > 0 ? Math.floor(input.tankSize / sessionConsumption) : 0;
    const sessionFuelRemaining = sessionConsumption > 0 ? ((input.tankSize / sessionConsumption) - sessionsPerTank) * sessionConsumption : 0;

    const additionalFuelNeeded = Math.max(0, sessionConsumption * input.sessionsPerEvent - input.tankSize);

    const sessionCost = sessionConsumption * input.fuelCost;
    const totalFuelUsed = sessionConsumption * input.sessionsPerEvent;
    const totalFuelCost = totalFuelUsed * input.fuelCost;

    setResult({
      totalLapDurationSeconds,
      totalSessionDurationSeconds,
      lapsPerSession,
      distancePerSession,
      sessionConsumption,
      sessionsPerTank,
      sessionFuelRemaining,
      sessionCost,
      totalFuelUsed,
      totalFuelCost,
      additionalFuelNeeded,
    });
  }, [input, useImperial]);

  function updateInput(field: keyof TrackFuelEconomyInput, value: number) {
    setInput((prev) => {
      const normalized = isNaN(value) ? 0 : value;
      if (prev[field] === normalized) return prev;
      return {...prev, [field]: normalized};
    });
  }

  function updateInputFor(field: keyof TrackFuelEconomyInput): (value: number) => void {
    return updateInput.bind(null, field);
  }

  function updateMetric(e: React.ChangeEvent<HTMLInputElement>) {
    const useMetricNext = e.target.checked;
    setInput((prev) => {
      const lapLengthNext = useMetricNext
        ? prev.lapLength * 1.60934
        : prev.lapLength / 1.60934;
      const tankSizeNext = useMetricNext
        ? prev.tankSize * 3.78541
        : prev.tankSize / 3.78541;
      const averageFuelEconomyNext = useMetricNext
        ? prev.averageFuelEconomy > 0 ? 235.215 / prev.averageFuelEconomy : 0
        : prev.averageFuelEconomy > 0 ? 235.215 / prev.averageFuelEconomy : 0;
      const fuelCostNext = useMetricNext
        ? prev.fuelCost / 3.78541
        : prev.fuelCost * 3.78541;

      return {
        ...prev,
        lapLength: lapLengthNext,
        tankSize: tankSizeNext,
        averageFuelEconomy: averageFuelEconomyNext,
        fuelCost: fuelCostNext,
      };
    });
    setUseMetric(useMetricNext);
  }

  const currencySymbol = currencyMap[currency]?.symbol || '$';
  const currencyLabel = currencyMap[currency]?.label || 'dollars';

  return (
    <div className={styles.trackFuelEconomy}>
      <p>
        This calculator helps you make a rough estimate of the fuel you&apos;ll need for a track day and how much it
        will cost you.
      </p>

      <div className={styles.settings}>
        <label className={ui.checkboxLabel}>
          Units:&nbsp;
          <ToggleSwitch id="useImperial"
            checked={useImperial}
            onChange={updateMetric}
            checkedLabel="Metric"
            uncheckedLabel="Imperial"
          />
        </label>
        <label>
          Currency:&nbsp;
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {Object.entries(currencyMap).map(([code, {selectionLabel }]) => (
              <option key={code} value={code}>{selectionLabel}</option>
            ))}
          </select>
        </label>
      </div>

      <div className={ui.cards}>
        <Card title="Inputs">
          <table className={styles.inputs}>
          <tbody>
            <tr>
              <th className={styles.inputLabel}>{useImperial ? "Lap length (km)" : "Lap length (miles)"}</th>
              <td className={styles.inputData}>
                <NumericInput
                  id="lapLength"
                  value={input.lapLength}
                  unitLabel={useImperial ? " km" : " miles"}
                  decimalPlaces={2}
                  onChange={updateInputFor("lapLength")}
                  min={0.01}
                  max={999.99}
                  step={0.01}
                  size={6}
                />
              </td>
            </tr>
            <tr>
              <th className={styles.inputLabel}>Lap duration</th>
              <td className={styles.inputData}>
                <NumericInput id="lapDurationMinutes" value={input.lapDurationMinutes} unitLabel="m "
                              onChange={updateInputFor("lapDurationMinutes")} size={5} min={0} max={999}/>
                <NumericInput id="lapDurationSeconds" value={input.lapDurationSeconds} unitLabel="s "
                              onChange={updateInputFor("lapDurationSeconds")} size={5} min={0} max={59}/>
              </td>
            </tr>
            <tr>
              <th className={styles.inputLabel}>Session duration</th>
              <td className={styles.inputData}>
                <NumericInput id="sessionDurationHours" value={input.sessionDurationHours} unitLabel="h "
                              onChange={updateInputFor("sessionDurationHours")} min={0} max={99} size={4}/>
                <NumericInput id="sessionDurationMinutes" value={input.sessionDurationMinutes}
                              onChange={updateInputFor("sessionDurationMinutes")}
                              unitLabel="m " min={0} max={59} size={5}/>
                <NumericInput id="sessionDurationSeconds" value={input.sessionDurationSeconds} unitLabel="s "
                              onChange={updateInputFor("sessionDurationSeconds")} min={0} max={59} size={5}/>
              </td>
            </tr>
            <tr>
              <th className={styles.inputLabel}>Sessions per event</th>
              <td className={styles.inputData}>
                <NumericInput id="sessionsPerEvent" value={input.sessionsPerEvent} unitLabel="sessions"
                              onChange={updateInputFor("sessionsPerEvent")} min={1} max={99} size={5}/>
              </td>
            </tr>
            <tr>
              <th className={styles.inputLabel}>{useImperial ? "Average economy (L/100km)" : "Average economy (mpg)"}</th>
              <td className={styles.inputData}>
                <NumericInput id="averageFuelEconomy" value={input.averageFuelEconomy} unitLabel={useImperial ? "L/100km" : "mpg"}
                              onChange={updateInputFor("averageFuelEconomy")}
                              decimalPlaces={2} min={0.01} max={999.99} step={0.01} size={8}/>
              </td>
            </tr>
            <tr>
              <th className={styles.inputLabel}>Tank size ({useImperial ? "liters" : "gallons"})</th>
              <td className={styles.inputData}>
                <NumericInput id="tankSize" value={input.tankSize} unitLabel={useImperial ? "liters" : "gallons"}
                              onChange={updateInputFor("tankSize")}
                              decimalPlaces={2} min={0.01} max={999.99} step={0.01} size={8}/>
              </td>
            </tr>
            <tr>
              <th className={styles.inputLabel}>Fuel cost</th>
              <td className={styles.inputData}>
                <NumericInput id="fuelCost" value={input.fuelCost} unitLabel={`${currencyLabel} per ${useImperial ? 'liter' : 'gallon'}`}
                              onChange={updateInputFor("fuelCost")}
                              decimalPlaces={3} min={0.001} max={999.999} step={0.001} size={8}/>
              </td>
            </tr>
            </tbody>
          </table>
        </Card>
        <Card title="Outputs">
          <table className={styles.outputs}>
            <tbody>
            <tr>
              <th>Laps per session</th>
              <td>{result.lapsPerSession.toFixed(2)} laps</td>
            </tr>
            <tr>
              <th>{useImperial ? "Kilometers per session" : "Miles per session"}</th>
              <td>{result.distancePerSession.toFixed(2)} {useImperial ? "km" : "miles"}</td>
            </tr>
            <tr>
              <th>Session consumption</th>
              <td>{result.sessionConsumption.toFixed(2)} {useImperial ? "liters" : "gallons"}</td>
            </tr>
            <tr>
              <th>Cost per session</th>
              <td>{currencySymbol}{result.sessionCost.toFixed(2)}</td>
            </tr>
            <tr>
              <th>Sessions per tank</th>
              <td>
                {result.sessionsPerTank} sessions, with {result.sessionFuelRemaining.toFixed(2)} {useImperial ? "liters" : "gallons"} remaining
              </td>
            </tr>
            <tr>
              <th>Total fuel consumption</th>
              <td>{result.totalFuelUsed.toFixed(2)} {useImperial ? "liters" : "gallons"}</td>
            </tr>
            <tr>
              <th>Total fuel cost</th>
              <td>{currencySymbol}{result.totalFuelCost.toFixed(2)}</td>
            </tr>
            <tr>
              <th>Additional fuel needed</th>
              <td>
                {result.additionalFuelNeeded > 0
                  ? `${result.additionalFuelNeeded.toFixed(2)} ${useImperial ? "liters" : "gallons"}`
                  : 'None!'}
              </td>
            </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
