import { z } from 'astro/zod';

export const projectLiveUrl = z
	.url()
	.refine((value) => {
		const url = URL.parse(value);
		if (!url) return false;

		return (
			(url.protocol === 'http:' || url.protocol === 'https:')
			&& url.username === ''
			&& url.password === ''
		);
	}, 'Use an HTTP or HTTPS URL without embedded credentials.');
