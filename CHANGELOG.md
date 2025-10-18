# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-10-18

### Added

#### Components
- **Button**: Versatile button component with multiple variants (primary, secondary, outline, ghost, danger)
  - Size variants: sm, md, lg
  - Loading state with spinner
  - Icon support (start and end)
  - Full width option
  - Full keyboard accessibility

- **Input**: Text input component with comprehensive features
  - Label and helper text support
  - Error state handling
  - Size variants: sm, md, lg
  - Start and end adornments
  - Full width option
  - Accessible form validation

- **Checkbox**: Accessible checkbox component
  - Indeterminate state support
  - Size variants: sm, md, lg
  - Error state
  - Custom label support

- **Alert**: Contextual feedback messages
  - Variants: info, success, warning, error
  - Optional title
  - Closable with callback
  - Custom icon support
  - Built-in icons for each variant

- **Card**: Flexible content container
  - Elevation levels (0-4)
  - Hoverable option with animation
  - Padding variants: none, sm, md, lg
  - Sub-components: CardHeader, CardContent, CardFooter

- **Badge**: Status indicators and labels
  - Variants: primary, secondary, success, warning, error, info, neutral
  - Size variants: sm, md, lg
  - Pill shape option
  - Dot variant for indicators

#### Design Tokens
- **Colors**: Comprehensive color palette
  - Primary and secondary color scales
  - Neutral/gray scale (0-1000)
  - Semantic colors (success, error, warning, info)
  - 10 shades per color family

- **Typography**: Complete type system
  - Font families (sans, mono)
  - Font sizes (xs to 6xl)
  - Font weights (light to extrabold)
  - Line heights
  - Letter spacing

- **Spacing**: Consistent spacing scale (0-32)
- **Shadows**: Elevation shadows (none to 2xl)
- **Border Radius**: Rounded corners (none to full)
- **Breakpoints**: Responsive breakpoints (xs to 2xl)

#### Hooks
- **useId**: Generate unique IDs for accessibility
- **useClickOutside**: Detect clicks outside elements

#### Utilities
- **classNames**: Utility for merging class names with clsx

#### Development Tools
- TypeScript configuration with strict mode
- Rollup build configuration for ESM and CJS
- Jest testing setup with React Testing Library
- Storybook for component documentation
- ESLint with React and accessibility plugins
- Prettier for code formatting
- Accessibility testing with @storybook/addon-a11y

#### Documentation
- Comprehensive README with usage examples
- Contributing guidelines
- Business requirements document
- MIT License
- Changelog

### Features
- **TypeScript Support**: Full type definitions for all components
- **Tree Shaking**: Import only what you need
- **Accessibility**: WCAG 2.1 AA compliant
- **Testing**: 80%+ test coverage target
- **Browser Support**: Modern browsers (latest 2 versions)
- **Responsive**: Mobile-first design approach

### Developer Experience
- Component playground with Storybook
- Interactive documentation
- Comprehensive test suites
- Code quality tools (ESLint, Prettier)
- Hot module reloading in development

---

## [Unreleased]

### Planned for v1.1.0
- Radio button component
- Select/Dropdown component
- Tabs component
- Breadcrumbs component
- Navigation bar component
- Modal/Dialog component
- Tooltip component

### Planned for v2.0.0
- Table component with sorting and filtering
- Date picker component
- Advanced form components
- Dark mode support
- Additional theme variants
- Animation utilities
- Internationalization (i18n) support

---

**Legend:**
- `Added` for new features
- `Changed` for changes in existing functionality
- `Deprecated` for soon-to-be removed features
- `Removed` for now removed features
- `Fixed` for bug fixes
- `Security` for vulnerability fixes
