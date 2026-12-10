import { Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Prevent silent white screen on runtime errors
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-[#0B101B] p-6 text-center text-[#FAF6EE]">
          <h1 className="font-serif text-3xl font-medium">¡Feliz cumpleaños!</h1>
          <p className="mt-3 max-w-sm text-sm text-[#CBD5E1]">
            Hubo un pequeño problema al cargar esta tarjeta. Recarga la página para intentarlo de
            nuevo.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-[44px] rounded-xl bg-[#BE123C] px-6 py-2.5 text-sm font-medium text-white"
          >
            Recargar carta
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
