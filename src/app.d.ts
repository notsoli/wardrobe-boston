// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			stores?: import('#lib/scripts/stores.ts').Store[];
		}
		interface PageState {
			photo?: import('#lib/scripts/stores.ts').Photo & { slug: string; ownEntry: boolean };
		}
		// interface Platform {}
	}
}

export {};
