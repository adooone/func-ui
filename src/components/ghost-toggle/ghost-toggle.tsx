import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/style-helpers';
import styles from './ghost-toggle.module.scss';

export interface GhostToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean;
}

export const GhostToggle = forwardRef<HTMLButtonElement, GhostToggleProps>(function GhostToggle(
  { pressed, className, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={pressed}
      className={cn(styles.ghostToggle, pressed && styles.pressed, className)}
      {...props}
    />
  );
});
