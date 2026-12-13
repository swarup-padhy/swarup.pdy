import { Component, type ErrorInfo, type ReactNode } from 'react';
import { GridSection } from '../layout/GridSection';
import { Button } from './Button';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Portfolio render error:', error, info.componentStack);
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <GridSection
          ariaLabel="Application error fallback"
          innerClassName="p-6 md:p-8 py-16 flex flex-col items-start gap-4"
        >
          <span className="type-mono-sm text-ink-subtle uppercase tracking-wider">
            RUNTIME EXCEPTION
          </span>
          <h1 className="type-section text-ink-primary">
            Something interrupted this view.
          </h1>
          <p className="type-body text-ink-muted max-w-[var(--measure)]">
            An unexpected rendering error occurred. Reload the page to restore
            the portfolio cleanly.
          </p>
          <Button variant="primary" onClick={this.handleReload}>
            Reload Page
          </Button>
        </GridSection>
      );
    }

    return this.props.children;
  }
}
