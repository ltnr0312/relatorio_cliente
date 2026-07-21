/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '@/layouts/AppLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { RouteGuard } from './RouteGuard';
import { LoadingState } from '@/components/LoadingState';

const LoginPage = lazy(async () =>
  import('@/features/auth/pages/LoginPage').then((module) => ({ default: module.LoginPage })),
);
const ForgotPasswordPage = lazy(async () =>
  import('@/features/auth/pages/ForgotPasswordPage').then((module) => ({
    default: module.ForgotPasswordPage,
  })),
);
const ResetPasswordPage = lazy(async () =>
  import('@/features/auth/pages/ResetPasswordPage').then((module) => ({
    default: module.ResetPasswordPage,
  })),
);
const DashboardPage = lazy(async () =>
  import('@/features/dashboard/pages/DashboardPage').then((module) => ({
    default: module.DashboardPage,
  })),
);
const ClientsPage = lazy(async () =>
  import('@/features/clients/pages/ClientsPage').then((module) => ({
    default: module.ClientsPage,
  })),
);
const ReportsPage = lazy(async () =>
  import('@/features/reports/pages/ReportsPage').then((module) => ({
    default: module.ReportsPage,
  })),
);
const SettingsPage = lazy(async () =>
  import('@/features/settings/pages/SettingsPage').then((module) => ({
    default: module.SettingsPage,
  })),
);
const NotFoundPage = lazy(async () =>
  import('@/features/errors/pages/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);

function lazyPage(element: ReactNode) {
  return (
    <Suspense
      fallback={
        <div className="p-6">
          <LoadingState lines={3} />
        </div>
      }
    >
      {element}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <AuthLayout>{lazyPage(<LoginPage />)}</AuthLayout>,
  },
  {
    path: '/forgot-password',
    element: <AuthLayout>{lazyPage(<ForgotPasswordPage />)}</AuthLayout>,
  },
  {
    path: '/reset-password',
    element: <AuthLayout>{lazyPage(<ResetPasswordPage />)}</AuthLayout>,
  },
  {
    path: '/',
    element: (
      <RouteGuard>
        <AppLayout />
      </RouteGuard>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: lazyPage(<DashboardPage />),
      },
      {
        path: 'clients',
        element: lazyPage(<ClientsPage />),
      },
      {
        path: 'reports',
        element: lazyPage(<ReportsPage />),
      },
      {
        path: 'settings',
        element: lazyPage(<SettingsPage />),
      },
    ],
  },
  {
    path: '*',
    element: lazyPage(<NotFoundPage />),
  },
]);
