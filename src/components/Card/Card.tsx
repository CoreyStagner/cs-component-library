import React, { forwardRef, HTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Elevation level for shadow */
  elevation?: 0 | 1 | 2 | 3 | 4;
  /** Whether card has hover effect */
  hoverable?: boolean;
  /** Padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      elevation = 1,
      hoverable = false,
      padding = 'md',
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={classNames(
          'cs-card',
          `cs-card--elevation-${elevation}`,
          `cs-card--padding-${padding}`,
          hoverable && 'cs-card--hoverable',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

// Card Header subcomponent
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ title, subtitle, action, className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={classNames('cs-card-header', className)} {...props}>
        <div className="cs-card-header__content">
          {title && <div className="cs-card-header__title">{title}</div>}
          {subtitle && <div className="cs-card-header__subtitle">{subtitle}</div>}
          {children}
        </div>
        {action && <div className="cs-card-header__action">{action}</div>}
      </div>
    );
  }
);

CardHeader.displayName = 'CardHeader';

// Card Content subcomponent
export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={classNames('cs-card-content', className)} {...props} />;
  }
);

CardContent.displayName = 'CardContent';

// Card Footer subcomponent
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={classNames('cs-card-footer', className)} {...props} />;
  }
);

CardFooter.displayName = 'CardFooter';
