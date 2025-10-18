import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies variant classes correctly', () => {
    const { container } = render(<Button variant="secondary">Button</Button>);
    expect(container.querySelector('.cs-button--secondary')).toBeInTheDocument();
  });

  it('applies size classes correctly', () => {
    const { container } = render(<Button size="lg">Button</Button>);
    expect(container.querySelector('.cs-button--lg')).toBeInTheDocument();
  });

  it('renders as disabled when disabled prop is true', () => {
    render(<Button disabled>Button</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('does not trigger onClick when disabled', () => {
    const handleClick = jest.fn();
    render(<Button disabled onClick={handleClick}>Button</Button>);

    fireEvent.click(screen.getByText('Button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('shows loading state correctly', () => {
    render(<Button loading>Loading</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toBeDisabled();
  });

  it('renders full width correctly', () => {
    const { container } = render(<Button fullWidth>Button</Button>);
    expect(container.querySelector('.cs-button--full-width')).toBeInTheDocument();
  });

  it('renders with start icon', () => {
    const { container } = render(
      <Button startIcon={<span data-testid="start-icon">Icon</span>}>Button</Button>
    );
    expect(screen.getByTestId('start-icon')).toBeInTheDocument();
  });

  it('renders with end icon', () => {
    const { container } = render(
      <Button endIcon={<span data-testid="end-icon">Icon</span>}>Button</Button>
    );
    expect(screen.getByTestId('end-icon')).toBeInTheDocument();
  });

  it('has correct button type by default', () => {
    render(<Button>Button</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('can be set as submit type', () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('applies custom className', () => {
    const { container } = render(<Button className="custom-class">Button</Button>);
    expect(container.querySelector('.custom-class')).toBeInTheDocument();
  });

  it('is accessible with keyboard', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Button</Button>);

    const button = screen.getByRole('button');
    button.focus();
    expect(button).toHaveFocus();
  });
});
