import type { Meta, StoryObj } from '@storybook/react';
import { Container } from './Container';
import { Card } from '../Card';
import { Button } from '../Button';
import { Badge } from '../Badge';

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  argTypes: {
    display: {
      control: 'select',
      options: ['flex', 'grid', 'block'],
    },
    flexDirection: {
      control: 'select',
      options: ['row', 'row-reverse', 'column', 'column-reverse'],
    },
    justifyContent: {
      control: 'select',
      options: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'],
    },
    alignItems: {
      control: 'select',
      options: ['flex-start', 'flex-end', 'center', 'baseline', 'stretch'],
    },
    gap: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32],
    },
    maxWidth: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full', 'none'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Container>;

// Helper component for demos
const DemoBox = ({ children, color = '#2196f3' }: { children: React.ReactNode; color?: string }) => (
  <div
    style={{
      padding: '1rem',
      backgroundColor: color,
      color: 'white',
      borderRadius: '0.5rem',
      textAlign: 'center',
    }}
  >
    {children}
  </div>
);

export const Default: Story = {
  args: {
    children: <DemoBox>Default Container</DemoBox>,
  },
};

// === FLEXBOX EXAMPLES ===

export const FlexRow: Story = {
  args: {
    display: 'flex',
    gap: 4,
    children: (
      <>
        <DemoBox>Item 1</DemoBox>
        <DemoBox>Item 2</DemoBox>
        <DemoBox>Item 3</DemoBox>
      </>
    ),
  },
};

export const FlexColumn: Story = {
  args: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    children: (
      <>
        <DemoBox>Item 1</DemoBox>
        <DemoBox>Item 2</DemoBox>
        <DemoBox>Item 3</DemoBox>
      </>
    ),
  },
};

export const FlexCenter: Story = {
  args: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fullHeight: true,
    style: { minHeight: '300px', border: '2px dashed #ccc' },
    children: <DemoBox>Centered Content</DemoBox>,
  },
};

export const FlexSpaceBetween: Story = {
  args: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 4,
    style: { border: '2px dashed #ccc' },
    children: (
      <>
        <DemoBox>Left</DemoBox>
        <DemoBox>Center</DemoBox>
        <DemoBox>Right</DemoBox>
      </>
    ),
  },
};

export const FlexWrap: Story = {
  args: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 4,
    children: (
      <>
        <DemoBox>Item 1</DemoBox>
        <DemoBox>Item 2</DemoBox>
        <DemoBox>Item 3</DemoBox>
        <DemoBox>Item 4</DemoBox>
        <DemoBox>Item 5</DemoBox>
        <DemoBox>Item 6</DemoBox>
      </>
    ),
  },
};

// === GRID EXAMPLES ===

export const GridTwoColumns: Story = {
  args: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 4,
    children: (
      <>
        <DemoBox>Column 1</DemoBox>
        <DemoBox>Column 2</DemoBox>
        <DemoBox>Column 1</DemoBox>
        <DemoBox>Column 2</DemoBox>
      </>
    ),
  },
};

export const GridThreeColumns: Story = {
  args: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 4,
    children: (
      <>
        <DemoBox>1</DemoBox>
        <DemoBox>2</DemoBox>
        <DemoBox>3</DemoBox>
        <DemoBox>4</DemoBox>
        <DemoBox>5</DemoBox>
        <DemoBox>6</DemoBox>
      </>
    ),
  },
};

export const GridAutoFit: Story = {
  args: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: 4,
    children: (
      <>
        <DemoBox>Auto</DemoBox>
        <DemoBox>Fit</DemoBox>
        <DemoBox>Grid</DemoBox>
        <DemoBox>Responsive</DemoBox>
      </>
    ),
  },
};

export const GridSidebar: Story = {
  args: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr',
    gap: 4,
    style: { minHeight: '300px' },
    children: (
      <>
        <DemoBox color="#9c27b0">Sidebar</DemoBox>
        <DemoBox>Main Content</DemoBox>
      </>
    ),
  },
};

export const GridTemplateAreas: Story = {
  args: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gridTemplateRows: 'auto 1fr auto',
    gridTemplateAreas: `
      "header header header"
      "sidebar main main"
      "footer footer footer"
    `,
    gap: 4,
    style: { minHeight: '400px' },
    children: (
      <>
        <div style={{ gridArea: 'header' }}>
          <DemoBox color="#f44336">Header</DemoBox>
        </div>
        <div style={{ gridArea: 'sidebar' }}>
          <DemoBox color="#9c27b0">Sidebar</DemoBox>
        </div>
        <div style={{ gridArea: 'main' }}>
          <DemoBox>Main Content</DemoBox>
        </div>
        <div style={{ gridArea: 'footer' }}>
          <DemoBox color="#4caf50">Footer</DemoBox>
        </div>
      </>
    ),
  },
};

// === REAL-WORLD EXAMPLES ===

export const HeaderLayout: Story = {
  render: () => (
    <Container
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      padding={4}
      style={{ backgroundColor: '#f5f5f5', borderRadius: '0.5rem' }}
    >
      <h2 style={{ margin: 0 }}>My Application</h2>
      <Container display="flex" gap={2}>
        <Button variant="outline">Login</Button>
        <Button variant="primary">Sign Up</Button>
      </Container>
    </Container>
  ),
};

export const CardGrid: Story = {
  render: () => (
    <Container
      display="grid"
      gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))"
      gap={4}
    >
      <Card elevation={1}>
        <div style={{ padding: '1rem' }}>
          <Badge variant="success" style={{ marginBottom: '0.5rem' }}>
            Active
          </Badge>
          <h3>Card Title 1</h3>
          <p>This is some content inside the card.</p>
        </div>
      </Card>
      <Card elevation={1}>
        <div style={{ padding: '1rem' }}>
          <Badge variant="info" style={{ marginBottom: '0.5rem' }}>
            Info
          </Badge>
          <h3>Card Title 2</h3>
          <p>This is some content inside the card.</p>
        </div>
      </Card>
      <Card elevation={1}>
        <div style={{ padding: '1rem' }}>
          <Badge variant="warning" style={{ marginBottom: '0.5rem' }}>
            Warning
          </Badge>
          <h3>Card Title 3</h3>
          <p>This is some content inside the card.</p>
        </div>
      </Card>
    </Container>
  ),
};

export const FormLayout: Story = {
  render: () => (
    <Container maxWidth="md" centerX padding={6}>
      <Card elevation={2}>
        <div style={{ padding: '2rem' }}>
          <h2 style={{ marginTop: 0 }}>Contact Form</h2>
          <Container display="flex" flexDirection="column" gap={4}>
            <DemoBox color="#9e9e9e">Name Input</DemoBox>
            <DemoBox color="#9e9e9e">Email Input</DemoBox>
            <DemoBox color="#9e9e9e">Message Textarea</DemoBox>
            <Container display="flex" gap={2} justifyContent="flex-end">
              <Button variant="outline">Cancel</Button>
              <Button variant="primary">Submit</Button>
            </Container>
          </Container>
        </div>
      </Card>
    </Container>
  ),
};

export const DashboardLayout: Story = {
  render: () => (
    <Container display="flex" flexDirection="column" gap={4} fullHeight style={{ minHeight: '500px' }}>
      {/* Header */}
      <Container
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        padding={4}
        style={{ backgroundColor: '#2196f3', color: 'white', borderRadius: '0.5rem' }}
      >
        <h2 style={{ margin: 0 }}>Dashboard</h2>
        <Badge variant="neutral" style={{ backgroundColor: 'white', color: '#2196f3' }}>
          v1.0
        </Badge>
      </Container>

      {/* Main Content */}
      <Container display="grid" gridTemplateColumns="250px 1fr" gap={4} style={{ flex: 1 }}>
        {/* Sidebar */}
        <Card elevation={1} padding="md">
          <h3 style={{ marginTop: 0 }}>Navigation</h3>
          <Container display="flex" flexDirection="column" gap={2}>
            <Button variant="ghost" fullWidth style={{ justifyContent: 'flex-start' }}>
              Dashboard
            </Button>
            <Button variant="ghost" fullWidth style={{ justifyContent: 'flex-start' }}>
              Analytics
            </Button>
            <Button variant="ghost" fullWidth style={{ justifyContent: 'flex-start' }}>
              Settings
            </Button>
          </Container>
        </Card>

        {/* Content Area */}
        <Container display="grid" gridTemplateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={4}>
          <Card elevation={1} padding="md">
            <h4>Total Users</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>1,234</p>
            <Badge variant="success">+12%</Badge>
          </Card>
          <Card elevation={1} padding="md">
            <h4>Revenue</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>$45.2K</p>
            <Badge variant="success">+8%</Badge>
          </Card>
          <Card elevation={1} padding="md">
            <h4>Sessions</h4>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>8,456</p>
            <Badge variant="error">-3%</Badge>
          </Card>
        </Container>
      </Container>
    </Container>
  ),
};

export const CenteredContent: Story = {
  args: {
    maxWidth: 'lg',
    centerX: true,
    padding: 8,
    children: (
      <Card elevation={2} padding="lg">
        <h2>Centered Container</h2>
        <p>This container is centered horizontally with a max width constraint.</p>
      </Card>
    ),
  },
};

export const SemanticElements: Story = {
  render: () => (
    <>
      <Container as="header" display="flex" justifyContent="space-between" padding={4} style={{ backgroundColor: '#f5f5f5' }}>
        <h1>Header Element</h1>
      </Container>
      <Container as="main" maxWidth="xl" centerX padding={6}>
        <p>Main content area using semantic HTML</p>
      </Container>
      <Container as="footer" padding={4} style={{ backgroundColor: '#f5f5f5', marginTop: '2rem' }}>
        <p style={{ textAlign: 'center' }}>Footer Element</p>
      </Container>
    </>
  ),
};
