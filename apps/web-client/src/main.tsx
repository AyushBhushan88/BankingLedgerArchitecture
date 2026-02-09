import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';

import { router } from './router';
import { queryClient } from './lib/queryClient';
import { ToastProvider } from './components/ui/ToastProvider';
import { ErrorPage } from './components/ErrorPage';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* 1. Global Crash Handler (White Screen of Death) */}
    <ErrorBoundary 
      FallbackComponent={ErrorPage}
      onReset={() => window.location.replace('/')}
    >
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);