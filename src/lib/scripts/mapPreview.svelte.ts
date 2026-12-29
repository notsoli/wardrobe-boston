import type { Store } from './stores.ts';

// Only set this in the browser: module state is shared between pages while prerendering
export const mapPreview = $state<{ stores?: Store[]; href?: string; activeSlug?: string }>({});
