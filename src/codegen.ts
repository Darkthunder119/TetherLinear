import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    schema: process.env.NODE_ENV === 'production' ? process.env.VITE_GRAPHQL_URL : 'http://localhost:8000/graphql',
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
