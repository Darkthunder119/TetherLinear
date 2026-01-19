interface ViteTypeOptions {
    strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
    readonly VITE_FIREBASE_PUBLIC_API_KEY: string;
    readonly VITE_FIREBASE_AUTH_DOMAIN: string;
    readonly VITE_FIREBASE_PROJECT_ID: string;
    readonly VITE_GRAPHQL_URL: string;
    readonly DEV: boolean;
    readonly PROD: boolean;
    readonly MODE: 'development' | 'production' | 'staging';
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
