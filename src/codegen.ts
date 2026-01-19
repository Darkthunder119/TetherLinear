import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    schema: import.meta.env.DEV ? 'http://localhost:8000/graphql' : import.meta.env.VITE_GRAPHQL_URL,
    documents: 'src/lib/graphql/**/*.graphql',
    generates: {
        'src/lib/graphql/generated/': {
            preset: 'client',
            plugins: [],
            presetConfig: {
                fragmentMasking: false,
            },
        },
    },
};

export default config;
