import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant of the button */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  /** Size of the button */
  size?: 'sm' | 'md' | 'lg';
  /** Full width button */
  fullWidth?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Icon to display before children */
  startIcon?: React.ReactNode;
  /** Icon to display after children */
  endIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled = false,
      startIcon,
      endIcon,
      className,
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={classNames(
          'cs-button',
          `cs-button--${variant}`,
          `cs-button--${size}`,
          fullWidth && 'cs-button--full-width',
          loading && 'cs-button--loading',
          className
        )}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <span className="cs-button__spinner" aria-hidden="true">
            <svg className="cs-button__spinner-icon" viewBox="0 0 24 24">
              <circle
                className="cs-button__spinner-circle"
                cx="12"
                cy="12"
                r="10"
                fill="none"
                strokeWidth="3"
              />
            </svg>
          </span>
        )}
        {!loading && startIcon && (
          <span className="cs-button__icon cs-button__icon--start" aria-hidden="true">
            {startIcon}
          </span>
        )}
        <span className={classNames('cs-button__content', loading && 'cs-button__content--loading')}>
          {children}
        </span>
        {!loading && endIcon && (
          <span className="cs-button__icon cs-button__icon--end" aria-hidden="true">
            {endIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
