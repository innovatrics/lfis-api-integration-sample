import dotenv from "dotenv";
import z from "zod";

dotenv.config();

export const envSchema = z.object({
	LFIS_API_URL: z.url("LFIS_URL must be a valid URL"),
	LFIS_AUDIENCE: z.url("LFIS_AUDIENCE must be a valid URL"),
	LFIS_TOKEN_URL: z.url("LFIS_TOKEN_URL must be a valid URL"),
	LFIS_CLIENT_ID: z.string().nonempty("LFIS_CLIENT_ID must be set"),
	LFIS_CLIENT_SECRET: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

export const ENV: Env = (() => {
	try {
		return envSchema.parse(process.env);
	} catch (error) {
		console.error(error);
		process.exit(1);
	}
})();
