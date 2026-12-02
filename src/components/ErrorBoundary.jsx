import { Component } from 'react';

/** Catches unexpected rendering errors so visitors never see a blank page. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="grid min-h-dvh place-items-center px-6 text-center">
        <div className="max-w-md">
          <p className="font-mono text-sm text-accent-fg">Something went wrong</p>
          <h1 className="mt-3 text-3xl font-bold">This page hit an unexpected error.</h1>
          <p className="mt-4 text-muted">Please refresh the page. If the problem continues, try again a little later.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 inline-flex h-11 items-center rounded-xl bg-accent px-5 text-sm font-medium text-white"
          >
            Reload page
          </button>
        </div>
      </main>
    );
  }
}
