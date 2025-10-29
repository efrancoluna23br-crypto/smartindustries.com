'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from './ui/button';
import { logger } from '@/lib/logger';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorId?: string;
}

export class ErrorBoundary extends Component<Props, State> {
  // FIX: Replaced constructor with direct state initialization for modern syntax and to resolve `this` context issues.
  public state: State = {
    hasError: false,
    errorId: undefined,
  };

  public static getDerivedStateFromError(_: Error): State {
    // Return an object that will be merged with the component's state.
    // It's a static method, so `this` is not available.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const errorId = crypto.randomUUID();
    this.setState({ errorId });
    logger.error(`[ErrorBoundary] Caught error (ID: ${errorId}):`, error, errorInfo);
    // Here you would typically send the error to a reporting service like Sentry, LogRocket, etc.
  }
  
  private handleReload = () => {
    window.location.reload();
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center bg-background p-4">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-destructive">Oops! Algo salió mal.</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Hemos registrado el error y nuestro equipo lo está investigando. Por favor, intenta recargar la página.
            </p>
             {this.state.errorId && (
                <p className="mt-2 text-sm text-muted-foreground">
                    ID del Error: {this.state.errorId}
                </p>
            )}
            <Button onClick={this.handleReload} className="mt-6">
              Recargar Página
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}