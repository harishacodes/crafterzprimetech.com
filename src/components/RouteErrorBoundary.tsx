import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Route load error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
          <div className="max-w-md w-full p-8 rounded-3xl bg-[#0d0d0d] border border-white/[0.12] text-center space-y-4">
            <h2 className="text-2xl font-display font-semibold">
              Unable to Load Page
            </h2>
            <p className="text-sm text-[#86868b]">
              Your connection appears to be offline or interrupted. Please check your network and try again.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-[#e5e5e7] transition-colors"
              >
                Retry
              </button>
              <a
                href="/"
                className="px-6 py-2.5 rounded-full border border-white/20 text-white text-xs font-medium hover:bg-white/10 transition-colors"
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
