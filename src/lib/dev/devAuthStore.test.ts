import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
    DEFAULT_DEV_USER,
    DEV_USER_UPDATED_EVENT,
    endDevSession,
    getDevFirebaseUser,
    getDevUser,
    isDevSessionActive,
    resetDevUser,
    startDevSession,
    upsertDevUser,
} from './devAuthStore';

describe('devAuthStore', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it('tracks active dev sessions in localStorage', () => {
        expect(isDevSessionActive()).toBe(false);

        const firebaseUser = startDevSession();

        expect(isDevSessionActive()).toBe(true);
        expect(firebaseUser.uid).toBe(DEFAULT_DEV_USER.firebaseUser);
        expect(getDevUser()).toEqual(DEFAULT_DEV_USER);

        endDevSession();

        expect(isDevSessionActive()).toBe(false);
    });

    it('falls back to default user when stored JSON is corrupted', () => {
        window.localStorage.setItem('tether:dev-user', '{bad-json');

        expect(getDevUser()).toEqual(DEFAULT_DEV_USER);
    });

    it('persists profile updates, emits update events, and resets back to default', () => {
        const listener = vi.fn();

        window.addEventListener(DEV_USER_UPDATED_EVENT, listener);

        const updated = upsertDevUser({
            fullname: 'Alice Dev',
            username: 'alicedev',
            email: 'alice@tether.local',
        });

        expect(updated.fullname).toBe('Alice Dev');
        expect(updated.username).toBe('alicedev');
        expect(updated.email).toBe('alice@tether.local');
        expect(getDevUser().fullname).toBe('Alice Dev');
        expect(listener).toHaveBeenCalledTimes(1);

        const reset = resetDevUser();

        expect(reset).toEqual(DEFAULT_DEV_USER);
        expect(getDevUser()).toEqual(DEFAULT_DEV_USER);
        expect(listener).toHaveBeenCalledTimes(2);

        window.removeEventListener(DEV_USER_UPDATED_EVENT, listener);
    });

    it('builds a FirebaseUser-compatible object with safe token and lifecycle methods', async () => {
        startDevSession();
        upsertDevUser({ fullname: 'Jane Tester', email: 'jane@tether.local' });

        const firebaseUser = getDevFirebaseUser();
        const token = await firebaseUser.getIdToken();
        const tokenResult = await firebaseUser.getIdTokenResult();

        expect(firebaseUser.displayName).toBe('Jane Tester');
        expect(firebaseUser.email).toBe('jane@tether.local');
        expect(firebaseUser.emailVerified).toBe(true);
        expect(token).toBe('dev-mock-firebase-token');
        expect(tokenResult.token).toBe('dev-mock-firebase-token');
        expect(firebaseUser.providerData).toHaveLength(1);
        expect(firebaseUser.toJSON()).toMatchObject({
            uid: DEFAULT_DEV_USER.firebaseUser,
            email: 'jane@tether.local',
            displayName: 'Jane Tester',
        });

        await expect(firebaseUser.reload()).resolves.toBeUndefined();

        await firebaseUser.delete();

        expect(isDevSessionActive()).toBe(false);
        expect(getDevUser()).toEqual(DEFAULT_DEV_USER);
    });
});
