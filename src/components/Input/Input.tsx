import React, { forwardRef, InputHTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import { useId } from '../../hooks/useId';
import './Input.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text for the input */
  label?: string;
  /** Helper text displayed below the input */
  helperText?: string;
  /** Error message - also sets error state */
  error?: string;
  /** Size of the input */
  size?: 'sm' | 'md' | 'lg';
  /** Full width input */
  fullWidth?: boolean;
  /** Icon to display at the start */
  startAdornment?: React.ReactNode;
  /** Icon to display at the end */
  endAdornment?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      size = 'md',
      fullWidth = false,
      startAdornment,
      endAdornment,
      className,
      id,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId('input');
    const inputId = id || generatedId;
    const hasError = Boolean(error);
    const helpTextId = `${inputId}-help`;
    const errorId = `${inputId}-error`;

    return (
      <div
        className={classNames(
          'cs-input-wrapper',
          fullWidth && 'cs-input-wrapper--full-width',
          className
        )}
      >
        {label && (
          <label htmlFor={inputId} className="cs-input-label">
            {label}
            {required && <span className="cs-input-required" aria-label="required">*</span>}
          </label>
        )}
        <div
          className={classNames(
            'cs-input-container',
            `cs-input-container--${size}`,
            hasError && 'cs-input-container--error',
            disabled && 'cs-input-container--disabled'
          )}
        >
          {startAdornment && (
            <span className="cs-input-adornment cs-input-adornment--start" aria-hidden="true">
              {startAdornment}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={classNames(
              'cs-input',
              startAdornment && 'cs-input--has-start',
              endAdornment && 'cs-input--has-end'
            )}
            disabled={disabled}
            required={required}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? errorId : helperText ? helpTextId : undefined
            }
            {...props}
          />
          {endAdornment && (
            <span className="cs-input-adornment cs-input-adornment--end" aria-hidden="true">
              {endAdornment}
            </span>
          )}
        </div>
        {error && (
          <p id={errorId} className="cs-input-error" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helpTextId} className="cs-input-helper">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
