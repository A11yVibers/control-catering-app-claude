import type { ChangeEvent } from 'react';

interface QuantityStepperProps {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export function QuantityStepper({ id, label, value, min = 0, max = 30, onChange }: QuantityStepperProps) {
  const decrement = () => onChange(Math.max(min, value - 1));
  const increment = () => onChange(Math.min(max, value + 1));

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    if (Number.isNaN(next)) return;
    onChange(Math.min(max, Math.max(min, next)));
  };

  return (
    <div className="quantity-stepper">
      <button type="button" onClick={decrement} disabled={value <= min} aria-label={`Decrease quantity of ${label}`}>
        <span aria-hidden="true">−</span>
      </button>
      <label htmlFor={id} className="visually-hidden">
        Quantity of {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        value={value}
        min={min}
        max={max}
        onChange={handleInput}
      />
      <button type="button" onClick={increment} disabled={value >= max} aria-label={`Increase quantity of ${label}`}>
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
