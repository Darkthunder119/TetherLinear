import type { IdTokenResult, User as FirebaseUser, UserInfo } from 'firebase/auth';

import type { User } from '@/lib/constants/types';

const DEV_SESSION_STORAGE_KEY = 'tether:dev-session';
const DEV_USER_STORAGE_KEY = 'tether:dev-user';

export const DEV_USER_UPDATED_EVENT = 'tether:dev-user-updated';

export const DEFAULT_DEV_USER: User = {
    id: 'dev-user-1',
    username: 'devuser',
    email: 'dev@tether.local',
    fullname: 'Dev User',
    firebaseUser: 'dev-firebase-uid',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
};

const isBrowser = (): boolean => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

export const isDevSessionActive = (): boolean => {
    if (!import.meta.env.DEV || !isBrowser()) {
        return false;
    }

    return window.localStorage.getItem(DEV_SESSION_STORAGE_KEY) === 'active';
};

export const getDevUser = (): User => {
    if (!isBrowser()) {
        return DEFAULT_DEV_USER;
    }

    const stored = window.localStorage.getItem(DEV_USER_STORAGE_KEY);

    if (!stored) {
        return DEFAULT_DEV_USER;
    }

    try {
        const parsed = JSON.parse(stored) as Partial<User>;

        return {
            ...DEFAULT_DEV_USER,
            ...parsed,
            firebaseUser: parsed.firebaseUser || DEFAULT_DEV_USER.firebaseUser,
        };
    } catch {
        return DEFAULT_DEV_USER;
    }
};

const saveDevUser = (user: User): void => {
    if (!isBrowser()) {
        return;
    }

    window.localStorage.setItem(DEV_USER_STORAGE_KEY, JSON.stringify(user));
    window.dispatchEvent(new CustomEvent(DEV_USER_UPDATED_EVENT));
};

export interface DevUserUpdates {
    email?: string | null;
    fullname?: string | null;
    username?: string | null;
}

export const upsertDevUser = (updates: DevUserUpdates): User => {
    const current = getDevUser();
    const updated: User = {
        ...current,
        email: updates.email ?? current.email,
        fullname: updates.fullname ?? current.fullname,
        username: updates.username ?? current.username,
        updatedAt: new Date().toISOString(),
    };

    saveDevUser(updated);

    return updated;
};

export const resetDevUser = (): User => {
    saveDevUser(DEFAULT_DEV_USER);

    return DEFAULT_DEV_USER;
};

/**
 * Builds a Firebase User implementation for local dev sessions.
 */
export const getDevFirebaseUser = (): FirebaseUser => {
    const user = getDevUser();
    const uid = user.firebaseUser || 'dev-firebase-uid';
    const displayName = user.fullname || user.username;
    const providerProfile: UserInfo = {
        uid,
        email: user.email,
        displayName,
        photoURL: null,
        phoneNumber: null,
        providerId: 'firebase',
    };
    const tokenResult: IdTokenResult = {
        token: 'dev-mock-firebase-token',
        expirationTime: new Date(Date.now() + 3600 * 1000).toUTCString(),
        authTime: user.updatedAt,
        issuedAtTime: user.updatedAt,
        signInProvider: 'firebase',
        signInSecondFactor: null,
        claims: {},
    };

    return {
        ...providerProfile,
        emailVerified: true,
        isAnonymous: false,
        tenantId: null,
        refreshToken: 'dev-mock-refresh-token',
        metadata: {
            creationTime: user.createdAt,
            lastSignInTime: user.updatedAt,
        },
        providerData: [providerProfile],
        getIdToken: async () => tokenResult.token,
        getIdTokenResult: async () => tokenResult,
        reload: async () => undefined,
        delete: async () => {
            resetDevUser();
            endDevSession();
        },
        toJSON: () => ({ ...providerProfile }),
    };
};

export const startDevSession = (): FirebaseUser => {
    if (isBrowser()) {
        window.localStorage.setItem(DEV_SESSION_STORAGE_KEY, 'active');

        if (!window.localStorage.getItem(DEV_USER_STORAGE_KEY)) {
            saveDevUser(DEFAULT_DEV_USER);
        }
    }

    return getDevFirebaseUser();
};

export const endDevSession = (): void => {
    if (!isBrowser()) {
        return;
    }

    window.localStorage.removeItem(DEV_SESSION_STORAGE_KEY);
};
