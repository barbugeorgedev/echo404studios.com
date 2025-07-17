"use client";
import React, { Component, ErrorInfo, ReactNode } from "react";
import { FaExclamationTriangle, FaSyncAlt } from "react-icons/fa";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    // Here you could send error to your error reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-darkBg flex items-center justify-center p-8">
          <div className="bg-cardBg rounded-card p-8 max-w-md w-full text-center border border-mutedPurple">
            <FaExclamationTriangle className="w-16 h-16 text-neonPink mx-auto mb-4" />
            <h2 className="text-2xl font-header font-bold text-warmGray mb-4">
              Something went wrong
            </h2>
            <p className="text-mutedPurple mb-6">
              We encountered an unexpected error. Please try refreshing the page.
            </p>
            <button
              onClick={this.handleRetry}
              className="flex items-center gap-2 px-6 py-3 bg-electricCyan text-darkBg font-bold rounded-button hover:bg-deepPurple transition-colors mx-auto"
            >
              <FaSyncAlt size={18} />
              Try Again
            </button>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="text-sm text-mutedPurple cursor-pointer">
                  Error Details (Development)
                </summary>
                <pre className="mt-2 text-xs text-mutedPurple bg-darkBg p-3 rounded overflow-auto">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
} 