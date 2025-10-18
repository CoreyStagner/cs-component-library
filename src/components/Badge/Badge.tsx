import React, { forwardRef, HTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import './Badge.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Variant of the badge */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  /** Size of the badge */
  size?: 'sm' | 'md' | 'lg';
  /** Rounded pill shape */
  pill?: boolean;
  /** Dot variant (small circular badge) */
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      pill = false,
      dot = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={classNames(
          'cs-badge',
          `cs-badge--${variant}`,
          `cs-badge--${size}`,
          pill && 'cs-badge--pill',
          dot && 'cs-badge--dot',
          className
        )}
        {...props}
      >
        {!dot && children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
