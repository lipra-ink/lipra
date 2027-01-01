import { defineEnvVars } from "@sveltejs/kit/env";
import z from "zod";

export const variables = defineEnvVars({
	PUBLIC_SERVER_URL: { public: true, static: true },
	GITHUB_API_TOKEN: {
		schema: z.string().min(1),
	},
	PUBLIC_LIPRA_APP_URL: {
		public: true,
		static: true,
	},
	PUBLIC_LIPRA_URL: {
		public: true,
		static: true,
	},
	PUBLIC_TURNSILE_SITE_KEY: {
		public: true,
		static: true,
	},
});
