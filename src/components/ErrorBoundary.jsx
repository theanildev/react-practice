import React from 'react';

/**
 * ErrorBoundary isolates runtime errors thrown by an individual practice
 * solution so one broken example can never crash the entire dashboard.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Practice solution error:', error, errorInfo);
  }

  componentDidUpdate(prevProps) {
    // Reset error state whenever the user selects a different question
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rp-error-box" role="alert">
          <h4>Something went wrong in this solution</h4>
          <p>{this.state.error?.message || 'Unknown rendering error.'}</p>
          <button
            className="rp-btn rp-btn-secondary"
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
