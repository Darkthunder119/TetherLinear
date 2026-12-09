import { print } from 'graphql';
import { beforeEach, describe, expect, it } from 'vitest';

import {
    CreateUserDocument,
    DeleteUserDocument,
    GetUserDocument,
    GetUsersDocument,
    HelloDocument,
    UpdateUserDocument,
} from '@/lib/graphql/generated/graphql';

import { DEFAULT_DEV_USER, getDevUser, isDevSessionActive, startDevSession } from './devAuthStore';
import { tryHandleDevGraphqlFetch } from './devGraphqlMock';

const postGraphql = (query: string, variables?: Record<string, unknown>, operationName?: string) =>
    tryHandleDevGraphqlFetch('http://localhost:8000/graphql', {
        method: 'POST',
        body: JSON.stringify({
            operationName,
            query,
            variables,
        }),
    });

const getGraphql = (query: string, variables?: Record<string, unknown>, operationName?: string) => {
    const params = new URLSearchParams({
        query,
        ...(operationName ? { operationName } : {}),
        ...(variables ? { variables: JSON.stringify(variables) } : {}),
    });

    return tryHandleDevGraphqlFetch(`http://localhost:8000/graphql?${params.toString()}`, {
        method: 'GET',
    });
};

describe('devGraphqlMock', () => {
    beforeEach(() => {
        window.localStorage.clear();
        startDevSession();
    });

    it('returns the dummy user for GetUser and null for non-matching UIDs', async () => {
        const matchRes = postGraphql(
            print(GetUserDocument),
            { firebaseUser: DEFAULT_DEV_USER.firebaseUser },
            'GetUser',
        );

        expect(matchRes).not.toBeNull();
        const matchJson = (await matchRes?.json()) as { data: { user: { __typename: string; email: string } } };

        expect(matchJson.data.user.__typename).toBe('User');
        expect(matchJson.data.user.email).toBe(DEFAULT_DEV_USER.email);

        const missRes = postGraphql(print(GetUserDocument), { firebaseUser: 'other-uid' }, 'GetUser');
        const missJson = (await missRes?.json()) as { data: { user: null } };

        expect(missJson.data.user).toBeNull();
    });

    it('persists UpdateUser changes to localStorage and returns updated fields', async () => {
        const updateRes = postGraphql(
            print(UpdateUserDocument),
            {
                input: {
                    firebaseUser: DEFAULT_DEV_USER.firebaseUser,
                    fullname: 'Updated Dev',
                    username: 'updateddev',
                    email: 'updated@tether.local',
                },
            },
            'UpdateUser',
        );

        expect(updateRes).not.toBeNull();
        const updateJson = (await updateRes?.json()) as {
            data: { updateUser: { __typename: string; fullname: string; username: string; email: string } };
        };

        expect(updateJson.data.updateUser).toMatchObject({
            __typename: 'User',
            fullname: 'Updated Dev',
            username: 'updateddev',
            email: 'updated@tether.local',
        });
        expect(getDevUser()).toMatchObject({
            fullname: 'Updated Dev',
            username: 'updateddev',
            email: 'updated@tether.local',
        });

        const getRes = postGraphql(print(GetUserDocument), { firebaseUser: DEFAULT_DEV_USER.firebaseUser }, 'GetUser');
        const getJson = (await getRes?.json()) as { data: { user: { fullname: string } } };

        expect(getJson.data.user.fullname).toBe('Updated Dev');
    });

    it('handles CreateUser, GetUsers, Hello, and DeleteUser operations', async () => {
        const createRes = postGraphql(
            print(CreateUserDocument),
            {
                input: {
                    firebaseUser: DEFAULT_DEV_USER.firebaseUser,
                    email: 'created@tether.local',
                },
            },
            'CreateUser',
        );
        const createJson = (await createRes?.json()) as { data: { createUser: { email: string } } };

        expect(createJson.data.createUser.email).toBe('created@tether.local');

        const listRes = postGraphql(print(GetUsersDocument), {}, 'GetUsers');
        const listJson = (await listRes?.json()) as { data: { users: Array<{ email: string }> } };

        expect(listJson.data.users).toHaveLength(1);
        expect(listJson.data.users[0].email).toBe('created@tether.local');

        const helloRes = postGraphql(print(HelloDocument), { name: 'Tether' }, 'Hello');
        const helloJson = (await helloRes?.json()) as { data: { hello: string } };

        expect(helloJson.data.hello).toBe('Hello Tether!');

        const deleteRes = postGraphql(print(DeleteUserDocument), { firebaseUser: DEFAULT_DEV_USER.firebaseUser });
        const deleteJson = (await deleteRes?.json()) as { data: { deleteUser: boolean } };

        expect(deleteJson.data.deleteUser).toBe(true);
        expect(isDevSessionActive()).toBe(false);
        expect(getDevUser()).toEqual(DEFAULT_DEV_USER);
    });

    it('handles urql GET query URLs and returns null for unknown operations or invalid payloads', async () => {
        const getRes = getGraphql(print(GetUserDocument), { firebaseUser: DEFAULT_DEV_USER.firebaseUser }, 'GetUser');
        const getJson = (await getRes?.json()) as { data: { user: { email: string } } };

        expect(getJson.data.user.email).toBe(DEFAULT_DEV_USER.email);
        expect(postGraphql('query UnknownOp { ping }', {}, 'UnknownOp')).toBeNull();
        expect(
            tryHandleDevGraphqlFetch('http://localhost:8000/graphql', { method: 'POST', body: 'not-json' }),
        ).toBeNull();
        expect(tryHandleDevGraphqlFetch(undefined, undefined)).toBeNull();
    });
});
