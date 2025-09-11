import z from "zod";
import dotenv from "dotenv";

dotenv.config();

export const envSchema = z.object({
	LFIS_API_URL: z.string().describe("LFIS API URL"),
	LFIS_CLIENT_ID: z.string().describe("LFIS client ID"),
	LFIS_CLIENT_SECRET: z.string().describe("LFIS client secret"),
	LFIS_AUDIENCE: z.string().describe("LFIS audience"),
});

export type Env = z.infer<typeof envSchema>;

export const env = (() => {
	try {
		return envSchema.parse(process.env);
	} catch (error) {
		console.error(error);
		process.exit(1);
	}
})();
