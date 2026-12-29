import type { Picture } from '@sveltejs/enhanced-img';

const images = import.meta.glob<Picture>('/src/lib/images/**/*.{jpg,jpeg,png,webp}', {
	eager: true,
	import: 'default',
	query: { enhanced: true, w: '320;640;1120;1800' }
});

export function getPhoto(slug: string, file: string) {
	const src = images[`/src/lib/images/${slug}/${file}`];
	if (!src) throw new Error(`Missing photo: ${slug}/${file}`);
	return src;
}
