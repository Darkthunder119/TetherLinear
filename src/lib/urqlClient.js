import { cacheExchange, createClient, fetchExchange } from 'urql';

import auth from './firebase';

const tokenFetch = async (url, options) => {
    const token = await auth.currentUser?.getIdToken();

    const headers = {
        ...options?.headers,
        'content-type': 'application/json',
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
