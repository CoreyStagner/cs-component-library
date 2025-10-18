import React, { forwardRef, InputHTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import { useId } from '../../hooks/useId';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Label text for the checkbox */
  label?: string;
  /** Size of the checkbox */
  size?: 'sm' | 'md' | 'lg';
  /** Indeterminate state */
  indeterminate?: boolean;
  /** Error state */
  error?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      size = 'md',
      indeterminate = false,
      error = false,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId('checkbox');
    const checkboxId = id || generatedId;

    return (
      <div className={classNames('cs-checkbox-wrapper', className)}>
        <div className="cs-checkbox-container">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className={classNames(
              'cs-checkbox',
              `cs-checkbox--${size}`,
              error && 'cs-checkbox--error'
            )}
            disabled={disabled}
            aria-invalid={error}
            data-indeterminate={indeterminate}
            {...props}
          />
          <span
            className={classNames(
              'cs-checkbox-box',
              `cs-checkbox-box--${size}`,
              error && 'cs-checkbox-box--error',
              disabled && 'cs-checkbox-box--disabled'
            )}
            aria-hidden="true"
          >
            {indeterminate ? (
              <svg className="cs-checkbox-icon" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 12h12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg className="cs-checkbox-icon" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
        </div>
        {label && (
          <label htmlFor={checkboxId} className="cs-checkbox-label">
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
