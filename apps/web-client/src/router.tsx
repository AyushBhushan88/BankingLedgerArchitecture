import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { ErrorPage } from './components/ErrorPage';
import { PageLoader } from './components/ui/PageLoader';

// 1. Lazy Import Pages
const SignIn = lazy(() => import('./pages/auth/SignIn').then(module => ({ default: module.SignIn })));
const SignUp = lazy(() => import('./pages/auth/SignUp').then(module => ({ default: module.SignUp })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));
const Transfers = lazy(() => import('./pages/Transfers').then(module => ({ default: module.Transfers })));
const Settings = lazy(() => import('./pages/Settings').then(module => ({ default: module.Settings })));

// 2. Suspense Wrapper Helper
const Loadable = (Component: React.ComponentType) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  // Public Routes
  { path: '/login', element: Loadable(SignIn) },
  { path: '/register', element: Loadable(SignUp) },
  
  // Protected Routes
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: Loadable(Dashboard) },
      { path: 'transfers', element: Loadable(Transfers) },
      { path: 'settings', element: Loadable(Settings) },
    ],
  },
  
  { path: '*', element: <ErrorPage /> }
]);