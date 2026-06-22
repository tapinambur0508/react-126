import React from "react";

class ErrorBoundary extends React.Component<{}, {}> {
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.log(error);
  }

  render(): React.ReactNode {
    return this.props.children;
  }
}

export default ErrorBoundary;
