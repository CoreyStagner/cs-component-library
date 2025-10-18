# CS Component Library

A comprehensive, accessible React component library built with TypeScript, designed for rapid application development with built-in accessibility and responsive design.

## Features

- **Accessible by Default**: WCAG 2.1 AA compliant components
- **TypeScript First**: Full TypeScript support with comprehensive type definitions
- **Customizable**: Extensive theming capabilities with design tokens
- **Tree-Shakable**: Import only what you need for optimal bundle sizes
- **Well Tested**: High test coverage with Jest and React Testing Library
- **Production Ready**: Built with modern tooling and best practices

## Installation

```bash
npm install cs-component-library
# or
yarn add cs-component-library
# or
pnpm add cs-component-library
```

## Quick Start

```tsx
import { Button, Input, Card, Alert } from 'cs-component-library';

function App() {
  return (
    <div>
      <Alert variant="success" title="Welcome!">
        Get started with CS Component Library
      </Alert>

      <Card elevation={2} padding="lg">
        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
        />
        <Button variant="primary" fullWidth>
          Submit
        </Button>
      </Card>
    </div>
  );
}
```

## Available Components

### Form Components
- **Button** - Versatile button with multiple variants, sizes, and loading states
- **Input** - Text input with label, helper text, and error handling
- **Checkbox** - Accessible checkbox with indeterminate state support

### Feedback Components
- **Alert** - Contextual feedback messages with multiple variants

### Data Display Components
- **Card** - Flexible content container with header, content, and footer sections
- **Badge** - Small status indicators and labels

### Layout Components
- **Container** - Powerful layout component with Flexbox and CSS Grid support

### Design Tokens
- **Colors** - Comprehensive color palette with semantic variants
- **Typography** - Font families, sizes, weights, and spacing
- **Spacing** - Consistent spacing scale
- **Shadows** - Elevation and depth
- **Border Radius** - Rounded corner variants

## Component Usage

### Button

```tsx
import { Button } from 'cs-component-library';

// Primary button
<Button variant="primary" onClick={handleClick}>
  Click me
</Button>

// Button with loading state
<Button loading>
  Processing...
</Button>

// Button with icons
<Button startIcon={<PlusIcon />}>
  Add Item
</Button>

// Full width button
<Button fullWidth variant="secondary">
  Submit Form
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `loading`: boolean
- `disabled`: boolean
- `startIcon`: ReactNode
- `endIcon`: ReactNode

### Input

```tsx
import { Input } from 'cs-component-library';

// Basic input
<Input
  label="Username"
  placeholder="Enter username"
/>

// Input with validation
<Input
  label="Email"
  type="email"
  error="Please enter a valid email"
  required
/>

// Input with helper text
<Input
  label="Password"
  type="password"
  helperText="Must be at least 8 characters"
/>

// Input with adornments
<Input
  startAdornment={<SearchIcon />}
  placeholder="Search..."
/>
```

**Props:**
- `label`: string
- `helperText`: string
- `error`: string
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `startAdornment`: ReactNode
- `endAdornment`: ReactNode

### Card

```tsx
import { Card, CardHeader, CardContent, CardFooter, Button } from 'cs-component-library';

<Card elevation={2} hoverable>
  <CardHeader
    title="Card Title"
    subtitle="Card subtitle"
    action={<Button variant="ghost">Edit</Button>}
  />
  <CardContent>
    Your content goes here
  </CardContent>
  <CardFooter>
    <Button variant="outline">Cancel</Button>
    <Button variant="primary">Save</Button>
  </CardFooter>
</Card>
```

**Props:**
- `elevation`: 0 | 1 | 2 | 3 | 4
- `hoverable`: boolean
- `padding`: 'none' | 'sm' | 'md' | 'lg'

### Alert

```tsx
import { Alert } from 'cs-component-library';

// Info alert
<Alert variant="info" title="Information">
  This is an informational message
</Alert>

// Success alert
<Alert variant="success">
  Your changes have been saved
</Alert>

// Closable alert
<Alert
  variant="warning"
  closable
  onClose={() => console.log('Closed')}
>
  Please review your information
</Alert>
```

**Props:**
- `variant`: 'info' | 'success' | 'warning' | 'error'
- `title`: string
- `closable`: boolean
- `onClose`: () => void
- `icon`: ReactNode

### Badge

```tsx
import { Badge } from 'cs-component-library';

// Status badge
<Badge variant="success">Active</Badge>

// Notification badge
<Badge variant="error" pill>3</Badge>

// Dot indicator
<Badge variant="primary" dot />
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
- `size`: 'sm' | 'md' | 'lg'
- `pill`: boolean
- `dot`: boolean

### Checkbox

```tsx
import { Checkbox } from 'cs-component-library';

// Basic checkbox
<Checkbox label="Accept terms and conditions" />

// Controlled checkbox
<Checkbox
  label="Subscribe to newsletter"
  checked={isChecked}
  onChange={(e) => setIsChecked(e.target.checked)}
/>

// Indeterminate state
<Checkbox
  label="Select all"
  indeterminate={someSelected}
  checked={allSelected}
/>
```

**Props:**
- `label`: string
- `size`: 'sm' | 'md' | 'lg'
- `indeterminate`: boolean
- `error`: boolean

### Container

The Container component is a powerful layout utility that supports both Flexbox and CSS Grid, making it easy to create complex layouts without writing custom CSS.

```tsx
import { Container } from 'cs-component-library';

// Flexbox row layout
<Container display="flex" gap={4} justifyContent="space-between">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Container>

// Flexbox column layout
<Container display="flex" flexDirection="column" alignItems="center" gap={2}>
  <h1>Title</h1>
  <p>Content</p>
  <Button>Action</Button>
</Container>

// Center content
<Container
  display="flex"
  justifyContent="center"
  alignItems="center"
  fullHeight
>
  <Card>Centered Content</Card>
</Container>

// CSS Grid - 3 columns
<Container display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={4}>
  <Card>Card 1</Card>
  <Card>Card 2</Card>
  <Card>Card 3</Card>
</Container>

// CSS Grid - Responsive auto-fit
<Container
  display="grid"
  gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))"
  gap={4}
>
  <Card>Responsive</Card>
  <Card>Grid</Card>
  <Card>Layout</Card>
</Container>

// Constrained width, centered
<Container maxWidth="lg" centerX padding={6}>
  <Card>Centered container with max width</Card>
</Container>

// Dashboard layout with Grid
<Container
  display="grid"
  gridTemplateColumns="250px 1fr"
  gap={4}
>
  <aside>Sidebar</aside>
  <main>Main Content</main>
</Container>

// Semantic HTML
<Container as="header" display="flex" justifyContent="space-between">
  <h1>Logo</h1>
  <nav>Navigation</nav>
</Container>
```

**Flexbox Props:**
- `display`: 'flex' | 'grid' | 'block'
- `flexDirection`: 'row' | 'row-reverse' | 'column' | 'column-reverse'
- `justifyContent`: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'
- `alignItems`: 'flex-start' | 'flex-end' | 'center' | 'baseline' | 'stretch'
- `flexWrap`: 'nowrap' | 'wrap' | 'wrap-reverse'

**Grid Props:**
- `gridTemplateColumns`: string (e.g., 'repeat(3, 1fr)', '200px 1fr')
- `gridTemplateRows`: string
- `gridTemplateAreas`: string
- `gridAutoColumns`: string
- `gridAutoRows`: string
- `gridAutoFlow`: 'row' | 'column' | 'row dense' | 'column dense'

**Common Props:**
- `gap`: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32
- `maxWidth`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'none' | custom string
- `padding`: 0-32 (uses spacing tokens)
- `margin`: 0-32 | 'auto' (uses spacing tokens)
- `centerX`: boolean (centers horizontally)
- `fullWidth`: boolean
- `fullHeight`: boolean
- `as`: 'div' | 'main' | 'section' | 'article' | 'aside' | 'header' | 'footer' | 'nav'

## Design Tokens

Access design tokens for custom styling:

```tsx
import { colors, spacing, typography } from 'cs-component-library';

const customStyles = {
  color: colors.primary[500],
  padding: spacing[4],
  fontSize: typography.fontSize.lg,
};
```

## Hooks

### useId

Generate unique IDs for accessibility:

```tsx
import { useId } from 'cs-component-library';

function MyComponent() {
  const id = useId('my-component');
  return <input id={id} aria-describedby={`${id}-help`} />;
}
```

### useClickOutside

Detect clicks outside an element:

```tsx
import { useClickOutside } from 'cs-component-library';

function Dropdown() {
  const ref = useRef(null);
  useClickOutside(ref, () => setIsOpen(false));

  return <div ref={ref}>Dropdown content</div>;
}
```

## Accessibility

All components are built with accessibility in mind:

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels and roles
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color combinations
- **Semantic HTML**: Proper use of HTML elements

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## Development

```bash
# Install dependencies
npm install

# Run Storybook for development
npm run storybook

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Build library
npm run build

# Lint code
npm run lint

# Format code
npm run format
```

## Testing

The library uses Jest and React Testing Library for comprehensive testing:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Contributing

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Write tests for your changes
4. Ensure all tests pass (`npm test`)
5. Lint your code (`npm run lint`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Component Guidelines

When creating new components:

- Follow existing component structure
- Include TypeScript types
- Write comprehensive tests (80%+ coverage)
- Add Storybook stories
- Ensure accessibility compliance
- Document all props and usage

## Project Structure

```
cs-component-library/
├── src/
│   ├── components/          # React components
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.css
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── index.ts
│   │   └── ...
│   ├── hooks/               # Custom React hooks
│   ├── tokens/              # Design tokens
│   ├── utils/               # Utility functions
│   └── index.ts             # Main export
├── .storybook/              # Storybook configuration
├── dist/                    # Built files (generated)
├── package.json
├── tsconfig.json
├── rollup.config.js
└── README.md
```

## License

MIT

## Support

For bugs and feature requests, please [create an issue](https://github.com/your-org/cs-component-library/issues).

## Roadmap

### Phase 1 (Current)
- ✅ Core form components
- ✅ Feedback components
- ✅ Data display components
- ✅ Design tokens
- ✅ Testing infrastructure

### Phase 2 (Next)
- Navigation components (Tabs, Breadcrumbs, Navbar)
- Modal and Dialog components
- Tooltip component
- Select/Dropdown components
- Radio button component

### Phase 3 (Future)
- Table component with sorting/filtering
- Date picker
- Advanced form components
- Animation utilities
- Dark mode support
- Additional themes

## Changelog

### v1.0.0 (Initial Release)

**Components:**
- Button with variants, sizes, and loading states
- Input with validation and adornments
- Checkbox with indeterminate support
- Alert with multiple variants
- Card with header, content, and footer
- Badge for status indicators

**Features:**
- TypeScript support
- Design token system
- Accessibility compliance
- Comprehensive test coverage
- Storybook documentation
- ESLint and Prettier configuration

---

Built with ❤️ by the CS Component Library Team
