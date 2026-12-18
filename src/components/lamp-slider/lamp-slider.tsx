import { type InputHTMLAttributes, forwardRef } from 'react';
import type { LampSize, LampTone } from '../../types/lamp';
import { cn } from '../../utils/style-helpers';
import { LampMeter } from '../lamp-meter';
import styles from './lamp-slider.module.scss';

export interface LampSliderProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'onChange' | 'type' | 'value' | 'defaultValue' | 'size'
  > {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  tone?: LampTone;
  size?: LampSize;
  lampCount?: number;
}

export const LampSlider = forwardRef<HTMLInputElement, LampSliderProps>(function LampSlider(
  {
    value,
    onChange,
    label,
    min = 0,
    max = 100,
    step = 1,
    tone = 'green',
    size = 'md',
    lampCount = 10,
    className,
    disabled,
    ...props
  },
  ref,
) {
  const span = max - min;
  const clamped = Math.max(min, Math.min(value, max));

  return (
    <span className={cn(styles.lampSlider, disabled && styles.disabled, className)}>
      <LampMeter
        aria-hidden="true"
        value={span > 0 ? clamped - min : 0}
        max={span > 0 ? span : 1}
        tone={tone}
        size={size}
        lampCount={lampCount}
        className={styles.meter}
      />
      <input
        ref={ref}
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamped}
        disabled={disabled}
        aria-label={label}
        className={styles.input}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        {...props}
      />
    </span>
  );
});
