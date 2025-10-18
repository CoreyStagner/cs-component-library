import React from 'react';
import { render } from '@testing-library/react';
import { Container } from './Container';

describe('Container', () => {
  it('renders children correctly', () => {
    const { getByText } = render(<Container>Test Content</Container>);
    expect(getByText('Test Content')).toBeInTheDocument();
  });

  it('renders as a div by default', () => {
    const { container } = render(<Container>Content</Container>);
    expect(container.firstChild?.nodeName).toBe('DIV');
  });

  it('renders as specified element when using "as" prop', () => {
    const { container } = render(<Container as="section">Content</Container>);
    expect(container.firstChild?.nodeName).toBe('SECTION');
  });

  describe('Flexbox layout', () => {
    it('applies flex display class', () => {
      const { container } = render(<Container display="flex">Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--flex');
    });

    it('applies flex direction classes', () => {
      const { container } = render(
        <Container display="flex" flexDirection="column">
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--flex-column');
    });

    it('applies justify content classes', () => {
      const { container } = render(
        <Container display="flex" justifyContent="center">
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--justify-center');
    });

    it('applies align items classes', () => {
      const { container } = render(
        <Container display="flex" alignItems="center">
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--align-center');
    });

    it('applies flex wrap classes', () => {
      const { container } = render(
        <Container display="flex" flexWrap="wrap">
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--wrap-wrap');
    });

    it('applies gap classes', () => {
      const { container } = render(
        <Container display="flex" gap={4}>
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--gap-4');
    });
  });

  describe('Grid layout', () => {
    it('applies grid display class', () => {
      const { container } = render(<Container display="grid">Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--grid');
    });

    it('applies grid template columns as inline style', () => {
      const { container } = render(
        <Container display="grid" gridTemplateColumns="repeat(3, 1fr)">
          Content
        </Container>
      );
      const element = container.firstChild as HTMLElement;
      expect(element.style.gridTemplateColumns).toBe('repeat(3, 1fr)');
    });

    it('applies grid template rows as inline style', () => {
      const { container } = render(
        <Container display="grid" gridTemplateRows="100px auto">
          Content
        </Container>
      );
      const element = container.firstChild as HTMLElement;
      expect(element.style.gridTemplateRows).toBe('100px auto');
    });

    it('applies grid auto flow classes', () => {
      const { container } = render(
        <Container display="grid" gridAutoFlow="column">
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--grid-flow-column');
    });

    it('applies gap for grid', () => {
      const { container } = render(
        <Container display="grid" gap={6}>
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--gap-6');
    });
  });

  describe('Layout utilities', () => {
    it('applies max width classes', () => {
      const { container } = render(<Container maxWidth="lg">Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--max-lg');
    });

    it('applies custom max width as inline style', () => {
      const { container } = render(<Container maxWidth="600px">Content</Container>);
      const element = container.firstChild as HTMLElement;
      expect(element.style.maxWidth).toBe('600px');
    });

    it('applies padding classes', () => {
      const { container } = render(<Container padding={8}>Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--p-8');
    });

    it('applies margin classes', () => {
      const { container } = render(<Container margin={4}>Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--m-4');
    });

    it('applies margin auto class', () => {
      const { container } = render(<Container margin="auto">Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--m-auto');
    });

    it('applies centerX class', () => {
      const { container } = render(<Container centerX>Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--center-x');
    });

    it('applies full width class', () => {
      const { container } = render(<Container fullWidth>Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--full-width');
    });

    it('applies full height class', () => {
      const { container } = render(<Container fullHeight>Content</Container>);
      expect(container.firstChild).toHaveClass('cs-container--full-height');
    });
  });

  describe('Combined layouts', () => {
    it('applies multiple flex properties together', () => {
      const { container } = render(
        <Container
          display="flex"
          flexDirection="column"
          justifyContent="space-between"
          alignItems="center"
          gap={4}
        >
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--flex');
      expect(container.firstChild).toHaveClass('cs-container--flex-column');
      expect(container.firstChild).toHaveClass('cs-container--justify-space-between');
      expect(container.firstChild).toHaveClass('cs-container--align-center');
      expect(container.firstChild).toHaveClass('cs-container--gap-4');
    });

    it('applies grid with utilities', () => {
      const { container } = render(
        <Container
          display="grid"
          gridTemplateColumns="1fr 2fr"
          gap={6}
          padding={8}
          maxWidth="xl"
        >
          Content
        </Container>
      );
      expect(container.firstChild).toHaveClass('cs-container--grid');
      expect(container.firstChild).toHaveClass('cs-container--gap-6');
      expect(container.firstChild).toHaveClass('cs-container--p-8');
      expect(container.firstChild).toHaveClass('cs-container--max-xl');
    });
  });

  it('applies custom className', () => {
    const { container } = render(<Container className="custom-class">Content</Container>);
    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('cs-container');
  });

  it('applies custom styles', () => {
    const { container } = render(
      <Container style={{ backgroundColor: 'red' }}>Content</Container>
    );
    const element = container.firstChild as HTMLElement;
    expect(element.style.backgroundColor).toBe('red');
  });

  it('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Container ref={ref}>Content</Container>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
