/** Public, for the status page: the site needs nothing else to work. The commit comes from Coolify. */
export default defineEventHandler((event) => ({
	ok: true,
	...useRuntimeConfig(event).release,
	commit: process.env.SOURCE_COMMIT?.slice(0, 7),
}));
