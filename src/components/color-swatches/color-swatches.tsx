import { cn } from '../../utils/style-helpers';
import styles from './color-swatches.module.scss';

export interface ColorSwatchOption {
  value: string | null;
  label: string;
  color?: string;
}

export interface ColorSwatchesProps {
  options: ColorSwatchOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  label?: string;
  className?: string;
}

export function ColorSwatches({ options, value, onChange, label, className }: ColorSwatchesProps) {
  return (
    <fieldset aria-label={label} className={cn(styles.swatches, className)}>
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <button
            key={option.value ?? 'none'}
            type="button"
            aria-pressed={selected}
            aria-label={option.color ? option.label : undefined}
            onClick={() => onChange(option.value)}
            className={cn(option.color ? styles.swatch : styles.word, selected && styles.selected)}
            style={option.color ? { backgroundColor: option.color } : undefined}
          >
            {option.color ? null : option.label}
          </button>
        );
      })}
    </fieldset>
  );
}
