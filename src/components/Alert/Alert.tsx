import React, { forwardRef, HTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import './Alert.css';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Severity/variant of the alert */
  variant?: 'info' | 'success' | 'warning' | 'error';
  /** Title of the alert */
  title?: string;
  /** Whether the alert can be closed */
  closable?: boolean;
  /** Callback when close button is clicked */
  onClose?: () => void;
  /** Icon to display */
  icon?: React.ReactNode;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      children,
      variant = 'info',
      title,
      closable = false,
      onClose,
      icon,
      className,
      role = 'alert',
      ...props
    },
    ref
  ) => {
    const defaultIcons = {
      info: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <path d="M12 16v-4M12 8h.01" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      success: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 4L12 14.01l-3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      warning: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 9v4M12 17h.01" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      error: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <path d="M15 9l-6 6M9 9l6 6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    };

    const displayIcon = icon !== undefined ? icon : defaultIcons[variant];

    return (
      <div
        ref={ref}
        role={role}
        className={classNames('cs-alert', `cs-alert--${variant}`, className)}
        {...props}
      >
        {displayIcon && (
          <div className="cs-alert__icon" aria-hidden="true">
            {displayIcon}
          </div>
        )}
        <div className="cs-alert__content">
          {title && <div className="cs-alert__title">{title}</div>}
          <div className="cs-alert__message">{children}</div>
        </div>
        {closable && (
          <button
            type="button"
            className="cs-alert__close"
            onClick={onClose}
            aria-label="Close alert"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = 'Alert';
