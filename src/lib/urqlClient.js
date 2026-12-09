import { cacheExchange, createClient, fetchExchange } from 'urql';

import { isDevSessionActive } from './dev/devAuthStore';
import { tryHandleDevGraphqlFetch } from './dev/devGraphqlMock';
import auth from './firebase';

const tokenFetch = async (url, options) => {
    if (import.meta.env.DEV && isDevSessionActive()) {
        const mockedResponse = tryHandleDevGraphqlFetch(url, options);

        if (mockedResponse) {
            return mockedResponse;
        }
    }

    const token = await auth.currentUser?.getIdToken();

    const headers = {
        ...options?.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    return fetch(url, { ...options, headers });
};

const client = createClient({
    url: import.meta.env.DEV ? 'http://localhost:8000/graphql' : import.meta.env.VITE_GRAPHQL_URL,
    exchanges: [cacheExchange, fetchExchange],
    fetch: tokenFetch,
});

export { client };
