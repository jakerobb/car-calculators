import React, {useEffect, useState} from 'react';
import styles from './numeric-input.module.css';

type NumericInputProps = {
  id: string;
  value: number;
  onChange: (val: number) => void;
  unitLabel?: string;
  min?: number;
  max?: number;
  step?: number;
  decimalPlaces?: number;
  size?: number;
  className?: string;
  disabled?: boolean;
};

function NumericInput({id, value, onChange, unitLabel, min, max, step = 1, decimalPlaces = 0, size = 20, className, disabled = false}: NumericInputProps) {
  const [raw, setRaw] = useState(value.toString());
  const [hasFocus, setHasFocus] = useState(false);

  const scale = Math.pow(10, decimalPlaces);

  if (!Number.isInteger(step * scale)) {
    throw new Error(
      `NumericInput configuration error: step=${step} is not compatible with decimalPlaces=${decimalPlaces}. ` +
      `Step must align with the decimal precision (e.g. 0.01 for decimalPlaces=2).`
    );
  }

  useEffect(() => {
    if (!hasFocus) {
      const formatted = isNaN(value)
        ? ''
        : (Math.round(value * scale) / scale).toFixed(decimalPlaces);
      setRaw(formatted);
    }
  }, [value, decimalPlaces, hasFocus, scale]);

  const pattern = new RegExp(
    `^\\d*${decimalPlaces > 0 ? `(\\.\\d{0,${decimalPlaces}})?` : ''}$`
  );

  const handleBlur = () => {
    let num: number;
    if (decimalPlaces == 0) {
      num = parseInt(raw);
    } else {
      num = parseFloat(raw);
    }
    const formatted = isNaN(num) ? '0' : (Math.round(num * scale) / scale).toFixed(decimalPlaces);
    if (raw !== formatted) {
      setRaw(formatted);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (pattern.test(val)) {
      setRaw(val);
      onChange(parseFloat(val));
    }
  };

  const input = <input
    id={id}
    type="number"
    value={raw}
    onChange={handleChange}
    onFocus={() => setHasFocus(true)}
    onBlur={() => {
      setHasFocus(false);
      handleBlur();
    }}
    inputMode={decimalPlaces === 0 ? "numeric" : "decimal"}
    min={min}
    max={max}
    step={step}
    style={{width: `${size}ch`}}
    className={className}
    disabled={disabled}
  />;

  if (unitLabel) {
    return (
      <span className={styles.numericInput}>
        {input}
        <span>{unitLabel}</span>
      </span>
    );
  } else {
    return (
      <span className={styles.numericInput}>
        {input}
      </span>
    );
  }
}

export default NumericInput;
