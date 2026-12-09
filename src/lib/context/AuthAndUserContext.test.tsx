import { ReactNode } from 'react';

import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import type { Auth, User as FirebaseUser } from 'firebase/auth';
import { signInWithPopup } from 'firebase/auth';
import { cacheExchange, createClient, fetchExchange, Provider } from 'urql';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AuthProvider } from '@/lib/context/AuthContext';
import { UserProvider } from '@/lib/context/UserContext';
import { DEFAULT_DEV_USER, isDevSessionActive, resetDevUser, upsertDevUser } from '@/lib/dev/devAuthStore';
import { tryHandleDevGraphqlFetch } from '@/lib/dev/devGraphqlMock';
import { useAuth } from '@/lib/helpers/useAuth';
import { useUser } from '@/lib/helpers/useUser';

const mockSignOut = vi.fn(async () => undefined);
const mockOnAuthStateChanged = vi.fn((callback: (user: FirebaseUser | null) => void) => {
    callback(null);

    return () => undefined;
});

vi.mock('@/lib/firebase', () => ({
    default: {
        onAuthStateChanged: (callback: (user: FirebaseUser | null) => void) => mockOnAuthStateChanged(callback),
        signOut: () => mockSignOut(),
    },
}));

vi.mock('firebase/auth', async (importOriginal) => {
    const actual = await importOriginal<typeof import('firebase/auth')>();

    return {
        ...actual,
        signInWithPopup: vi.fn(),
        GoogleAuthProvider: vi.fn(),
        GithubAuthProvider: vi.fn(),
    };
});

const createTestUrqlClient = () =>
    createClient({
        url: 'http://localhost:8000/graphql',
        exchanges: [cacheExchange, fetchExchange],
        fetch: async (url, options) => {
            const mocked = tryHandleDevGraphqlFetch(url, options);

            if (mocked) {
                return mocked;
            }

            throw new Error('Unexpected unmocked GraphQL call in test');
        },
    });

const Harness = () => {
    const { currentUser, signIn, signInDev, signOut } = useAuth();
    const { user } = useUser();

    return (
        <div>
            <span data-testid="auth-name">{currentUser?.displayName ?? 'none'}</span>
            <span data-testid="user-fullname">{user?.fullname ?? 'none'}</span>
            <span data-testid="user-email">{user?.email ?? 'none'}</span>
            <button type="button" onClick={() => void signInDev()}>
                dev-login
            </button>
            <button type="button" onClick={() => void signIn({} as Auth, 'GOOGLE')}>
                oauth-login
            </button>
            <button type="button" onClick={() => void signOut()}>
                logout
            </button>
        </div>
    );
};

const renderWithProviders = (children: ReactNode) => {
    const client = createTestUrqlClient();

    return render(
        <AuthProvider>
            <Provider value={client}>
                <UserProvider>{children}</UserProvider>
            </Provider>
        </AuthProvider>,
    );
};

describe('AuthProvider and UserProvider dev integration', () => {
    afterEach(() => {
        cleanup();
    });

    beforeEach(() => {
        window.localStorage.clear();
        vi.clearAllMocks();
    });

    it('syncs AuthContext and UserContext on dev login, profile update, reset, and logout', async () => {
        renderWithProviders(<Harness />);

        await act(async () => {
            screen.getByText('dev-login').click();
        });

        await waitFor(() => {
            expect(screen.getByTestId('auth-name')).toHaveTextContent(DEFAULT_DEV_USER.fullname ?? '');
            expect(screen.getByTestId('user-fullname')).toHaveTextContent(DEFAULT_DEV_USER.fullname ?? '');
            expect(screen.getByTestId('user-email')).toHaveTextContent(DEFAULT_DEV_USER.email);
        });

        act(() => {
            upsertDevUser({ fullname: 'Edited Name', email: 'edited@tether.local' });
        });

        await waitFor(() => {
            expect(screen.getByTestId('auth-name')).toHaveTextContent('Edited Name');
            expect(screen.getByTestId('user-fullname')).toHaveTextContent('Edited Name');
            expect(screen.getByTestId('user-email')).toHaveTextContent('edited@tether.local');
        });

        act(() => {
            resetDevUser();
        });

        await waitFor(() => {
            expect(screen.getByTestId('auth-name')).toHaveTextContent(DEFAULT_DEV_USER.fullname ?? '');
            expect(screen.getByTestId('user-fullname')).toHaveTextContent(DEFAULT_DEV_USER.fullname ?? '');
            expect(screen.getByTestId('user-email')).toHaveTextContent(DEFAULT_DEV_USER.email);
        });

        await act(async () => {
            screen.getByText('logout').click();
        });

        await waitFor(() => {
            expect(screen.getByTestId('auth-name')).toHaveTextContent('none');
            expect(screen.getByTestId('user-fullname')).toHaveTextContent('none');
            expect(isDevSessionActive()).toBe(false);
        });
    });

    it('keeps the active dev session intact when an OAuth popup fails or is cancelled', async () => {
        vi.mocked(signInWithPopup).mockRejectedValueOnce(new Error('auth/popup-closed-by-user'));

        renderWithProviders(<Harness />);

        await act(async () => {
            screen.getByText('dev-login').click();
        });

        await waitFor(() => {
            expect(screen.getByTestId('auth-name')).toHaveTextContent(DEFAULT_DEV_USER.fullname ?? '');
        });

        await act(async () => {
            screen.getByText('oauth-login').click();
        });

        expect(isDevSessionActive()).toBe(true);
        expect(screen.getByTestId('auth-name')).toHaveTextContent(DEFAULT_DEV_USER.fullname ?? '');
    });
});
