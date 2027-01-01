import { env } from "@lipra/env/server";

const APEX_DOMAIN = (() => {
	try {
		const labels = new URL(env.CORS_ORIGIN).hostname.split(".");
		return labels.length > 1 ? labels.slice(-2).join(".") : labels[0];
	} catch {
		return null;
	}
})();

/**
 * Returns true for origins on the app's own domain (e.g. www.lipra.ink,
 * app.lipra.ink, api.lipra.ink) as well as the Tauri desktop origins.
 */
export const isTrustedOrigin = (origin: string | undefined): boolean => {
	if (!origin) return false;
	if (origin === "tauri://localhost" || origin === "https://tauri.localhost") {
		return true;
	}
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		if (!APEX_DOMAIN) return origin === env.CORS_ORIGIN;
		return (
			url.hostname === APEX_DOMAIN || url.hostname.endsWith(`.${APEX_DOMAIN}`)
		);
	} catch {
		return origin === env.CORS_ORIGIN;
	}
};
