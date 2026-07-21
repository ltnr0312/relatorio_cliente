import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { RouteGuard } from './RouteGuard';
import { useAuthSession } from '@/features/auth/hooks/useAuthSession';

vi.mock('@/features/auth/hooks/useAuthSession', () => ({
  useAuthSession: vi.fn(),
}));

const mockedUseAuthSession = vi.mocked(useAuthSession);

function renderGuard(initialEntry: string = '/dashboard') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/login" element={<div>Login Screen</div>} />
        <Route
          path="/dashboard"
          element={
            <RouteGuard>
              <div>Private Screen</div>
            </RouteGuard>
          }
        />
        <Route
          path="/settings"
          element={
            <RouteGuard>
              <div>Settings Protected</div>
            </RouteGuard>
          }
        />
        <Route
          path="/clients"
          element={
            <RouteGuard>
              <div>Clients Protected</div>
            </RouteGuard>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe('RouteGuard', () => {
  it('shows loading state while auth session is loading', () => {
    mockedUseAuthSession.mockReturnValue({
      session: null,
      user: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,
    });

    renderGuard();

    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });

  it('redirects to login for unauthenticated users', () => {
    mockedUseAuthSession.mockReturnValue({
      session: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });

    renderGuard();

    expect(screen.getByText('Login Screen')).toBeInTheDocument();
  });

  it('renders protected content for authenticated users', () => {
    mockedUseAuthSession.mockReturnValue({
      session: null,
      user: {
        app_metadata: {},
        user_metadata: { role: 'admin' },
      } as never,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });

    renderGuard();

    expect(screen.getByText('Private Screen')).toBeInTheDocument();
  });

  it('redirects authenticated viewer away from settings', () => {
    mockedUseAuthSession.mockReturnValue({
      session: null,
      user: {
        app_metadata: {},
        user_metadata: { role: 'viewer' },
      } as never,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });

    renderGuard('/settings');

    expect(screen.getByText('Private Screen')).toBeInTheDocument();
  });

  it('redirects authenticated viewer away from clients', () => {
    mockedUseAuthSession.mockReturnValue({
      session: null,
      user: {
        app_metadata: {},
        user_metadata: { role: 'viewer' },
      } as never,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });

    renderGuard('/clients');

    expect(screen.getByText('Private Screen')).toBeInTheDocument();
  });

  it('allows analyst access to clients', () => {
    mockedUseAuthSession.mockReturnValue({
      session: null,
      user: {
        app_metadata: {},
        user_metadata: { role: 'analyst' },
      } as never,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });

    renderGuard('/clients');

    expect(screen.getByText('Clients Protected')).toBeInTheDocument();
  });
});
