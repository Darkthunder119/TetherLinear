import type { User } from '@/lib/constants/types';

import { endDevSession, getDevUser, resetDevUser, upsertDevUser } from './devAuthStore';

interface GraphqlRequestBody {
    operationName?: string;
    query?: string;
    variables?: Record<string, unknown>;
}

interface GraphqlUserPayload extends User {
    __typename: 'User';
}

const toGraphqlUser = (user: User): GraphqlUserPayload => ({
    __typename: 'User',
    ...user,
});

const jsonResponse = (data: Record<string, unknown>): Response =>
    new Response(JSON.stringify({ data }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    });

const parseBodyFromUrl = (input?: RequestInfo | URL): GraphqlRequestBody | null => {
    if (!input) {
        return null;
    }

    const rawUrl = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

    try {
        const parsedUrl = new URL(rawUrl, 'http://localhost');
        const query = parsedUrl.searchParams.get('query') ?? undefined;
        const operationName = parsedUrl.searchParams.get('operationName') ?? undefined;
        const rawVariables = parsedUrl.searchParams.get('variables');

        if (!query && !operationName) {
            return null;
        }

        const variables = rawVariables ? (JSON.parse(rawVariables) as Record<string, unknown>) : undefined;

        return { operationName, query, variables };
    } catch {
        return null;
    }
};

const parseRequest = (input?: RequestInfo | URL, options?: RequestInit): GraphqlRequestBody | null => {
    if (options?.body && typeof options.body === 'string') {
        try {
            return JSON.parse(options.body) as GraphqlRequestBody;
        } catch {
            return null;
        }
    }

    return parseBodyFromUrl(input);
};

const resolveOperationName = (body: GraphqlRequestBody): string | null => {
    if (body.operationName) {
        return body.operationName;
    }

    if (!body.query) {
        return null;
    }

    const match = body.query.match(/\b(?:query|mutation)\s+(\w+)/);

    return match ? match[1] : null;
};

const handleGetUser = (variables: Record<string, unknown>): Response => {
    const devUser = getDevUser();
    const requestedUid = typeof variables.firebaseUser === 'string' ? variables.firebaseUser : '';
    const matches = !requestedUid || requestedUid === devUser.firebaseUser;

    return jsonResponse({
        __typename: 'Query',
        user: matches ? toGraphqlUser(devUser) : null,
    });
};

const handleUpsertUser = (field: 'createUser' | 'updateUser', variables: Record<string, unknown>): Response => {
    const input = (variables.input ?? {}) as Record<string, unknown>;
    const updated = upsertDevUser({
        email: typeof input.email === 'string' ? input.email : undefined,
        fullname: typeof input.fullname === 'string' ? input.fullname : undefined,
        username: typeof input.username === 'string' ? input.username : undefined,
    });

    return jsonResponse({
        __typename: 'Mutation',
        [field]: toGraphqlUser(updated),
    });
};

const handleHello = (variables: Record<string, unknown>): Response => {
    const rawName = variables.name;
    const name = typeof rawName === 'string' && rawName ? rawName : 'dev';

    return jsonResponse({
        __typename: 'Query',
        hello: `Hello ${name}!`,
    });
};

const handleDeleteUser = (): Response => {
    resetDevUser();
    endDevSession();

    return jsonResponse({
        __typename: 'Mutation',
        deleteUser: true,
    });
};

const OPERATION_HANDLERS: Record<string, (variables: Record<string, unknown>) => Response> = {
    Hello: handleHello,
    GetUser: handleGetUser,
    GetUsers: () =>
        jsonResponse({
            __typename: 'Query',
            users: [toGraphqlUser(getDevUser())],
        }),
    CreateUser: (variables) => handleUpsertUser('createUser', variables),
    UpdateUser: (variables) => handleUpsertUser('updateUser', variables),
    DeleteUser: handleDeleteUser,
};

/**
 * Returns a mocked GraphQL Response for supported user operations in local dev.
 * Assumption: Requests use either a JSON POST body or urql GET query params with operationName
 * or a named query/mutation; unrecognized operations return null and fall through to network fetch.
 */
export const tryHandleDevGraphqlFetch = (input?: RequestInfo | URL, options?: RequestInit): Response | null => {
    const body = parseRequest(input, options);
    const operationName = body ? resolveOperationName(body) : null;
    const handler = operationName ? OPERATION_HANDLERS[operationName] : undefined;

    if (!handler) {
        return null;
    }

    return handler(body?.variables ?? {});
};
