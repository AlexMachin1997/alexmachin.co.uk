/// <reference types="vite/client" />

// The name is Vite's, so the I-prefix rule can't apply
// eslint-disable-next-line @typescript-eslint/naming-convention
interface ImportMetaEnv {
	readonly GOOGLE_ANALYTICS_TAG_CODE?: string;
}
