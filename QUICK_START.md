# Quick Start Guide

Get up and running with CS Component Library in minutes!

## Installation

```bash
npm install cs-component-library
```

## Step 1: Install Dependencies

First, make sure you have React 18+ installed in your project:

```bash
npm install react react-dom
```

## Step 2: Import Components

Import the components you need:

```tsx
import { Button, Input, Card, Alert } from 'cs-component-library';
```

## Step 3: Use Components

Start using components in your application:

```tsx
import React, { useState } from 'react';
import { Button, Input, Card, CardHeader, CardContent, Alert } from 'cs-component-library';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Your login logic here
  };

  return (
    <Card elevation={2} padding="lg" style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <CardHeader title="Welcome Back" subtitle="Sign in to your account" />

      <CardContent>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1rem' }}>
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={loading}
          >
            Sign In
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default LoginForm;
```

## Common Patterns

### Form Validation

```tsx
import { Input, Button, Alert } from 'cs-component-library';

function ValidationExample() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (value) => {
    if (!value.includes('@')) {
      setError('Please enter a valid email');
    } else {
      setError('');
    }
  };

  return (
    <div>
      <Input
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          validateEmail(e.target.value);
        }}
        error={error}
        helperText={!error && "We'll never share your email"}
      />
    </div>
  );
}
```

### Alerts and Notifications

```tsx
import { Alert, Button } from 'cs-component-library';

function NotificationExample() {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <div>
      {showAlert && (
        <Alert
          variant="success"
          title="Success!"
          closable
          onClose={() => setShowAlert(false)}
        >
          Your changes have been saved successfully.
        </Alert>
      )}

      <Button onClick={() => setShowAlert(true)}>
        Show Success Alert
      </Button>
    </div>
  );
}
```

### Cards and Layouts

```tsx
import { Card, CardHeader, CardContent, CardFooter, Button, Badge } from 'cs-component-library';

function ProductCard({ product }) {
  return (
    <Card elevation={1} hoverable>
      <CardHeader
        title={product.name}
        subtitle={product.category}
        action={
          <Badge variant="success" pill>
            In Stock
          </Badge>
        }
      />

      <CardContent>
        <p>{product.description}</p>
        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '1rem' }}>
          ${product.price}
        </p>
      </CardContent>

      <CardFooter>
        <Button variant="outline">Add to Wishlist</Button>
        <Button variant="primary">Add to Cart</Button>
      </CardFooter>
    </Card>
  );
}
```

### Button States

```tsx
import { Button } from 'cs-component-library';

function ButtonExamples() {
  const [loading, setLoading] = useState(false);

  const handleAction = async () => {
    setLoading(true);
    await someAsyncAction();
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Button variant="primary" onClick={handleAction} loading={loading}>
        Save Changes
      </Button>

      <Button variant="outline">Cancel</Button>

      <Button
        variant="danger"
        startIcon={<TrashIcon />}
        onClick={handleDelete}
      >
        Delete
      </Button>
    </div>
  );
}
```

### Checkboxes and Forms

```tsx
import { Checkbox, Button } from 'cs-component-library';

function SettingsForm() {
  const [notifications, setNotifications] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const [terms, setTerms] = useState(false);

  return (
    <form>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Checkbox
          label="Enable email notifications"
          checked={notifications}
          onChange={(e) => setNotifications(e.target.checked)}
        />

        <Checkbox
          label="Subscribe to newsletter"
          checked={newsletter}
          onChange={(e) => setNewsletter(e.target.checked)}
        />

        <Checkbox
          label="I agree to the terms and conditions"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        disabled={!terms}
        style={{ marginTop: '1.5rem' }}
      >
        Save Settings
      </Button>
    </form>
  );
}
```

## Using Design Tokens

Access design tokens for custom styling:

```tsx
import { colors, spacing, typography } from 'cs-component-library';

function CustomStyledComponent() {
  return (
    <div
      style={{
        backgroundColor: colors.primary[50],
        padding: spacing[4],
        borderRadius: '0.5rem',
        fontSize: typography.fontSize.lg,
        color: colors.primary[700],
      }}
    >
      Custom styled content using design tokens
    </div>
  );
}
```

## Next Steps

1. **Explore Components**: Check out the [full documentation](./README.md) for all available components
2. **View Examples**: Run Storybook locally to see interactive examples:
   ```bash
   git clone <repository>
   npm install
   npm run storybook
   ```
3. **Customize**: Learn about theming and customization options
4. **Contribute**: See [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute to the library

## Common Questions

### How do I customize component styles?

You can pass custom className or style props to any component:

```tsx
<Button className="my-custom-class" style={{ width: '200px' }}>
  Custom Button
</Button>
```

### Can I use this with TypeScript?

Yes! All components are written in TypeScript and include full type definitions.

### How do I ensure accessibility?

All components are built with accessibility in mind. Just use them as documented, and they'll be accessible by default. For custom implementations, refer to the accessibility guidelines in the documentation.

### What browsers are supported?

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## Support

- **Documentation**: [README.md](./README.md)
- **Examples**: Run `npm run storybook`
- **Issues**: Report bugs on GitHub
- **Contributing**: See [CONTRIBUTING.md](./CONTRIBUTING.md)

Happy coding!
