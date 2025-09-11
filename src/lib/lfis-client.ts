import { env } from "../env";
import { Api } from "./generated/lfis-api";

export const lfisClient = new Api({
	baseUrl: env.LFIS_API_URL,
});
