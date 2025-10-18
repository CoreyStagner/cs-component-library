# Contributing to CS Component Library

Thank you for your interest in contributing to CS Component Library! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/cs-component-library.git
   cd cs-component-library
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running Storybook

```bash
npm run storybook
```

This starts Storybook on http://localhost:6006 where you can develop and test components interactively.

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Linting and Formatting

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

### Building

```bash
npm run build
```

## Component Development Guidelines

### 1. Component Structure

Each component should follow this structure:

```
ComponentName/
├── ComponentName.tsx       # Component implementation
├── ComponentName.css       # Component styles
├── ComponentName.test.tsx  # Unit tests
├── ComponentName.stories.tsx # Storybook stories
└── index.ts               # Exports
```

### 2. Component Template

```tsx
import React, { forwardRef, HTMLAttributes } from 'react';
import { classNames } from '../../utils/classNames';
import './ComponentName.css';

export interface ComponentNameProps extends HTMLAttributes<HTMLDivElement> {
  /** Prop description */
  variant?: 'default' | 'primary';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
}

export const ComponentName = forwardRef<HTMLDivElement, ComponentNameProps>(
  (
    {
      children,
      variant = 'default',
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={classNames(
          'cs-component',
          `cs-component--${variant}`,
          `cs-component--${size}`,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

ComponentName.displayName = 'ComponentName';
```

### 3. TypeScript Guidelines

- Export all component prop types
- Use strict TypeScript settings
- Avoid using `any` type
- Document all props with JSDoc comments

### 4. Accessibility Requirements

All components must be accessible:

- **Keyboard Navigation**: Support Tab, Enter, Space, Arrow keys where appropriate
- **ARIA Attributes**: Include proper roles, labels, and descriptions
- **Focus Management**: Visible focus indicators
- **Screen Readers**: Test with screen readers
- **Color Contrast**: Minimum WCAG AA (4.5:1 for normal text)

Example:
```tsx
<button
  aria-label="Close dialog"
  aria-pressed={isPressed}
  role="button"
  tabIndex={0}
>
  Close
</button>
```

### 5. Testing Requirements

#### Minimum Test Coverage
- 80% overall coverage
- Test all component variants
- Test accessibility features
- Test user interactions

#### Example Test Suite

```tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName>Content</ComponentName>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { container } = render(
      <ComponentName variant="primary">Content</ComponentName>
    );
    expect(container.firstChild).toHaveClass('cs-component--primary');
  });

  it('handles user interactions', () => {
    const handleClick = jest.fn();
    render(<ComponentName onClick={handleClick}>Content</ComponentName>);
    fireEvent.click(screen.getByText('Content'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is accessible', () => {
    render(<ComponentName>Content</ComponentName>);
    const element = screen.getByText('Content');
    expect(element).toHaveAccessibleName();
  });
});
```

### 6. Storybook Stories

Create comprehensive stories for all component variants:

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './ComponentName';

const meta: Meta<typeof ComponentName> = {
  title: 'Components/ComponentName',
  component: ComponentName,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {
  args: {
    children: 'Default component',
  },
};

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary component',
  },
};
```

### 7. Styling Guidelines

- Use CSS for component styles (not CSS-in-JS)
- Follow BEM-like naming: `cs-component__element--modifier`
- Use design tokens for colors, spacing, typography
- Ensure responsive design
- Support dark mode (coming soon)

```css
.cs-component {
  /* Base styles */
}

.cs-component__element {
  /* Element styles */
}

.cs-component--modifier {
  /* Modifier styles */
}
```

## Pull Request Process

1. **Update Documentation**
   - Update README.md if adding new features
   - Add JSDoc comments to all public APIs
   - Update CHANGELOG.md

2. **Ensure Quality**
   - All tests pass (`npm test`)
   - No linting errors (`npm run lint`)
   - Code is formatted (`npm run format`)
   - Coverage meets minimum thresholds

3. **Create Pull Request**
   - Use a descriptive title
   - Reference related issues
   - Describe changes and motivation
   - Include screenshots for UI changes
   - Add breaking change notes if applicable

4. **PR Template**
   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing
   - [ ] Unit tests added/updated
   - [ ] Storybook stories added/updated
   - [ ] Manual testing completed

   ## Accessibility
   - [ ] Keyboard navigation tested
   - [ ] Screen reader tested
   - [ ] Color contrast verified

   ## Screenshots
   (if applicable)
   ```

## Component Checklist

Before submitting a new component, ensure:

- [ ] Component follows naming conventions
- [ ] TypeScript types are exported
- [ ] All props are documented with JSDoc
- [ ] Component is accessible (WCAG AA)
- [ ] Unit tests with 80%+ coverage
- [ ] Storybook stories for all variants
- [ ] CSS follows naming conventions
- [ ] Component uses design tokens
- [ ] Responsive design implemented
- [ ] Component exported in main index.ts
- [ ] README updated with usage examples

## Design Token Usage

Always use design tokens for consistency:

```tsx
import { colors, spacing, typography } from '../../tokens';

// Good
style={{
  color: colors.primary[500],
  padding: spacing[4]
}}

// Bad
style={{
  color: '#2196f3',
  padding: '16px'
}}
```

## Reporting Bugs

When reporting bugs, include:

1. **Description**: Clear description of the bug
2. **Reproduction**: Steps to reproduce
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**: Browser, OS, library version
6. **Screenshots**: If applicable

## Feature Requests

For new features:

1. Check if feature already exists or is planned
2. Describe the use case
3. Provide examples of desired API
4. Explain why it's valuable to users

## Questions?

- Check existing documentation
- Search closed issues
- Ask in discussions (if available)
- Create a new issue with [Question] tag

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to CS Component Library!
