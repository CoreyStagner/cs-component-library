import React, { forwardRef, HTMLAttributes, CSSProperties } from 'react';
import { classNames } from '../../utils/classNames';
import './Container.css';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Layout mode: flexbox or grid */
  display?: 'flex' | 'grid' | 'block';

  // === Flexbox Properties ===
  /** Flex direction */
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  /** Justify content (main axis) */
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  /** Align items (cross axis) */
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch';
  /** Flex wrap */
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  /** Gap between items (using spacing tokens: 0-32) */
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32;

  // === Grid Properties ===
  /** Grid template columns (e.g., 'repeat(3, 1fr)', '200px 1fr', etc.) */
  gridTemplateColumns?: string;
  /** Grid template rows */
  gridTemplateRows?: string;
  /** Grid template areas */
  gridTemplateAreas?: string;
  /** Grid auto columns */
  gridAutoColumns?: string;
  /** Grid auto rows */
  gridAutoRows?: string;
  /** Grid auto flow */
  gridAutoFlow?: 'row' | 'column' | 'row dense' | 'column dense';

  // === Common Layout Properties ===
  /** Maximum width constraint */
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'none' | string;
  /** Padding (using spacing tokens) */
  padding?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32;
  /** Margin (using spacing tokens) */
  margin?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32 | 'auto';
  /** Center horizontally with margin auto */
  centerX?: boolean;
  /** Full width */
  fullWidth?: boolean;
  /** Full height */
  fullHeight?: boolean;

  /** HTML element to render as */
  as?: 'div' | 'main' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'nav';
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      children,
      display = 'block',

      // Flexbox props
      flexDirection = 'row',
      justifyContent,
      alignItems,
      flexWrap,
      gap,

      // Grid props
      gridTemplateColumns,
      gridTemplateRows,
      gridTemplateAreas,
      gridAutoColumns,
      gridAutoRows,
      gridAutoFlow,

      // Common props
      maxWidth,
      padding,
      margin,
      centerX = false,
      fullWidth = false,
      fullHeight = false,

      as: Component = 'div',
      className,
      style,
      ...props
    },
    ref
  ) => {
    // Build inline styles for properties that need dynamic values
    const inlineStyles: CSSProperties = {
      ...style,
    };

    // Grid-specific inline styles
    if (display === 'grid') {
      if (gridTemplateColumns) inlineStyles.gridTemplateColumns = gridTemplateColumns;
      if (gridTemplateRows) inlineStyles.gridTemplateRows = gridTemplateRows;
      if (gridTemplateAreas) inlineStyles.gridTemplateAreas = gridTemplateAreas;
      if (gridAutoColumns) inlineStyles.gridAutoColumns = gridAutoColumns;
      if (gridAutoRows) inlineStyles.gridAutoRows = gridAutoRows;
    }

    // Handle custom maxWidth strings
    if (maxWidth && !['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full', 'none'].includes(maxWidth)) {
      inlineStyles.maxWidth = maxWidth;
    }

    return (
      <Component
        ref={ref}
        className={classNames(
          'cs-container',
          // Display mode
          display === 'flex' && 'cs-container--flex',
          display === 'grid' && 'cs-container--grid',

          // Flexbox classes
          display === 'flex' && flexDirection && `cs-container--flex-${flexDirection}`,
          display === 'flex' && justifyContent && `cs-container--justify-${justifyContent}`,
          display === 'flex' && alignItems && `cs-container--align-${alignItems}`,
          display === 'flex' && flexWrap && `cs-container--wrap-${flexWrap}`,

          // Grid classes
          display === 'grid' && gridAutoFlow && `cs-container--grid-flow-${gridAutoFlow.replace(' ', '-')}`,

          // Gap
          gap !== undefined && `cs-container--gap-${gap}`,

          // Max width
          maxWidth && ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full', 'none'].includes(maxWidth) && `cs-container--max-${maxWidth}`,

          // Padding
          padding !== undefined && `cs-container--p-${padding}`,

          // Margin
          margin !== undefined && (margin === 'auto' ? 'cs-container--m-auto' : `cs-container--m-${margin}`),

          // Center and full width/height
          centerX && 'cs-container--center-x',
          fullWidth && 'cs-container--full-width',
          fullHeight && 'cs-container--full-height',

          className
        )}
        style={inlineStyles}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Container.displayName = 'Container';
