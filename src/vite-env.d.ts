/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_UNDER_DEVELOPMENT?: string;
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module '@fontsource-variable/*';
