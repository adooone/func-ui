import {
  type ChangeEvent,
  type TextareaHTMLAttributes,
  forwardRef,
  useCallback,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
} from 'react';
import { cn } from '../../utils/style-helpers';
import styles from './textarea.module.scss';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: 'sm' | 'md';
  bare?: boolean;
  autoGrow?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    helperText,
    error,
    size = 'md',
    bare = false,
    autoGrow = false,
    id,
    className,
    onChange,
    value,
    ...props
  },
  ref,
) {
  const uid = useId();
  const innerRef = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => innerRef.current as HTMLTextAreaElement);

  const grow = useCallback(() => {
    const node = innerRef.current;
    if (!autoGrow || !node) return;
    node.style.height = 'auto';
    node.style.height = `${node.scrollHeight}px`;
  }, [autoGrow]);

  useLayoutEffect(grow);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(event);
    grow();
  };

  const inputId = id ?? `fui-textarea-${uid}`;
  const messageId = `fui-textarea-message-${uid}`;
  const invalid = error != null;
  const message = invalid ? error : helperText;

  return (
    <div className={cn(styles.field, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        ref={innerRef}
        id={inputId}
        className={cn(
          styles.textarea,
          styles[size],
          bare && styles.bare,
          autoGrow && styles.autoGrow,
          invalid && styles.invalid,
        )}
        value={value}
        onChange={handleChange}
        aria-invalid={invalid || undefined}
        aria-describedby={message != null ? messageId : undefined}
        {...props}
      />
      {message != null && (
        <p id={messageId} className={cn(styles.message, invalid && styles.error)}>
          {message}
        </p>
      )}
    </div>
  );
});
