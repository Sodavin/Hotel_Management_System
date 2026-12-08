/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_NAME?: string;
    readonly VITE_IS_VERCEL?: boolean;
    readonly VITE_VERCEL_ANALYTICS?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
